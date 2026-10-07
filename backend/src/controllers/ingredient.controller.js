const Ingredient = require('../models/Ingredient');
const Recipe = require('../models/Recipe');

// @desc    Get all raw ingredients
// @route   GET /api/ingredients
// @access  Public
exports.getAllIngredients = async (req, res, next) => {
  try {
    const { search, category } = req.query;
    let query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    const ingredients = await Ingredient.find(query).sort({ name: 1 });
    res.json(ingredients);
  } catch (error) {
    next(error);
  }
};

// @desc    Get ingredient by ID + recipes using it
// @route   GET /api/ingredients/:id
// @access  Public
exports.getIngredientById = async (req, res, next) => {
  try {
    const ingredient = await Ingredient.findById(req.params.id);
    if (!ingredient) {
      return res.status(404).json({ message: 'Ingredient not found' });
    }

    // Find public recipes using this ingredient
    const usedInRecipes = await Recipe.find({
      visibility: 'public',
      'components.type': 'ingredient',
      'components.ingredient': ingredient._id,
    })
      .select('name image category servings owner')
      .populate('owner', 'name');

    res.json({
      ingredient,
      usedInRecipes,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new ingredient
// @route   POST /api/ingredients
// @access  Private
exports.createIngredient = async (req, res, next) => {
  try {
    const { name, category, defaultUnit, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Ingredient name is required' });
    }

    const existing = await Ingredient.findOne({ name: { $regex: `^${name.trim()}$`, $options: 'i' } });
    if (existing) {
      return res.status(400).json({ message: 'Ingredient with this name already exists' });
    }

    const ingredient = await Ingredient.create({
      name: name.trim(),
      category: category || 'Pantry Extras',
      defaultUnit: defaultUnit || 'g',
      description: description || '',
      createdBy: req.user ? req.user._id : null,
    });

    res.status(201).json(ingredient);
  } catch (error) {
    next(error);
  }
};

// @desc    Update ingredient
// @route   PUT /api/ingredients/:id
// @access  Private
exports.updateIngredient = async (req, res, next) => {
  try {
    const { name, category, defaultUnit, description } = req.body;
    const ingredient = await Ingredient.findById(req.params.id);

    if (!ingredient) {
      return res.status(404).json({ message: 'Ingredient not found' });
    }

    if (name) ingredient.name = name.trim();
    if (category) ingredient.category = category;
    if (defaultUnit) ingredient.defaultUnit = defaultUnit;
    if (description !== undefined) ingredient.description = description;

    await ingredient.save();
    res.json(ingredient);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete ingredient
// @route   DELETE /api/ingredients/:id
// @access  Private
exports.deleteIngredient = async (req, res, next) => {
  try {
    const ingredient = await Ingredient.findById(req.params.id);
    if (!ingredient) {
      return res.status(404).json({ message: 'Ingredient not found' });
    }

    // Check if ingredient is used in any recipes
    const recipeCount = await Recipe.countDocuments({
      'components.type': 'ingredient',
      'components.ingredient': ingredient._id,
    });

    if (recipeCount > 0) {
      return res.status(400).json({
        message: `Cannot delete ingredient: it is currently used in ${recipeCount} recipe(s).`,
      });
    }

    await ingredient.deleteOne();
    res.json({ message: 'Ingredient deleted successfully' });
  } catch (error) {
    next(error);
  }
};
