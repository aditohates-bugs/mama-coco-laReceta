const Recipe = require('../models/Recipe');
const Ingredient = require('../models/Ingredient');
const {
  wouldAddingRecipeCreateCycle,
  expandRecipeIngredients,
  buildRecipeTree,
} = require('../utils/recipeExpansion');

// @desc    Get all accessible recipes (public + user's own private)
// @route   GET /api/recipes
// @access  Public (Optional Auth)
exports.getAllRecipes = async (req, res, next) => {
  try {
    const { search, category, owner, saved } = req.query;
    const userId = req.user ? req.user._id : null;

    let filter = {};

    if (owner === 'me') {
      if (!userId) {
        return res.status(401).json({ message: 'Authentication required to view your recipes' });
      }
      filter.owner = userId;
    } else if (saved === 'true') {
      if (!userId) {
        return res.status(401).json({ message: 'Authentication required to view saved recipes' });
      }
      filter.savedBy = userId;
    } else {
      // General feed: public OR owned by current user
      if (userId) {
        filter.$or = [{ visibility: 'public' }, { owner: userId }];
      } else {
        filter.visibility = 'public';
      }
    }

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }

    const recipes = await Recipe.find(filter)
      .populate('owner', 'name email')
      .populate('components.ingredient', 'name category defaultUnit')
      .populate('components.recipe', 'name image category servings')
      .sort({ createdAt: -1 });

    res.json(recipes);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single recipe by ID
// @route   GET /api/recipes/:id
// @access  Public (Optional Auth)
exports.getRecipeById = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id)
      .populate('owner', 'name email bio')
      .populate('components.ingredient', 'name category defaultUnit description')
      .populate('components.recipe', 'name image category servings description owner')
      .populate('savedBy', 'name');

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    const userId = req.user ? req.user._id.toString() : null;
    const isOwner = userId && recipe.owner._id.toString() === userId;

    if (recipe.visibility === 'private' && !isOwner) {
      return res.status(403).json({ message: 'Access denied: This recipe is private' });
    }

    res.json({
      recipe,
      isOwner,
      isSaved: userId ? recipe.savedBy.some((u) => u._id.toString() === userId) : false,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new recipe
// @route   POST /api/recipes
// @access  Private
exports.createRecipe = async (req, res, next) => {
  try {
    const {
      name,
      description,
      servings,
      category,
      prepTime,
      cookTime,
      image,
      visibility,
      components,
      instructions,
    } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Recipe name is required' });
    }

    // Verify user authenticated
    const owner = req.user._id;

    // Verify sub-recipes exist & check for potential cycles if any sub-recipe components provided
    const validComponents = components || [];
    for (const comp of validComponents) {
      if (comp.type === 'recipe' && comp.recipe) {
        const subRecipe = await Recipe.findById(comp.recipe);
        if (!subRecipe) {
          return res.status(400).json({ message: `Sub-recipe not found: ${comp.recipe}` });
        }
      }
    }

    const recipe = await Recipe.create({
      name: name.trim(),
      description: description || '',
      servings: servings || 1,
      category: category || 'Main Course',
      prepTime: prepTime || 15,
      cookTime: cookTime || 20,
      image: image || null,
      owner,
      visibility: visibility || 'public',
      components: validComponents,
      instructions: instructions || [],
    });

    const populatedRecipe = await Recipe.findById(recipe._id)
      .populate('owner', 'name')
      .populate('components.ingredient', 'name category defaultUnit')
      .populate('components.recipe', 'name category');

    res.status(201).json(populatedRecipe);
  } catch (error) {
    next(error);
  }
};

// @desc    Update recipe
// @route   PUT /api/recipes/:id
// @access  Private
exports.updateRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    // Server-side authorization check
    if (recipe.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this recipe' });
    }

    const {
      name,
      description,
      servings,
      category,
      prepTime,
      cookTime,
      image,
      visibility,
      components,
      instructions,
    } = req.body;

    // If updating components, run cycle detection for sub-recipes!
    if (components && Array.isArray(components)) {
      for (const comp of components) {
        if (comp.type === 'recipe' && comp.recipe) {
          const wouldCycle = await wouldAddingRecipeCreateCycle(recipe._id, comp.recipe);
          if (wouldCycle) {
            return res.status(400).json({
              message: `Cannot update recipe: adding sub-recipe '${comp.recipe}' would create a circular dependency loop.`,
            });
          }
        }
      }
      recipe.components = components;
    }

    if (name) recipe.name = name.trim();
    if (description !== undefined) recipe.description = description;
    if (servings) recipe.servings = servings;
    if (category) recipe.category = category;
    if (prepTime !== undefined) recipe.prepTime = prepTime;
    if (cookTime !== undefined) recipe.cookTime = cookTime;
    if (image !== undefined) recipe.image = image;
    if (visibility) recipe.visibility = visibility;
    if (instructions) recipe.instructions = instructions;

    await recipe.save();

    const updated = await Recipe.findById(recipe._id)
      .populate('owner', 'name')
      .populate('components.ingredient', 'name category defaultUnit')
      .populate('components.recipe', 'name category');

    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete recipe
// @route   DELETE /api/recipes/:id
// @access  Private
exports.deleteRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    // Server-side authorization check
    if (recipe.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this recipe' });
    }

    // Check if another recipe relies on this recipe as a component
    const usedInCount = await Recipe.countDocuments({
      'components.type': 'recipe',
      'components.recipe': recipe._id,
    });

    if (usedInCount > 0) {
      return res.status(400).json({
        message: `Cannot delete recipe: it is currently used as a component in ${usedInCount} other recipe(s).`,
      });
    }

    await recipe.deleteOne();
    res.json({ message: 'Recipe deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Save/Unsave recipe (Bookmark)
// @route   POST /api/recipes/:id/save
// @access  Private
exports.toggleSaveRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    const userId = req.user._id;
    const isSaved = recipe.savedBy.includes(userId);

    if (isSaved) {
      recipe.savedBy = recipe.savedBy.filter((id) => id.toString() !== userId.toString());
    } else {
      recipe.savedBy.push(userId);
    }

    await recipe.save();
    res.json({
      isSaved: !isSaved,
      savedCount: recipe.savedBy.length,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get recursive composition tree for a recipe
// @route   GET /api/recipes/:id/tree
// @access  Public (Optional Auth)
exports.getRecipeTree = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    const tree = await buildRecipeTree(recipe._id);
    res.json(tree);
  } catch (error) {
    next(error);
  }
};

// @desc    Get recursively expanded & scaled base ingredients breakdown
// @route   GET /api/recipes/:id/ingredients
// @access  Public (Optional Auth)
exports.getRecipeIngredients = async (req, res, next) => {
  try {
    const { servings } = req.query;
    const targetServings = servings ? parseFloat(servings) : null;

    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    const ingredients = await expandRecipeIngredients(recipe._id, targetServings);

    res.json({
      recipeId: recipe._id,
      recipeName: recipe.name,
      baseServings: recipe.servings,
      targetServings: targetServings || recipe.servings,
      ingredients,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add component to recipe
// @route   POST /api/recipes/:id/components
// @access  Private
exports.addComponent = async (req, res, next) => {
  try {
    const { type, ingredient, recipe: subRecipeId, quantity, unit } = req.body;
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    if (recipe.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this recipe' });
    }

    if (type === 'recipe' && subRecipeId) {
      const wouldCycle = await wouldAddingRecipeCreateCycle(recipe._id, subRecipeId);
      if (wouldCycle) {
        return res.status(400).json({
          message: 'Cannot add recipe: this would create a circular dependency loop.',
        });
      }
    }

    const newComponent = {
      type,
      quantity: parseFloat(quantity),
      unit,
    };

    if (type === 'ingredient') newComponent.ingredient = ingredient;
    if (type === 'recipe') newComponent.recipe = subRecipeId;

    recipe.components.push(newComponent);
    await recipe.save();

    const updated = await Recipe.findById(recipe._id)
      .populate('components.ingredient', 'name category defaultUnit')
      .populate('components.recipe', 'name category');

    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete component from recipe
// @route   DELETE /api/recipes/:id/components/:componentId
// @access  Private
exports.removeComponent = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    if (recipe.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this recipe' });
    }

    recipe.components = recipe.components.filter(
      (c) => c._id.toString() !== req.params.componentId
    );

    await recipe.save();

    const updated = await Recipe.findById(recipe._id)
      .populate('components.ingredient', 'name category defaultUnit')
      .populate('components.recipe', 'name category');

    res.json(updated);
  } catch (error) {
    next(error);
  }
};
