import recipesData from '../data/recipes.json';
import ingredientsData from '../data/ingredients.json';
import { getRecipeImage } from './recipeImages';


// Map ingredients to friendly pantry categories
export function categorizeIngredient(name) {
  const n = name.toLowerCase();
  if (n.includes('oil') || n.includes('sauce') || n.includes('vinegar') || n.includes('honey')) return 'Oils & Condiments';
  if (n.includes('flour') || n.includes('sugar') || n.includes('salt') || n.includes('rice') || n.includes('pasta') || n.includes('noodles') || n.includes('starch') || n.includes('cocoa') || n.includes('bread')) return 'Grains & Staples';
  if (n.includes('milk') || n.includes('cream') || n.includes('butter') || n.includes('cheese') || n.includes('mozzarella') || n.includes('parmesan') || n.includes('yogurt') || n.includes('egg')) return 'Dairy & Eggs';
  if (n.includes('pepper') || n.includes('masala') || n.includes('turmeric') || n.includes('paprika') || n.includes('chilli') || n.includes('cumin') || n.includes('cinnamon') || n.includes('cardamom') || n.includes('clove') || n.includes('bay') || n.includes('oregano') || n.includes('coriander seeds')) return 'Spices & Seasonings';
  if (n.includes('basil') || n.includes('coriander') || n.includes('parsley') || n.includes('mint')) return 'Fresh Herbs';
  if (n.includes('chicken') || n.includes('beef') || n.includes('meat') || n.includes('mince')) return 'Proteins & Meats';
  if (n.includes('tomato') || n.includes('onion') || n.includes('garlic') || n.includes('ginger') || n.includes('potato') || n.includes('carrot') || n.includes('capsicum') || n.includes('mushroom') || n.includes('spinach') || n.includes('broccoli') || n.includes('corn') || n.includes('peas') || n.includes('lemon') || n.includes('lime') || n.includes('strawberry') || n.includes('coconut')) return 'Fresh Produce';
  return 'Essentials';
}

const recipesMap = new Map(recipesData.map(r => [r.id, r]));
const ingredientsMap = new Map(ingredientsData.map(i => [i.id, i]));

// Compute sub-recipe depth safely
function getRecipeDepth(recipeId, visited = new Set()) {
  if (visited.has(recipeId)) return 0;
  visited.add(recipeId);
  const recipe = recipesMap.get(recipeId);
  if (!recipe || !recipe.components) return 0;
  let maxChildDepth = 0;
  for (const comp of recipe.components) {
    if (comp.type === 'recipe') {
      const depth = getRecipeDepth(comp.recipe_id, new Set(visited));
      if (depth > maxChildDepth) maxChildDepth = depth;
    }
  }
  return 1 + maxChildDepth;
}

// Get preview list of component names (ingredients + sub-recipes)
function getRecipeComponentsSummary(recipe) {
  if (!recipe || !recipe.components) return { directIngredients: [], directSubRecipes: [] };
  
  const directIngredients = recipe.components
    .filter(c => c.type === 'ingredient')
    .map(c => ingredientsMap.get(c.ingredient_id)?.name || c.ingredient_id);

  const directSubRecipes = recipe.components
    .filter(c => c.type === 'recipe')
    .map(c => recipesMap.get(c.recipe_id)?.name || c.recipe_id);

  return { directIngredients, directSubRecipes };
}

export function getAllRecipes() {
  return recipesData.map(r => {
    const rawIngCount = r.components ? r.components.filter(c => c.type === 'ingredient').length : 0;
    const subRecipeCount = r.components ? r.components.filter(c => c.type === 'recipe').length : 0;
    const depth = getRecipeDepth(r.id);
    const summary = getRecipeComponentsSummary(r);

    return {
      id: r.id,
      name: r.name,
      category: r.category || 'General',
      servings: r.servings, // Only if in JSON
      description: r.description, // Only if in JSON
      components: r.components || [],
      image: getRecipeImage(r.id, r.category),
      rawIngCount,
      subRecipeCount,
      depth,
      directIngredients: summary.directIngredients,
      directSubRecipes: summary.directSubRecipes
    };
  });
}

export function getRecipeById(id) {
  const all = getAllRecipes();
  return all.find(r => r.id === id) || null;
}

export function getCategories() {
  const categoriesSet = new Set(recipesData.map(r => r.category).filter(Boolean));
  return Array.from(categoriesSet).sort();
}

export function getFeaturedRecipes() {
  const featuredIds = [
    'recipe_margherita_pizza',
    'recipe_lasagna',
    'recipe_butter_chicken',
    'recipe_spaghetti_bolognese',
    'recipe_chocolate_layer_cake',
    'recipe_grand_feast'
  ];
  const all = getAllRecipes();
  return featuredIds.map(id => all.find(r => r.id === id)).filter(Boolean);
}

// Build recursive tree with friendly titles and cycle safety
export function getCompositionTree(recipeId, quantityMultiplier = 1, visited = new Set()) {
  const recipe = recipesMap.get(recipeId);
  if (!recipe) return null;

  if (visited.has(recipeId)) {
    return {
      id: recipe.id,
      type: 'recipe_cycle',
      name: `${recipe.name} (Recursive Cycle)`,
      category: recipe.category,
      quantity: quantityMultiplier,
      children: []
    };
  }

  const nextVisited = new Set(visited);
  nextVisited.add(recipeId);

  const children = (recipe.components || []).map(comp => {
    if (comp.type === 'ingredient') {
      const ing = ingredientsMap.get(comp.ingredient_id);
      return {
        id: comp.ingredient_id,
        type: 'ingredient',
        name: ing ? ing.name : comp.ingredient_id,
        quantity: comp.quantity ? comp.quantity * quantityMultiplier : null,
        unit: comp.unit || (ing ? ing.unit : ''),
        category: ing ? categorizeIngredient(ing.name) : 'Ingredient'
      };
    } else if (comp.type === 'recipe') {
      return getCompositionTree(comp.recipe_id, (comp.quantity || 1) * quantityMultiplier, nextVisited);
    }
    return null;
  }).filter(Boolean);

  return {
    id: recipe.id,
    type: 'recipe',
    name: recipe.name,
    category: recipe.category,
    servings: recipe.servings,
    description: recipe.description,
    image: getRecipeImage(recipe.id, recipe.category),
    quantity: quantityMultiplier,
    children
  };
}

