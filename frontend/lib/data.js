import recipesData from '../data/recipes.json';
import ingredientsData from '../data/ingredients.json';

// Curated high quality food photography for key recipes
const RECIPE_IMAGES = {
  recipe_margherita_pizza: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=1000&q=80",
  recipe_pepperoni_pizza: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1000&q=80",
  recipe_pizza_supreme: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=80",
  recipe_spaghetti_bolognese: "https://images.unsplash.com/photo-1621996346565-e3d5d6281274?auto=format&fit=crop&w=1000&q=80",
  recipe_lasagna: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=1000&q=80",
  recipe_chicken_lasagna: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=80",
  recipe_butter_chicken: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=1000&q=80",
  recipe_chicken_tikka: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=1000&q=80",
  recipe_pesto_pasta: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1000&q=80",
  recipe_creamy_pesto_pasta: "https://images.unsplash.com/photo-1621996346565-e3d5d6281274?auto=format&fit=crop&w=1000&q=80",
  recipe_creamy_chicken_pasta: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=1000&q=80",
  recipe_four_cheese_pasta: "https://images.unsplash.com/photo-1555949258-eb67b28082b6?auto=format&fit=crop&w=1000&q=80",
  recipe_fried_rice: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=1000&q=80",
  recipe_chicken_fried_rice: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1000&q=80",
  recipe_spiced_rice: "https://images.unsplash.com/photo-1539136788836-5699e78bfc75?auto=format&fit=crop&w=1000&q=80",
  recipe_spicy_chicken_rice: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80",
  recipe_chocolate_cake: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80",
  recipe_chocolate_cupcake: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=1000&q=80",
  recipe_chocolate_layer_cake: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=1000&q=80",
  recipe_pancakes: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=1000&q=80",
  recipe_cream_pancake_stack: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1000&q=80",
  recipe_italian_pasta_bowl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80",
  recipe_italian_dinner: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
  recipe_indian_dinner: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80",
  recipe_family_pasta_feast: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&w=1000&q=80",
  recipe_dessert_platter: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1000&q=80",
  recipe_weekend_feast: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
  recipe_grand_feast: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
  recipe_tomato_sauce: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=1000&q=80",
  recipe_pesto: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19655?auto=format&fit=crop&w=1000&q=80",
  recipe_white_sauce: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=1000&q=80",
  recipe_bolognese_base: "https://images.unsplash.com/photo-1598866594230-a7c12756597f?auto=format&fit=crop&w=1000&q=80",
  recipe_basic_gravy: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80",
  recipe_pizza_sauce: "https://images.unsplash.com/photo-1572449043416-55f4685c9bb7?auto=format&fit=crop&w=1000&q=80",
  recipe_bolognese: "https://images.unsplash.com/photo-1621996346565-e3d5d6281274?auto=format&fit=crop&w=1000&q=80"
};

// Estimated prep times based on recipe depth & complexity
const ESTIMATED_TIMES = {
  recipe_grand_feast: { prep: 45, cook: 120, difficulty: "Master Chef" },
  recipe_weekend_feast: { prep: 40, cook: 90, difficulty: "Advanced" },
  recipe_lasagna: { prep: 30, cook: 60, difficulty: "Intermediate" },
  recipe_margherita_pizza: { prep: 25, cook: 15, difficulty: "Easy" },
  recipe_butter_chicken: { prep: 20, cook: 35, difficulty: "Intermediate" },
  recipe_spaghetti_bolognese: { prep: 15, cook: 40, difficulty: "Easy" },
  recipe_chocolate_layer_cake: { prep: 35, cook: 45, difficulty: "Intermediate" },
  recipe_pancakes: { prep: 10, cook: 15, difficulty: "Easy" }
};

// Map ingredients to pantry categories
export function categorizeIngredient(name) {
  const n = name.toLowerCase();
  if (n.includes('oil') || n.includes('sauce') || n.includes('vinegar') || n.includes('honey')) return 'Oils & Condiments';
  if (n.includes('flour') || n.includes('sugar') || n.includes('salt') || n.includes('rice') || n.includes('pasta') || n.includes('noodles') || n.includes('starch') || n.includes('cocoa') || n.includes('bread')) return 'Grains & Pantry Staples';
  if (n.includes('milk') || n.includes('cream') || n.includes('butter') || n.includes('cheese') || n.includes('mozzarella') || n.includes('parmesan') || n.includes('yogurt') || n.includes('egg')) return 'Dairy & Eggs';
  if (n.includes('pepper') || n.includes('masala') || n.includes('turmeric') || n.includes('paprika') || n.includes('chilli') || n.includes('cumin') || n.includes('cinnamon') || n.includes('cardamom') || n.includes('clove') || n.includes('bay') || n.includes('oregano') || n.includes('coriander seeds')) return 'Spices & Seasonings';
  if (n.includes('basil') || n.includes('coriander') || n.includes('parsley') || n.includes('mint')) return 'Fresh Herbs';
  if (n.includes('chicken') || n.includes('beef') || n.includes('meat') || n.includes('mince')) return 'Proteins & Meats';
  if (n.includes('tomato') || n.includes('onion') || n.includes('garlic') || n.includes('ginger') || n.includes('potato') || n.includes('carrot') || n.includes('capsicum') || n.includes('mushroom') || n.includes('spinach') || n.includes('broccoli') || n.includes('corn') || n.includes('peas') || n.includes('lemon') || n.includes('lime') || n.includes('strawberry') || n.includes('coconut')) return 'Fresh Produce';
  return 'Culinary Essentials';
}

const recipesMap = new Map(recipesData.map(r => [r.id, r]));
const ingredientsMap = new Map(ingredientsData.map(i => [i.id, i]));

