const express = require('express');
const router = express.Router();
const {
  getAllIngredients,
  getIngredientById,
  createIngredient,
  updateIngredient,
  deleteIngredient,
} = require('../controllers/ingredient.controller');
const { protect } = require('../middleware/auth');

router.route('/')
  .get(getAllIngredients)
  .post(protect, createIngredient);

router.route('/:id')
  .get(getIngredientById)
  .put(protect, updateIngredient)
  .delete(protect, deleteIngredient);

module.exports = router;
