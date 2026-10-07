const mongoose = require('mongoose');

const ingredientSchema = new mongoose.Schema(
  {
    sourceId: {
      type: String,
      default: null,
    },
    name: {
      type: String,
      required: [true, 'Ingredient name is required'],
      unique: true,
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'Fresh Produce',
        'Dairy & Eggs',
        'Grains & Staples',
        'Oils & Condiments',
        'Spices & Seasonings',
        'Proteins & Meat',
        'Sweeteners',
        'Pantry Extras',
      ],
      default: 'Pantry Extras',
    },
    defaultUnit: {
      type: String,
      default: 'g',
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

ingredientSchema.index({ name: 'text', category: 'text' });

module.exports = mongoose.model('Ingredient', ingredientSchema);
