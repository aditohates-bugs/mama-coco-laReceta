/**
 * Centralized Recipe Photography & Visual Asset Registry
 *
 * Provides curated, natural warm-light food photography for all recipes in the library,
 * as well as category-based fallback illustrations for any dynamically created recipes.
 * No component should hardcode raw image URLs.
 */

// Curated natural home-cooking photography mapping for all library recipes
const RECIPE_IMAGE_REGISTRY = {
  // --- Foundational Sauces & Bases ---
  recipe_tomato_sauce: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=800&q=80",
  recipe_white_sauce: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=800&q=80",
  recipe_basic_gravy: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
  recipe_bread_dough: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
  recipe_pasta_dough: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80",
  recipe_pesto: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19655?auto=format&fit=crop&w=800&q=80",
  recipe_bolognese_base: "https://images.unsplash.com/photo-1598866594230-a7c12756597f?auto=format&fit=crop&w=800&q=80",
  recipe_curry_base: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
  recipe_tikka_marinade: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
  recipe_stir_fry_sauce: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
  recipe_chocolate_base: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
  recipe_vanilla_cream: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80",
  recipe_pancake_batter: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80",
  recipe_masala_paste: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80",
  recipe_fried_onions: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",

  // --- Intermediate Component Recipes ---
  recipe_pizza_sauce: "https://images.unsplash.com/photo-1572449043416-55f4685c9bb7?auto=format&fit=crop&w=800&q=80",
  recipe_bolognese: "https://images.unsplash.com/photo-1621996346565-e3d5d6281274?auto=format&fit=crop&w=800&q=80",
  recipe_butter_chicken_sauce: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80",
  recipe_tikka_sauce: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
  recipe_lasagna_sauce: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=800&q=80",
  recipe_cream_pesto: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80",
  recipe_garlic_butter: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
  recipe_spiced_rice_base: "https://images.unsplash.com/photo-1539136788836-5699e78bfc75?auto=format&fit=crop&w=800&q=80",
  recipe_fried_rice_sauce: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
  recipe_chocolate_frosting: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
  recipe_vanilla_filling: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80",
  recipe_pancake_sauce: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80",

  // --- Main Course Dishes ---
  recipe_margherita_pizza: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=1000&q=80",
  recipe_pepperoni_pizza: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1000&q=80",
  recipe_spaghetti_bolognese: "https://images.unsplash.com/photo-1621996346565-e3d5d6281274?auto=format&fit=crop&w=1000&q=80",
  recipe_lasagna: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=1000&q=80",
  recipe_butter_chicken: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=1000&q=80",
  recipe_chicken_tikka: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=1000&q=80",
  recipe_pesto_pasta: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1000&q=80",
  recipe_creamy_pesto_pasta: "https://images.unsplash.com/photo-1621996346565-e3d5d6281274?auto=format&fit=crop&w=1000&q=80",
  recipe_fried_rice: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=1000&q=80",
  recipe_chicken_fried_rice: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1000&q=80",
  recipe_spiced_rice: "https://images.unsplash.com/photo-1539136788836-5699e78bfc75?auto=format&fit=crop&w=1000&q=80",
  recipe_chocolate_cake: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80",
  recipe_chocolate_cupcake: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=1000&q=80",
  recipe_pancakes: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=1000&q=80",

  // --- Specialty Compositions ---
  recipe_creamy_chicken_pasta: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=1000&q=80",
  recipe_four_cheese_pasta: "https://images.unsplash.com/photo-1555949258-eb67b28082b6?auto=format&fit=crop&w=1000&q=80",
  recipe_pizza_supreme: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=80",
  recipe_chicken_lasagna: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=80",
  recipe_spicy_chicken_rice: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80",
  recipe_chocolate_layer_cake: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=1000&q=80",
  recipe_cream_pancake_stack: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1000&q=80",
  recipe_italian_pasta_bowl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80",

  // --- Meal & Feast Compositions ---
  recipe_italian_dinner: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
  recipe_indian_dinner: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80",
  recipe_family_pasta_feast: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&w=1000&q=80",
  recipe_dessert_platter: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1000&q=80",
  recipe_weekend_feast: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
  recipe_grand_feast: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80"
};

// Category-based editorial fallback graphics
const CATEGORY_DEFAULT_IMAGES = {
  Sauces: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=800&q=80",
  Pasta: "https://images.unsplash.com/photo-1621996346565-e3d5d6281274?auto=format&fit=crop&w=800&q=80",
  Italian: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=800&q=80",
  Indian: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80",
  Bakery: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
  Asian: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80",
  Desserts: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
  Breakfast: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80",
  'Main Course': "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80",
  Specialty: "https://images.unsplash.com/photo-1555949258-eb67b28082b6?auto=format&fit=crop&w=800&q=80",
  Meal: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&w=800&q=80",
  Rice: "https://images.unsplash.com/photo-1539136788836-5699e78bfc75?auto=format&fit=crop&w=800&q=80",
  Marinades: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
  Sides: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
  General: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
};

/**
 * Get the canonical image for any recipe by ID or category fallback
 */
export function getRecipeImage(recipeId, category = 'General') {
  if (recipeId && RECIPE_IMAGE_REGISTRY[recipeId]) {
    return RECIPE_IMAGE_REGISTRY[recipeId];
  }
  if (category && CATEGORY_DEFAULT_IMAGES[category]) {
    return CATEGORY_DEFAULT_IMAGES[category];
  }
  return CATEGORY_DEFAULT_IMAGES.General;
}

export default RECIPE_IMAGE_REGISTRY;
