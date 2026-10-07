require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../src/models/User');
const Ingredient = require('../src/models/Ingredient');
const Recipe = require('../src/models/Recipe');

const fs = require('fs');
const path = require('path');
const ingredientsData = require('../data/ingredients.json');
const recipesData = require('../data/recipes.json');

const imageRegistryPath = path.resolve(__dirname, '../../frontend/lib/recipeImages.js');
const imageRegistrySource = fs.readFileSync(imageRegistryPath, 'utf8');
const recipeImages = new Map(
  Array.from(
    imageRegistrySource.matchAll(/^\s*(recipe_[\w]+):\s*"([^"]+)"\s*,?\s*$/gm),
    ([, recipeId, image]) => [recipeId, image]
  )
);

function categorizeIngredient(name) {
  const value = name.toLowerCase();
  if (value.includes('oil') || value.includes('sauce') || value.includes('vinegar') || value.includes('honey')) return 'Oils & Condiments';
  if (value.includes('flour') || value.includes('sugar') || value.includes('salt') || value.includes('rice') || value.includes('pasta') || value.includes('noodles') || value.includes('starch') || value.includes('cocoa') || value.includes('bread')) return 'Grains & Staples';
  if (value.includes('milk') || value.includes('cream') || value.includes('butter') || value.includes('cheese') || value.includes('mozzarella') || value.includes('parmesan') || value.includes('yogurt') || value.includes('egg')) return 'Dairy & Eggs';
  if (value.includes('pepper') || value.includes('masala') || value.includes('turmeric') || value.includes('paprika') || value.includes('chilli') || value.includes('cumin') || value.includes('cinnamon') || value.includes('cardamom') || value.includes('clove') || value.includes('bay') || value.includes('oregano') || value.includes('coriander seeds')) return 'Spices & Seasonings';
  if (value.includes('basil') || value.includes('coriander') || value.includes('parsley') || value.includes('mint')) return 'Fresh Produce';
  if (value.includes('chicken') || value.includes('beef') || value.includes('meat') || value.includes('mince')) return 'Proteins & Meat';
  if (value.includes('tomato') || value.includes('onion') || value.includes('garlic') || value.includes('ginger') || value.includes('potato') || value.includes('carrot') || value.includes('capsicum') || value.includes('mushroom') || value.includes('spinach') || value.includes('broccoli') || value.includes('corn') || value.includes('peas') || value.includes('lemon') || value.includes('lime') || value.includes('strawberry') || value.includes('coconut')) return 'Fresh Produce';
  return 'Pantry Extras';
}

async function getLibraryOwner() {
  const email = 'aditya@example.com';
  let user = await User.findOne({ email });
  if (!user) {
    user = await User.create({
      name: 'Aditya Banerjee',
      email,
      password: 'password123',
      bio: 'Master Culinary Architect & Recipe Enthusiast',
    });
  }
  return user;
}

async function findOrCreateIngredient(source, owner) {
  let ingredient = await Ingredient.findOne({ sourceId: source.id });
  if (!ingredient) ingredient = await Ingredient.findOne({ name: source.name });
  if (!ingredient) ingredient = new Ingredient();

  ingredient.sourceId = source.id;
  ingredient.name = source.name;
  ingredient.category = categorizeIngredient(source.name);
  ingredient.defaultUnit = source.unit || 'g';
  if (!ingredient.createdBy) ingredient.createdBy = owner._id;

  await ingredient.save();
  return ingredient;
}

async function findOrCreateRecipe(source, owner) {
  let recipe = await Recipe.findOne({ sourceId: source.id });
  if (!recipe) recipe = await Recipe.findOne({ name: source.name, owner: owner._id });
  if (!recipe) recipe = new Recipe();

  recipe.sourceId = source.id;
  recipe.name = source.name;
  recipe.description = source.description || '';
  recipe.servings = source.servings || 1;
  recipe.category = source.category || 'Main Course';
  recipe.image = recipeImages.get(source.id) || null;
  recipe.owner = owner._id;
  recipe.visibility = 'public';

  await recipe.save();
  return recipe;
}

async function seedData() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB. Syncing the complete library datasets...');

    const owner = await getLibraryOwner();
    const ingredientDocs = new Map();
    for (const source of ingredientsData) {
      ingredientDocs.set(source.id, await findOrCreateIngredient(source, owner));
    }

    const recipeDocs = new Map();
    for (const source of recipesData) {
      recipeDocs.set(source.id, await findOrCreateRecipe(source, owner));
    }

    let recipeRelationships = 0;
    for (const source of recipesData) {
      const recipe = recipeDocs.get(source.id);
      recipe.components = (source.components || []).map((component) => {
        if (component.type === 'ingredient') {
          const ingredient = ingredientDocs.get(component.ingredient_id);
          if (!ingredient) {
            throw new Error(`Missing ingredient '${component.ingredient_id}' referenced by '${source.id}'.`);
          }
          return {
            type: 'ingredient',
            ingredient: ingredient._id,
            quantity: component.quantity,
            unit: component.unit || ingredient.defaultUnit,
          };
        }

        if (component.type === 'recipe') {
          const subRecipe = recipeDocs.get(component.recipe_id);
          if (!subRecipe) {
            throw new Error(`Missing recipe '${component.recipe_id}' referenced by '${source.id}'.`);
          }
          recipeRelationships += 1;
          return {
            type: 'recipe',
            recipe: subRecipe._id,
            quantity: component.quantity,
            unit: component.unit || 'portion',
          };
        }

        throw new Error(`Unsupported component type '${component.type}' in '${source.id}'.`);
      });
      await recipe.save();
    }

    const mappedRecipeImages = recipesData.filter((recipe) => recipeImages.has(recipe.id)).length;
    console.log(`Synced ${recipesData.length} recipes and ${ingredientsData.length} ingredients.`);
    console.log(`Preserved ${recipeRelationships} recipe-to-recipe relationships.`);
    console.log(`Existing recipe image mappings matched ${mappedRecipeImages}/${recipesData.length} recipes.`);
    console.log('Library sync completed without clearing existing users or unrelated records.');
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect().catch(() => {});
  }
}

seedData();
