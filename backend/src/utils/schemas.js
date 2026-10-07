const { z } = require('zod');

// ── Auth Schemas ──────────────────────────────────────────────────────────────

const registerSchema = z.object({
  name: z.string({ required_error: 'Name is required' }).trim().min(2, 'Name must be at least 2 characters'),
  email: z.string({ required_error: 'Email is required' }).email('Invalid email address'),
  password: z.string({ required_error: 'Password is required' }).min(6, 'Password must be at least 6 characters'),
  bio: z.string().max(300).optional(),
});

const loginSchema = z.object({
  email: z.string({ required_error: 'Email is required' }).email('Invalid email address'),
  password: z.string({ required_error: 'Password is required' }).min(1, 'Password is required'),
});

// ── Component Sub-Schema ──────────────────────────────────────────────────────

const objectIdRegex = /^[a-f\d]{24}$/i;

const componentSchema = z
  .object({
    type: z.enum(['ingredient', 'recipe'], {
      required_error: 'Component type is required',
      invalid_type_error: "Component type must be 'ingredient' or 'recipe'",
    }),
    ingredient: z
      .string()
      .regex(objectIdRegex, 'Invalid ingredient ID')
      .optional(),
    recipe: z
      .string()
      .regex(objectIdRegex, 'Invalid sub-recipe ID')
      .optional(),
    quantity: z
      .number({ required_error: 'Quantity is required', invalid_type_error: 'Quantity must be a number' })
      .positive('Quantity must be greater than 0'),
    unit: z.string({ required_error: 'Unit is required' }).trim().min(1, 'Unit cannot be empty'),
  })
  .refine(
    (data) => {
      if (data.type === 'ingredient') return !!data.ingredient;
      if (data.type === 'recipe') return !!data.recipe;
      return false;
    },
    {
      message: "A component of type 'ingredient' must have an ingredient ID; type 'recipe' must have a recipe ID",
    }
  );

// ── Recipe Schemas ────────────────────────────────────────────────────────────

const createRecipeSchema = z.object({
  name: z.string({ required_error: 'Recipe name is required' }).trim().min(1, 'Name cannot be empty').max(150),
  description: z.string().max(2000).optional().default(''),
  servings: z.number().int().positive('Servings must be a positive integer').optional().default(1),
  category: z
    .enum([
      'Breakfast',
      'Appetizer',
      'Soup',
      'Salad',
      'Main Course',
      'Side Dish',
      'Dessert',
      'Beverage',
      'Sauce & Condiment',
      'Baked Goods',
      'Snack',
      'Other',
    ])
    .optional()
    .default('Main Course'),
  prepTime: z.number().int().nonnegative().optional().default(15),
  cookTime: z.number().int().nonnegative().optional().default(20),
  image: z.string().url('Invalid image URL').nullable().optional(),
  visibility: z.enum(['public', 'private']).optional().default('public'),
  components: z.array(componentSchema).optional().default([]),
  instructions: z.array(z.string().min(1)).optional().default([]),
});

const updateRecipeSchema = createRecipeSchema.partial();

// ── Ingredient Schemas ────────────────────────────────────────────────────────

const createIngredientSchema = z.object({
  name: z.string({ required_error: 'Ingredient name is required' }).trim().min(1).max(100),
  category: z
    .enum([
      'Fresh Produce',
      'Dairy & Eggs',
      'Grains & Staples',
      'Oils & Condiments',
      'Spices & Seasonings',
      'Proteins & Meat',
      'Sweeteners',
      'Pantry Extras',
    ])
    .optional()
    .default('Pantry Extras'),
  defaultUnit: z.string().trim().min(1).max(20).optional().default('g'),
  description: z.string().max(500).optional().default(''),
});

module.exports = {
  registerSchema,
  loginSchema,
  createRecipeSchema,
  updateRecipeSchema,
  createIngredientSchema,
};