// Compute aggregated total ingredients recursively
export function getExpandedTotalIngredients(recipeId, quantityMultiplier = 1, visited = new Set(), aggregated = {}) {
  const recipe = recipesMap.get(recipeId);
  if (!recipe || visited.has(recipeId)) return Object.values(aggregated);

  const nextVisited = new Set(visited);
  nextVisited.add(recipeId);

  for (const comp of (recipe.components || [])) {
    if (comp.type === 'ingredient') {
      const ing = ingredientsMap.get(comp.ingredient_id);
      const name = ing ? ing.name : comp.ingredient_id;
      const unit = comp.unit || (ing ? ing.unit : '');
      const qty = comp.quantity ? comp.quantity * quantityMultiplier : 0;

      if (!aggregated[comp.ingredient_id]) {
        aggregated[comp.ingredient_id] = {
          id: comp.ingredient_id,
          name,
          unit,
          totalQuantity: 0,
          category: ing ? categorizeIngredient(ing.name) : 'Essentials',
          sources: new Set()
        };
      }
      aggregated[comp.ingredient_id].totalQuantity += qty;
      aggregated[comp.ingredient_id].sources.add(recipe.name);

    } else if (comp.type === 'recipe') {
      getExpandedTotalIngredients(comp.recipe_id, (comp.quantity || 1) * quantityMultiplier, nextVisited, aggregated);
    }
  }

  return Object.values(aggregated).map(item => ({
    ...item,
    sources: Array.from(item.sources)
  }));
}

export function getAllIngredients() {
  const usageMap = new Map();
  recipesData.forEach(r => {
    (r.components || []).forEach(c => {
      if (c.type === 'ingredient') {
        const count = usageMap.get(c.ingredient_id) || 0;
        usageMap.set(c.ingredient_id, count + 1);
      }
    });
  });

  return ingredientsData.map(ing => {
    return {
      id: ing.id,
      name: ing.name,
      unit: ing.unit,
      category: categorizeIngredient(ing.name),
      recipeUsageCount: usageMap.get(ing.id) || 0
    };
  });
}

// Check if a recipe recursively contains an ingredient
function recipeContainsIngredient(recipeId, targetIngId, visited = new Set()) {
  if (visited.has(recipeId)) return false;
  visited.add(recipeId);
  const r = recipesMap.get(recipeId);
  if (!r || !r.components) return false;
  for (const comp of r.components) {
    if (comp.type === 'ingredient' && comp.ingredient_id === targetIngId) return true;
    if (comp.type === 'recipe') {
      if (recipeContainsIngredient(comp.recipe_id, targetIngId, visited)) return true;
    }
  }
  return false;
}

export function getIngredientById(id) {
  const ing = ingredientsMap.get(id);
  if (!ing) return null;

  // 1. Direct recipes (contains ingredient directly)
  const directRecipes = recipesData.filter(r => 
    (r.components || []).some(c => c.type === 'ingredient' && c.ingredient_id === id)
  ).map(r => ({
    ...r,
    image: getRecipeImage(r.id, r.category),
    subRecipeCount: (r.components || []).filter(c => c.type === 'recipe').length,
    rawIngCount: (r.components || []).filter(c => c.type === 'ingredient').length
  }));

  const directIds = new Set(directRecipes.map(r => r.id));

  // 2. Composite recipes (uses ingredient indirectly via nested sub-recipes)
  const indirectRecipes = recipesData.filter(r => {
    if (directIds.has(r.id)) return false;
    return recipeContainsIngredient(r.id, id);
  }).map(r => ({
    ...r,
    image: getRecipeImage(r.id, r.category),
    subRecipeCount: (r.components || []).filter(c => c.type === 'recipe').length,
    rawIngCount: (r.components || []).filter(c => c.type === 'ingredient').length
  }));

  return {
    ...ing,
    category: categorizeIngredient(ing.name),
    directRecipes,
    indirectRecipes
  };
}

export function getChefProfiles() {
  return [
    {
      id: "chef_coco",
      name: "Mama Coco",
      title: "Home Kitchen Architect",
      bio: "Creator of approachable home recipe compositions. Mama Coco believes cooking should be intuitive, modular, and joyful.",
      specialty: "Italian & Home Comforts",
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80",
      quote: "Cooking becomes simple when you realize recipes are built from small, delicious building blocks."
    },
    {
      id: "chef_adrian",
      name: "Adrian Vane",
      title: "Sauce & Pantry Curator",
      bio: "Passionate about craft gravies, basic tomato bases, and pestos that can be reused across dozens of weekly dinners.",
      specialty: "Everyday Sauces & Bases",
      image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80",
      quote: "Make a good batch of tomato sauce once, and dinner for the rest of the week is halfway done."
    },
    {
      id: "chef_elena",
      name: "Elena Rostova",
      title: "Baking & Desserts Enthusiast",
      bio: "Loves breaking down complex cakes into simple doughs, chocolate bases, and fillings anyone can bake at home.",
      specialty: "Bakery & Desserts",
      image: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?auto=format&fit=crop&w=800&q=80",
      quote: "Good baking isn't secret science — it's combining great ingredients with a little patience."
    }
  ];
}
