'use client';

import { use, useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Trash2, Layers, Utensils, Save, AlertCircle } from 'lucide-react';
import { recipesApi, ingredientsApi, getCurrentUser } from '@/lib/api';

export default function EditRecipePage({ params }) {
  const router = useRouter();
  const resolvedParams = use(params);
  const recipeId = resolvedParams.id;

  const [recipe, setRecipe] = useState(null);
  const [allIngredients, setAllIngredients] = useState([]);
  const [allRecipes, setAllRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Main Course');
  const [servings, setServings] = useState(4);
  const [description, setDescription] = useState('');
  const [visibility, setVisibility] = useState('public');
  const [instructionsText, setInstructionsText] = useState('');
  const [ingredientRows, setIngredientRows] = useState([]);
  const [subRecipeRows, setSubRecipeRows] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
      return;
    }

    Promise.all([
      recipesApi.getById(recipeId),
      ingredientsApi.getAll().catch(() => []),
      recipesApi.getAll().catch(() => []),
    ]).then(([recRes, ingData, recData]) => {
      const rec = recRes.recipe;
      setRecipe(rec);
      setAllIngredients(ingData);
      setAllRecipes(recData);

      setName(rec.name || '');
      setCategory(rec.category || 'Main Course');
      setServings(rec.servings || 1);
      setDescription(rec.description || '');
      setVisibility(rec.visibility || 'public');
      setInstructionsText((rec.instructions || []).join('\n'));

      const ingRows = (rec.components || [])
        .filter((c) => c.type === 'ingredient' && c.ingredient)
        .map((c) => ({
          ingredient: c.ingredient._id || c.ingredient,
          quantity: c.quantity,
          unit: c.unit,
        }));

      const subRows = (rec.components || [])
        .filter((c) => c.type === 'recipe' && c.recipe)
        .map((c) => ({
          recipe: c.recipe._id || c.recipe,
          quantity: c.quantity,
          unit: c.unit || 'portion',
        }));

      setIngredientRows(ingRows);
      setSubRecipeRows(subRows);
      setLoading(false);
    }).catch((err) => {
      console.error('Failed to load recipe edit data:', err);
      setLoading(false);
    });
  }, [recipeId, router]);

  const categories = [
    'Main Course',
    'Sauces & Bases',
    'Breads & Doughs',
    'Soups & Stews',
    'Appetizers',
    'Desserts',
    'Salads',
    'Beverages',
  ];

  const addIngredientRow = () => {
    const defaultIng = allIngredients[0];
    setIngredientRows([
      ...ingredientRows,
      { ingredient: defaultIng?._id || '', quantity: 50, unit: defaultIng?.defaultUnit || 'g' },
    ]);
  };

  const removeIngredientRow = (index) => {
    setIngredientRows(ingredientRows.filter((_, i) => i !== index));
  };

  const updateIngredientRow = (index, field, value) => {
    const updated = [...ingredientRows];
    updated[index][field] = value;
    setIngredientRows(updated);
  };

  const addSubRecipeRow = () => {
    const defaultRec = allRecipes[0];
    setSubRecipeRows([
      ...subRecipeRows,
      { recipe: defaultRec?._id || '', quantity: 1, unit: 'portion' },
    ]);
  };

  const removeSubRecipeRow = (index) => {
    setSubRecipeRows(subRecipeRows.filter((_, i) => i !== index));
  };

  const updateSubRecipeRow = (index, field, value) => {
    const updated = [...subRecipeRows];
    updated[index][field] = value;
    setSubRecipeRows(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const components = [];

    ingredientRows.forEach((row) => {
      if (row.ingredient && row.quantity > 0) {
        components.push({
          type: 'ingredient',
          ingredient: row.ingredient,
          quantity: parseFloat(row.quantity),
          unit: row.unit || 'g',
        });
      }
    });

    subRecipeRows.forEach((row) => {
      if (row.recipe && row.quantity > 0) {
        components.push({
          type: 'recipe',
          recipe: row.recipe,
          quantity: parseFloat(row.quantity),
          unit: row.unit || 'portion',
        });
      }
    });

    const instructions = instructionsText
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    setSubmitting(true);

    try {
      await recipesApi.update(recipeId, {
        name,
        description,
        servings,
        category,
        visibility,
        components,
        instructions,
      });

      router.push(`/recipes/${recipeId}`);
    } catch (err) {
      setError(err.message || 'Failed to update recipe composition.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-[1340px] mx-auto px-4 py-20 text-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#C96E4D] mx-auto mb-4" />
        <p className="font-serif text-lg text-[#6B665D]">Loading recipe editor...</p>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-[#28251F]">Recipe Not Found</h1>
        <p className="text-sm text-[#6B665D]">You do not have permission to edit this recipe or it does not exist.</p>
        <Link href="/recipes" className="inline-block px-6 py-2.5 rounded-full bg-[#C96E4D] text-white text-xs font-semibold uppercase">
          Back to Recipes
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Back link */}
      <div>
        <Link
          href={`/recipes/${recipeId}`}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6B665D] hover:text-[#C96E4D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Cancel & Return to Recipe
        </Link>
      </div>

      {/* Header */}
      <div className="bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-8 sm:p-10 space-y-2 shadow-xs">
        <span className="text-xs font-mono uppercase tracking-widest text-[#C96E4D] font-semibold">
          Update Recipe
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#28251F]">
          Edit {recipe.name}
        </h1>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <div>
            <strong>Cycle / Update Error: </strong>
            <span>{error}</span>
          </div>
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-10">
        
        {/* Section 1 */}
        <div className="bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <h2 className="font-serif text-2xl font-semibold text-[#28251F] border-b border-[#DDD8CA]/80 pb-3">
            1. Recipe Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="sm:col-span-2">
              <label className="block text-xs font-mono uppercase text-[#28251F] mb-1.5 font-semibold">
                Recipe Title
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-[#F7F5ED] border border-[#DDD8CA] rounded-xl text-base text-[#28251F] focus:outline-none focus:border-[#C96E4D]"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#28251F] mb-1.5 font-semibold">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 bg-[#F7F5ED] border border-[#DDD8CA] rounded-xl text-sm text-[#28251F] focus:outline-none focus:border-[#C96E4D]"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#28251F] mb-1.5 font-semibold">
                Servings
              </label>
              <input
                type="number"
                min="1"
                required
                value={servings}
                onChange={(e) => setServings(parseInt(e.target.value) || 1)}
                className="w-full px-4 py-3 bg-[#F7F5ED] border border-[#DDD8CA] rounded-xl text-sm text-[#28251F] focus:outline-none focus:border-[#C96E4D]"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#28251F] mb-1.5 font-semibold">
                Visibility
              </label>
              <select
                value={visibility}
                onChange={(e) => setVisibility(e.target.value)}
                className="w-full px-4 py-3 bg-[#F7F5ED] border border-[#DDD8CA] rounded-xl text-sm text-[#28251F] focus:outline-none focus:border-[#C96E4D]"
              >
                <option value="public">Public (Visible to everyone)</option>
                <option value="private">Private (Only visible to me)</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-mono uppercase text-[#28251F] mb-1.5 font-semibold">
                Description
              </label>
              <textarea
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 bg-[#F7F5ED] border border-[#DDD8CA] rounded-xl text-sm text-[#28251F] focus:outline-none focus:border-[#C96E4D]"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Raw Ingredients */}
        <div className="bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#DDD8CA]/80 pb-3">
            <div className="flex items-center gap-2">
              <Utensils className="w-5 h-5 text-[#69785A]" />
              <h2 className="font-serif text-2xl font-semibold text-[#28251F]">
                2. Raw Ingredients
              </h2>
            </div>
            <button
              type="button"
              onClick={addIngredientRow}
              className="px-4 py-2 rounded-full bg-[#69785A] text-white hover:bg-[#28251F] text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Ingredient
            </button>
          </div>

          <div className="space-y-3">
            {ingredientRows.map((row, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-3 bg-[#F7F5ED] border border-[#DDD8CA]/80 rounded-2xl">
                <div className="flex-1">
                  <select
                    value={row.ingredient}
                    onChange={(e) => updateIngredientRow(idx, 'ingredient', e.target.value)}
                    className="w-full px-3 py-2 bg-[#FFFDF8] border border-[#DDD8CA] rounded-xl text-sm text-[#28251F] focus:outline-none"
                  >
                    {allIngredients.map((ing) => (
                      <option key={ing._id} value={ing._id}>
                        {ing.name} ({ing.category})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="w-full sm:w-28">
                  <input
                    type="number"
                    min="0.01"
                    step="any"
                    value={row.quantity}
                    onChange={(e) => updateIngredientRow(idx, 'quantity', e.target.value)}
                    className="w-full px-3 py-2 bg-[#FFFDF8] border border-[#DDD8CA] rounded-xl text-sm font-mono text-[#28251F]"
                  />
                </div>

                <div className="w-full sm:w-24">
                  <input
                    type="text"
                    value={row.unit}
                    onChange={(e) => updateIngredientRow(idx, 'unit', e.target.value)}
                    className="w-full px-3 py-2 bg-[#FFFDF8] border border-[#DDD8CA] rounded-xl text-sm font-mono text-[#28251F]"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => removeIngredientRow(idx)}
                  className="p-2 text-[#6B665D] hover:text-[#C96E4D] hover:bg-[#EFECE2] rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Recipes Used */}
        <div className="bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#DDD8CA]/80 pb-3">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#C96E4D]" />
              <h2 className="font-serif text-2xl font-semibold text-[#28251F]">
                3. Sub-Recipes Used
              </h2>
            </div>
            <button
              type="button"
              onClick={addSubRecipeRow}
              className="px-4 py-2 rounded-full bg-[#C96E4D] text-white hover:bg-[#B85E3D] text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Sub-Recipe
            </button>
          </div>

          <div className="space-y-3">
            {subRecipeRows.map((row, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-3 bg-[#F7F5ED] border border-[#DDD8CA]/80 rounded-2xl">
                <div className="flex-1">
                  <select
                    value={row.recipe}
                    onChange={(e) => updateSubRecipeRow(idx, 'recipe', e.target.value)}
                    className="w-full px-3 py-2 bg-[#FFFDF8] border border-[#DDD8CA] rounded-xl text-sm text-[#28251F]"
                  >
                    {allRecipes.map((r) => (
                      <option key={r._id} value={r._id}>
                        {r.name} ({r.category})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="w-full sm:w-28">
                  <input
                    type="number"
                    min="1"
                    value={row.quantity}
                    onChange={(e) => updateSubRecipeRow(idx, 'quantity', e.target.value)}
                    className="w-full px-3 py-2 bg-[#FFFDF8] border border-[#DDD8CA] rounded-xl text-sm font-mono text-[#28251F]"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => removeSubRecipeRow(idx)}
                  className="p-2 text-[#6B665D] hover:text-[#C96E4D] hover:bg-[#EFECE2] rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Instructions */}
        <div className="bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-6 sm:p-8 space-y-4 shadow-xs">
          <h2 className="font-serif text-2xl font-semibold text-[#28251F] border-b border-[#DDD8CA]/80 pb-3">
            4. Preparation Steps (Optional)
          </h2>
          <textarea
            rows="4"
            placeholder="Enter each step on a new line"
            value={instructionsText}
            onChange={(e) => setInstructionsText(e.target.value)}
            className="w-full px-4 py-3 bg-[#F7F5ED] border border-[#DDD8CA] rounded-xl text-sm text-[#28251F] focus:outline-none focus:border-[#C96E4D]"
          />
        </div>

        {/* Submit */}
        <div className="pt-4 flex items-center justify-end gap-4">
          <Link
            href={`/recipes/${recipeId}`}
            className="px-6 py-3.5 rounded-full border border-[#DDD8CA] text-[#28251F] text-xs font-semibold uppercase tracking-wider bg-[#FFFDF8]"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className="px-8 py-3.5 rounded-full bg-[#C96E4D] text-white hover:bg-[#B85E3D] text-xs font-semibold uppercase tracking-wider transition-colors shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {submitting ? 'Updating...' : 'Update Recipe'}
          </button>
        </div>

      </form>

    </div>
  );
}
