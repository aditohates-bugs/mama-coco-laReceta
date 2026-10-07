require('./setup');
const request = require('supertest');
const app = require('../src/app');
const Recipe = require('../src/models/Recipe');
const Ingredient = require('../src/models/Ingredient');
const User = require('../src/models/User');
const { expandRecipeIngredients, wouldAddingRecipeCreateCycle } = require('../src/utils/recipeExpansion');

// ── Helpers ───────────────────────────────────────────────────────────────
async function registerAndLogin() {
  const res = await request(app).post('/api/auth/register').send({
    name: 'Chef Nested',
    email: `nested_${Date.now()}@test.com`,
    password: 'password123',
  });
  return { token: res.body.token, userId: res.body.user.id };
}

/**
 * Create a recipe directly via DB (bypasses HTTP for speed).
 */
async function createRecipeDB(ownerId, fields) {
  return await Recipe.create({ owner: ownerId, servings: 1, ...fields });
}

async function createIngredientDB(name, category = 'Pantry', defaultUnit = 'g') {
  return await Ingredient.create({ name, category, defaultUnit });
}

// ─────────────────────────────────────────────────────────────────────────────

describe('Nested Recipes & Composition Engine', () => {
  let token;
  let userId;

  beforeEach(async () => {
    ({ token, userId } = await registerAndLogin());
  });

  // ── Nested Recipe Creation (HTTP) ─────────────────────────────────────────
  describe('Creating a recipe that embeds a sub-recipe', () => {
    it('should create a nested recipe via POST /api/recipes', async () => {
      // Step 1: create base recipe
      const base = await request(app)
        .post('/api/recipes')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Tomato Sauce', servings: 2 });

      expect(base.status).toBe(201);
      const baseId = base.body._id;

      // Step 2: create parent recipe that uses base
      const parent = await request(app)
        .post('/api/recipes')
        .set('Authorization', `Bearer ${token}`)
        .send({
          name: 'Pasta',
          servings: 2,
          components: [{ type: 'recipe', recipe: baseId, quantity: 1, unit: 'portion' }],
        });

      expect(parent.status).toBe(201);
      expect(parent.body.components[0].type).toBe('recipe');
    });
  });

  // ── Recursive Ingredient Expansion ───────────────────────────────────────
  describe('expandRecipeIngredients()', () => {
    it('should flatten a 2-level nested recipe into raw ingredients', async () => {
      const flour = await createIngredientDB('Flour');
      const tomato = await createIngredientDB('Tomato', 'Produce', 'pcs');

      // Level 2: Tomato Sauce (uses tomato)
      const sauce = await createRecipeDB(userId, {
        name: 'Tomato Sauce',
        servings: 2,
        components: [{ type: 'ingredient', ingredient: tomato._id, quantity: 4, unit: 'pcs' }],
      });

      // Level 1: Pizza (uses flour + tomato sauce)
      const pizza = await createRecipeDB(userId, {
        name: 'Pizza',
        servings: 1,
        components: [
          { type: 'ingredient', ingredient: flour._id, quantity: 100, unit: 'g' },
          { type: 'recipe', recipe: sauce._id, quantity: 1, unit: 'portion' },
        ],
      });

      const ingredients = await expandRecipeIngredients(pizza._id);

      // Should produce 2 raw ingredients: Flour and Tomato
      expect(ingredients).toHaveLength(2);

      const flourResult = ingredients.find((i) => i.name === 'Flour');
      const tomatoResult = ingredients.find((i) => i.name === 'Tomato');

      expect(flourResult).toBeDefined();
      expect(flourResult.quantity).toBe(100);

      // sauce servings=2, pizza uses 1 portion → ratio = 1/2
      // tomato in sauce = 4 pcs × (1/2) = 2 pcs
      expect(tomatoResult).toBeDefined();
      expect(tomatoResult.quantity).toBe(2);
    });

    it('should correctly scale ingredients when targetServings differs from baseServings', async () => {
      const sugar = await createIngredientDB('Sugar', 'Pantry', 'g');

      const cake = await createRecipeDB(userId, {
        name: 'Cake',
        servings: 4,
        components: [{ type: 'ingredient', ingredient: sugar._id, quantity: 200, unit: 'g' }],
      });

      // Request for 8 servings → should double quantities
      const ingredients = await expandRecipeIngredients(cake._id, 8);
      const sugarResult = ingredients.find((i) => i.name === 'Sugar');

      expect(sugarResult.quantity).toBe(400);
    });

    it('should aggregate the same ingredient used multiple times across sub-recipes', async () => {
      const salt = await createIngredientDB('Salt', 'Pantry', 'g');

      const sub1 = await createRecipeDB(userId, {
        name: 'Broth',
        servings: 1,
        components: [{ type: 'ingredient', ingredient: salt._id, quantity: 5, unit: 'g' }],
      });

      const sub2 = await createRecipeDB(userId, {
        name: 'Marinade',
        servings: 1,
        components: [{ type: 'ingredient', ingredient: salt._id, quantity: 3, unit: 'g' }],
      });

      const main = await createRecipeDB(userId, {
        name: 'Roasted Chicken',
        servings: 1,
        components: [
          { type: 'recipe', recipe: sub1._id, quantity: 1, unit: 'portion' },
          { type: 'recipe', recipe: sub2._id, quantity: 1, unit: 'portion' },
        ],
      });

      const ingredients = await expandRecipeIngredients(main._id);
      const saltResult = ingredients.find((i) => i.name === 'Salt');

      expect(saltResult).toBeDefined();
      // 5 + 3 = 8 g total
      expect(saltResult.quantity).toBe(8);
    });
  });

  // ── GET /api/recipes/:id/ingredients ─────────────────────────────────────
  describe('GET /api/recipes/:id/ingredients', () => {
    it('should return expanded ingredients via HTTP and respect ?servings= param', async () => {
      const oil = await createIngredientDB('Olive Oil', 'Pantry', 'ml');

      const recipe = await createRecipeDB(userId, {
        name: 'Salad Dressing',
        servings: 2,
        components: [{ type: 'ingredient', ingredient: oil._id, quantity: 60, unit: 'ml' }],
      });

      // Request for 4 servings (double)
      const res = await request(app).get(
        `/api/recipes/${recipe._id}/ingredients?servings=4`
      );

      expect(res.status).toBe(200);
      expect(res.body.targetServings).toBe(4);

      const oilResult = res.body.ingredients.find((i) => i.name === 'Olive Oil');
      expect(oilResult.quantity).toBe(120); // 60 × (4/2)
    });
  });
});

