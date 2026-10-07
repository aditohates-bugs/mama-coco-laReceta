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
const validate = require('../middleware/validate');
const { createIngredientSchema } = require('../utils/schemas');

router.route('/')
  .get(getAllIngredients)
  .post(protect, validate(createIngredientSchema), createIngredient);

router.route('/:id')
  .get(getIngredientById)
  .put(protect, validate(createIngredientSchema.partial()), updateIngredient)
  .delete(protect, deleteIngredient);

module.exports = router;