// Helper to count nested recipe components depth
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

export function getAllRecipes() {
  return recipesData.map(r => {
    const rawIngCount = r.components.filter(c => c.type === 'ingredient').length;
    const subRecipeCount = r.components.filter(c => c.type === 'recipe').length;
    const depth = getRecipeDepth(r.id);
    const times = ESTIMATED_TIMES[r.id] || { 
      prep: 15 + subRecipeCount * 10, 
      cook: 20 + rawIngCount * 5, 
      difficulty: depth > 3 ? "Master Chef" : depth > 2 ? "Advanced" : depth > 1 ? "Intermediate" : "Easy" 
    };

    return {
      ...r,
      image: RECIPE_IMAGES[r.id] || null,
      rawIngCount,
      subRecipeCount,
      depth,
      prepTime: times.prep,
      cookTime: times.cook,
      difficulty: times.difficulty,
      isSubRecipeOnly: r.category === "Sauces" || r.category === "Marinades" || r.category === "Bakery"
    };
  });
}

export function getRecipeById(id) {
  const all = getAllRecipes();
  return all.find(r => r.id === id) || null;
}

export function getCategories() {
  const categoriesSet = new Set(recipesData.map(r => r.category));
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

// Build recursive composition tree node structure with cycle prevention
export function getCompositionTree(recipeId, quantityMultiplier = 1, visited = new Set()) {
  const recipe = recipesMap.get(recipeId);
  if (!recipe) return null;

  if (visited.has(recipeId)) {
    return {
      id: recipe.id,
      type: 'recipe_cycle',
      name: `${recipe.name} (Recursive Cycle Detected)`,
      category: recipe.category,
      quantity: quantityMultiplier,
      unit: 'servings',
      children: []
    };
  }

  const nextVisited = new Set(visited);
  nextVisited.add(recipeId);

  const children = recipe.components.map(comp => {
    if (comp.type === 'ingredient') {
      const ing = ingredientsMap.get(comp.ingredient_id);
      return {
        id: comp.ingredient_id,
        type: 'ingredient',
        name: ing ? ing.name : comp.ingredient_id,
        quantity: comp.quantity * quantityMultiplier,
        unit: comp.unit || (ing ? ing.unit : 'unit'),
        category: ing ? categorizeIngredient(ing.name) : 'Ingredient'
      };
    } else if (comp.type === 'recipe') {
      return getCompositionTree(comp.recipe_id, comp.quantity * quantityMultiplier, nextVisited);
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
    image: RECIPE_IMAGES[recipe.id] || null,
    quantity: quantityMultiplier,
    children
  };
}

// Compute total aggregated raw ingredients recursively
export function getExpandedTotalIngredients(recipeId, quantityMultiplier = 1, visited = new Set(), aggregated = {}) {
  const recipe = recipesMap.get(recipeId);
  if (!recipe || visited.has(recipeId)) return aggregated;

  const nextVisited = new Set(visited);
  nextVisited.add(recipeId);

  for (const comp of recipe.components) {
    if (comp.type === 'ingredient') {
      const ing = ingredientsMap.get(comp.ingredient_id);
      const name = ing ? ing.name : comp.ingredient_id;
      const unit = comp.unit || (ing ? ing.unit : 'unit');
      const qty = comp.quantity * quantityMultiplier;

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
      getExpandedTotalIngredients(comp.recipe_id, comp.quantity * quantityMultiplier, nextVisited, aggregated);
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
    r.components.forEach(c => {
      if (c.type === 'ingredient') {
        const count = usageMap.get(c.ingredient_id) || 0;
        usageMap.set(c.ingredient_id, count + 1);
      }
    });
  });

  return ingredientsData.map(ing => {
    return {
      ...ing,
      category: categorizeIngredient(ing.name),
      recipeUsageCount: usageMap.get(ing.id) || 0
    };
  });
}

export function getIngredientById(id) {
  const ing = ingredientsMap.get(id);
  if (!ing) return null;

  // Find direct recipe usages and recursive recipe usages
  const directRecipes = recipesData.filter(r => 
    r.components.some(c => c.type === 'ingredient' && c.ingredient_id === id)
  ).map(r => ({ ...r, image: RECIPE_IMAGES[r.id] || null }));

  return {
    ...ing,
    category: categorizeIngredient(ing.name),
    directRecipes
  };
}

export function getChefProfiles() {
  return [
    {
      id: "chef_coco",
      name: "Mama Coco",
      title: "Master Culinary Architect",
      bio: "Pioneer in modular recipe composition & heritage flavors. Mama Coco views every dish as a living symphony of raw ingredients and layered sub-recipes.",
      specialty: "Italian & Heritage Composites",
      recipesCount: 14,
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80",
      quote: "A true recipe does not isolate components; it harmonizes sauce, dough, and spirit."
    },
    {
      id: "chef_adrian",
      name: "Chef Adrian Vane",
      title: "Pantry & Fermentation Specialist",
      bio: "Focuses on building foundational bases, slow marinades, and craft stocks that nest recursively into modern gastronomy.",
      specialty: "Artisanal Sauces & Bases",
      recipesCount: 8,
      image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80",
      quote: "Master the base recipe, and a hundred grand feasts unfold effortlessly."
    },
    {
      id: "chef_elena",
      name: "Elena Rostova",
      title: "Patisserie & Modern Bakery Curator",
      bio: "Translates delicate bakery math and layered cocoa bases into elegant, reproducible culinary trees.",
      specialty: "Bakery & Desserts",
      recipesCount: 6,
      image: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?auto=format&fit=crop&w=800&q=80",
      quote: "Baking is architecture you can taste."
    }
  ];
}
