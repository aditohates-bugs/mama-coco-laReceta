require('./setup');
const request = require('supertest');
const app = require('../src/app');
const Ingredient = require('../src/models/Ingredient');

// Helper: register + login and return token
async function getToken() {
  const res = await request(app).post('/api/auth/register').send({
    name: 'Chef Test',
    email: `chef_${Date.now()}@test.com`,
    password: 'password123',
  });
  return { token: res.body.token, userId: res.body.user.id };
}

// Helper: seed a raw ingredient
async function seedIngredient(name = 'Flour', category = 'Pantry') {
  return await Ingredient.create({ name, category, defaultUnit: 'g' });
}

describe('Recipes — /api/recipes', () => {
  let token;
  let userId;
  let ingredientId;

  beforeEach(async () => {
    ({ token, userId } = await getToken());
    const ing = await seedIngredient();
    ingredientId = ing._id.toString();
  });

  // ── Create ────────────────────────────────────────────────────────────────
  describe('POST /api/recipes', () => {
    it('should create a recipe with raw ingredients', async () => {
      const res = await request(app)
        .post('/api/recipes')
        .set('Authorization', `Bearer ${token}`)
        .send({
          name: 'Simple Bread',
          servings: 4,
          category: 'Baked Goods',
          components: [
            { type: 'ingredient', ingredient: ingredientId, quantity: 200, unit: 'g' },
          ],
        });

      expect(res.status).toBe(201);
      expect(res.body.name).toBe('Simple Bread');
      expect(res.body.components).toHaveLength(1);
      expect(res.body.owner).toMatchObject({ name: 'Chef Test' });
    });

    it('should return 400 when name is missing', async () => {
      const res = await request(app)
        .post('/api/recipes')
        .set('Authorization', `Bearer ${token}`)
        .send({ servings: 2 });

      expect(res.status).toBe(400);
    });

    it('should return 401 without a token', async () => {
      const res = await request(app)
        .post('/api/recipes')
        .send({ name: 'No Auth Recipe' });

      expect(res.status).toBe(401);
    });
  });

  // ── Read ──────────────────────────────────────────────────────────────────
  describe('GET /api/recipes', () => {
    it('should list public recipes', async () => {
      await request(app)
        .post('/api/recipes')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Public Recipe', visibility: 'public' });

      const res = await request(app).get('/api/recipes');
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
    });

    it('should not return private recipes to unauthenticated users', async () => {
      await request(app)
        .post('/api/recipes')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Secret Stew', visibility: 'private' });

      const res = await request(app).get('/api/recipes');
      const names = res.body.map((r) => r.name);
      expect(names).not.toContain('Secret Stew');
    });
  });

  describe('GET /api/recipes/:id', () => {
    it('should return a single recipe by ID', async () => {
      const create = await request(app)
        .post('/api/recipes')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Specific Recipe', visibility: 'public' });

      const id = create.body._id;
      const res = await request(app).get(`/api/recipes/${id}`);

      expect(res.status).toBe(200);
      expect(res.body.recipe.name).toBe('Specific Recipe');
    });

    it('should return 404 for a non-existent ID', async () => {
      const res = await request(app).get('/api/recipes/000000000000000000000000');
      expect(res.status).toBe(404);
    });
  });

  // ── Update ────────────────────────────────────────────────────────────────
  describe('PUT /api/recipes/:id', () => {
    it('should allow owner to update their recipe', async () => {
      const create = await request(app)
        .post('/api/recipes')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Old Name' });

      const id = create.body._id;
      const res = await request(app)
        .put(`/api/recipes/${id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'New Name' });

      expect(res.status).toBe(200);
      expect(res.body.name).toBe('New Name');
    });

    it('should return 403 if a different user tries to update', async () => {
      const create = await request(app)
        .post('/api/recipes')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Protected Recipe' });

      const id = create.body._id;

      const { token: otherToken } = await getToken();
      const res = await request(app)
        .put(`/api/recipes/${id}`)
        .set('Authorization', `Bearer ${otherToken}`)
        .send({ name: 'Hijacked Name' });

      expect(res.status).toBe(403);
    });
  });

  // ── Delete ────────────────────────────────────────────────────────────────
  describe('DELETE /api/recipes/:id', () => {
    it('should allow owner to delete their recipe', async () => {
      const create = await request(app)
        .post('/api/recipes')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'To Be Deleted' });

      const id = create.body._id;
      const res = await request(app)
        .delete(`/api/recipes/${id}`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.message).toMatch(/deleted/i);
    });

    it('should return 403 if a different user tries to delete', async () => {
      const create = await request(app)
        .post('/api/recipes')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Protected Recipe' });

      const id = create.body._id;
      const { token: otherToken } = await getToken();
      const res = await request(app)
        .delete(`/api/recipes/${id}`)
        .set('Authorization', `Bearer ${otherToken}`);

      expect(res.status).toBe(403);
    });
  });
});
