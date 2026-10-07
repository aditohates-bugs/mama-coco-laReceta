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

router.route('/')
  .get(optionalAuth, getAllRecipes)
  .post(protect, createRecipe);

router.route('/:id')
  .get(optionalAuth, getRecipeById)
  .put(protect, updateRecipe)
  .delete(protect, deleteRecipe);

router.post('/:id/save', protect, toggleSaveRecipe);

router.get('/:id/tree', optionalAuth, getRecipeTree);
router.get('/:id/ingredients', optionalAuth, getRecipeIngredients);

router.post('/:id/components', protect, addComponent);
router.delete('/:id/components/:componentId', protect, removeComponent);

module.exports = router;
