const express = require('express');
const router = express.Router();
const {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  toggleSaveRecipe,
  getRecipeTree,
  getRecipeIngredients,
  addComponent,
  removeComponent,
} = require('../controllers/recipe.controller');
const { protect, optionalAuth } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createRecipeSchema, updateRecipeSchema } = require('../utils/schemas');

router.route('/')
  .get(optionalAuth, getAllRecipes)
  .post(protect, validate(createRecipeSchema), createRecipe);

router.route('/:id')
  .get(optionalAuth, getRecipeById)
  .put(protect, validate(updateRecipeSchema), updateRecipe)
  .delete(protect, deleteRecipe);

router.post('/:id/save', protect, toggleSaveRecipe);

router.get('/:id/tree', optionalAuth, getRecipeTree);
router.get('/:id/ingredients', optionalAuth, getRecipeIngredients);

router.post('/:id/components', protect, addComponent);
router.delete('/:id/components/:componentId', protect, removeComponent);

module.exports = router;