// ─────────────────────────────────────────────────────────────────────────────

describe('Circular Dependency Prevention', () => {
  let userId;

  beforeEach(async () => {
    const user = await User.create({
      name: 'Cycle Tester',
      email: `cycle_${Date.now()}@test.com`,
      password: 'password123',
    });
    userId = user._id;
  });

  it('should return true (cycle) when a recipe tries to include itself', async () => {
    const recipe = await createRecipeDB(userId, { name: 'Self-Ref', servings: 1 });
    const hasCycle = await wouldAddingRecipeCreateCycle(recipe._id, recipe._id);
    expect(hasCycle).toBe(true);
  });

  it('should detect a direct A → B → A cycle', async () => {
    const a = await createRecipeDB(userId, { name: 'Recipe A', servings: 1 });
    const b = await createRecipeDB(userId, {
      name: 'Recipe B',
      servings: 1,
      components: [{ type: 'recipe', recipe: a._id, quantity: 1, unit: 'portion' }],
    });

    // Adding B as a component of A would create A → B → A
    const hasCycle = await wouldAddingRecipeCreateCycle(a._id, b._id);
    expect(hasCycle).toBe(true);
  });

  it('should detect a 3-level A → B → C → A cycle', async () => {
    const a = await createRecipeDB(userId, { name: 'A', servings: 1 });
    const b = await createRecipeDB(userId, {
      name: 'B',
      servings: 1,
      components: [{ type: 'recipe', recipe: a._id, quantity: 1, unit: 'portion' }],
    });
    const c = await createRecipeDB(userId, {
      name: 'C',
      servings: 1,
      components: [{ type: 'recipe', recipe: b._id, quantity: 1, unit: 'portion' }],
    });

    // Adding C to A would create: A → C → B → A
    const hasCycle = await wouldAddingRecipeCreateCycle(a._id, c._id);
    expect(hasCycle).toBe(true);
  });

  it('should return false (no cycle) for a valid linear hierarchy', async () => {
    const base = await createRecipeDB(userId, { name: 'Sauce', servings: 1 });
    const parent = await createRecipeDB(userId, { name: 'Pasta', servings: 1 });

    // Adding base to parent is safe
    const hasCycle = await wouldAddingRecipeCreateCycle(parent._id, base._id);
    expect(hasCycle).toBe(false);
  });

  it('should reject cycle via POST /api/recipes/:id/components', async () => {
    const { token } = await registerAndLogin();

    const a = await request(app)
      .post('/api/recipes')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Circular A', servings: 1 });

    const b = await request(app)
      .post('/api/recipes')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Circular B',
        servings: 1,
        components: [{ type: 'recipe', recipe: a.body._id, quantity: 1, unit: 'portion' }],
      });

    // Try to add B as a component of A via HTTP
    const cycleRes = await request(app)
      .post(`/api/recipes/${a.body._id}/components`)
      .set('Authorization', `Bearer ${token}`)
      .send({ type: 'recipe', recipe: b.body._id, quantity: 1, unit: 'portion' });

    expect(cycleRes.status).toBe(400);
    expect(cycleRes.body.message).toMatch(/circular/i);
  });
});
