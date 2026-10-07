const mongoose = require('mongoose');

const componentSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['ingredient', 'recipe'],
      required: true,
    },
    ingredient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Ingredient',
      required: function () {
        return this.type === 'ingredient';
      },
    },
    recipe: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Recipe',
      required: function () {
        return this.type === 'recipe';
      },
    },
    quantity: {
      type: Number,
      required: true,
      min: [0.001, 'Quantity must be greater than 0'],
    },
    unit: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: true }
);

const recipeSchema = new mongoose.Schema(
  {
    sourceId: {
      type: String,
      default: null,
    },
    name: {
      type: String,
      required: [true, 'Recipe name is required'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    servings: {
      type: Number,
      required: true,
      default: 1,
      min: [1, 'Servings must be at least 1'],
    },
    category: {
      type: String,
      default: 'Main Course',
    },
    prepTime: {
      type: Number,
      default: 15, // in minutes
    },
    cookTime: {
      type: Number,
      default: 20, // in minutes
    },
    image: {
      type: String,
      default: null,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    visibility: {
      type: String,
      enum: ['public', 'private'],
      default: 'public',
    },
    components: [componentSchema],
    instructions: [
      {
        type: String,
      },
    ],
    savedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
  },
  {
    timestamps: true,
  }
);

recipeSchema.index({ name: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Recipe', recipeSchema);
