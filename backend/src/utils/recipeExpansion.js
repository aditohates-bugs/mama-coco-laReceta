const Recipe = require('../models/Recipe');
const Ingredient = require('../models/Ingredient');

/**
 * Check if adding candidateChildId as a component to targetRecipeId would create a circular dependency.
 * @param {string} targetRecipeId - ID of the recipe being edited/created
 * @param {string} candidateChildId - ID of the sub-recipe being added as a component
 * @returns {Promise<boolean>} - true if cycle would be created, false otherwise
 */
async function wouldAddingRecipeCreateCycle(targetRecipeId, candidateChildId) {
  if (targetRecipeId.toString() === candidateChildId.toString()) {
    return true;
  }

  const visited = new Set();
  const queue = [candidateChildId.toString()];

  while (queue.length > 0) {
    const currentId = queue.shift();
    if (currentId === targetRecipeId.toString()) {
      return true;
    }
    if (visited.has(currentId)) {
      continue;
    }
    visited.add(currentId);

    const recipe = await Recipe.findById(currentId).lean();
    if (recipe && recipe.components) {
      for (const comp of recipe.components) {
        if (comp.type === 'recipe' && comp.recipe) {
          queue.push(comp.recipe.toString());
        }
      }
    }
  }

  return false;
}

/**
 * Recursively expand a recipe into all its base raw ingredients, scaling quantities.
 * @param {string} recipeId
 * @param {number} targetServings
 * @param {Set<string>} activePath - set of recipe IDs in current DFS call stack
 * @returns {Promise<Array>} List of raw aggregated ingredients
 */
async function expandRecipeIngredients(recipeId, targetServings = null, activePath = new Set()) {
  const recipeIdStr = recipeId.toString();

  if (activePath.has(recipeIdStr)) {
    throw new Error(`Circular recipe dependency detected involving recipe ID '${recipeIdStr}'.`);
  }

  const recipe = await Recipe.findById(recipeId)
    .populate({
      path: 'components.ingredient',
      model: 'Ingredient',
    })
    .lean();

  if (!recipe) {
    throw new Error(`Recipe not found: ${recipeId}`);
  }

  const baseServings = recipe.servings || 1;
  const requestedServings = targetServings || baseServings;
  const scaleRatio = requestedServings / baseServings;

  const currentPath = new Set(activePath);
  currentPath.add(recipeIdStr);

  const ingredientMap = new Map(); // key: "ingredientId_unit", value: { ingredient, quantity, unit, category }

  for (const comp of recipe.components) {
    if (comp.type === 'ingredient' && comp.ingredient) {
      const scaledQty = comp.quantity * scaleRatio;
      const ingObj = comp.ingredient;
      const key = `${ingObj._id}_${comp.unit}`;

      if (ingredientMap.has(key)) {
        ingredientMap.get(key).quantity += scaledQty;
      } else {
        ingredientMap.set(key, {
          id: ingObj._id,
          name: ingObj.name,
          category: ingObj.category,
          quantity: scaledQty,
          unit: comp.unit,
        });
      }
    } else if (comp.type === 'recipe' && comp.recipe) {
      const subRecipeServings = comp.quantity * scaleRatio; // sub-recipe needed portions
      const subIngredients = await expandRecipeIngredients(
        comp.recipe,
        subRecipeServings,
        currentPath
      );

      for (const item of subIngredients) {
        const key = `${item.id}_${item.unit}`;
        if (ingredientMap.has(key)) {
          ingredientMap.get(key).quantity += item.quantity;
        } else {
          ingredientMap.set(key, { ...item });
        }
      }
    }
  }

  const result = Array.from(ingredientMap.values()).map((item) => ({
    ...item,
    quantity: Math.round(item.quantity * 100) / 100, // round to 2 decimal places
  }));

  return result;
}

/**
 * Recursively build a tree representation of recipe components.
 * @param {string} recipeId
 * @param {number} quantity
 * @param {string} unit
 * @param {Set<string>} activePath
 */
async function buildRecipeTree(recipeId, quantity = 1, unit = 'portion', activePath = new Set()) {
  const recipeIdStr = recipeId.toString();

  const recipe = await Recipe.findById(recipeId)
    .populate('components.ingredient', 'name category defaultUnit')
    .populate('owner', 'name')
    .lean();

  if (!recipe) return null;

  const node = {
    id: recipe._id,
    name: recipe.name,
    type: 'recipe',
    servings: recipe.servings,
    quantity,
    unit,
    category: recipe.category,
    image: recipe.image,
    owner: recipe.owner ? recipe.owner.name : null,
    hasCycle: activePath.has(recipeIdStr),
    children: [],
  };

  if (node.hasCycle) {
    return node;
  }

  const currentPath = new Set(activePath);
  currentPath.add(recipeIdStr);

  for (const comp of recipe.components) {
    if (comp.type === 'ingredient' && comp.ingredient) {
      node.children.push({
        id: comp.ingredient._id,
        name: comp.ingredient.name,
        type: 'ingredient',
        quantity: comp.quantity,
        unit: comp.unit,
        category: comp.ingredient.category,
      });
    } else if (comp.type === 'recipe' && comp.recipe) {
      const childTreeNode = await buildRecipeTree(
        comp.recipe,
        comp.quantity,
        comp.unit,
        currentPath
      );
      if (childTreeNode) {
        node.children.push(childTreeNode);
      }
    }
  }

  return node;
}

module.exports = {
  wouldAddingRecipeCreateCycle,
  expandRecipeIngredients,
  buildRecipeTree,
};
