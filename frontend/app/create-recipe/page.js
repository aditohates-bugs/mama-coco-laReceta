'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Trash2, Layers, Utensils, Save, Sparkles, Compass, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { recipesApi, ingredientsApi, getCurrentUser } from '@/lib/api';

export default function CreateRecipePage() {
  const router = useRouter();

  const [allIngredients, setAllIngredients] = useState([]);
  const [allRecipes, setAllRecipes] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Main Course');
  const [servings, setServings] = useState(4);
  const [description, setDescription] = useState('');
  const [visibility, setVisibility] = useState('public');
  const [instructionsText, setInstructionsText] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Dynamic ingredient rows
  const [ingredientRows, setIngredientRows] = useState([]);

  // Dynamic sub-recipe rows
  const [subRecipeRows, setSubRecipeRows] = useState([]);

  useEffect(() => {
    const user = getCurrentUser();
    if (!user) {
      router.push('/login');
      return;
    }

    Promise.all([
      ingredientsApi.getAll().catch(() => []),
      recipesApi.getAll().catch(() => []),
    ]).then(([ingData, recData]) => {
      setAllIngredients(ingData);
      setAllRecipes(recData);

      if (ingData.length > 0) {
        setIngredientRows([
          { ingredient: ingData[0]._id, quantity: 100, unit: ingData[0].defaultUnit || 'g' },
        ]);
      }
      setLoadingData(false);
    });
  }, [router]);

  const categories = [
    { label: 'Main Course', value: 'Main Course' },
{ label: 'Sauces & Bases', value: 'Sauce & Condiment' },
{ label: 'Breads & Doughs', value: 'Baked Goods' },
{ label: 'Soups & Stews', value: 'Soup' },
{ label: 'Appetizers', value: 'Appetizer' },
{ label: 'Desserts', value: 'Dessert' },
{ label: 'Salads', value: 'Salad' },
{ label: 'Beverages', value: 'Beverage' },
  ];

  // Handlers for Ingredients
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

    if (field === 'ingredient') {
      const selectedIng = allIngredients.find((ing) => ing._id === value);
      if (selectedIng && selectedIng.defaultUnit) {
        updated[index].unit = selectedIng.defaultUnit;
      }
    }

    setIngredientRows(updated);
  };

  // Handlers for Recipes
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

    if (!name.trim()) {
      setError('Recipe title is required');
      return;
    }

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
      const newRecipe = await recipesApi.create({
        name,
        description,
        servings,
        category,
        visibility,
        components,
        instructions,
      });

      router.push(`/recipes/${newRecipe._id}`);
    } catch (err) {
      setError(err.message || 'Failed to create recipe composition.');
    } finally {
      setSubmitting(false);
    }
  };

  const ingMap = useMemo(() => new Map(allIngredients.map((i) => [i._id, i])), [allIngredients]);
  const recMap = useMemo(() => new Map(allRecipes.map((r) => [r._id, r])), [allRecipes]);

  if (loadingData) {
    return (
      <div className="max-w-[1340px] mx-auto px-4 py-20 text-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#C96E4D] mx-auto mb-4" />
        <p className="font-serif text-lg text-[#6B665D]">Loading studio resources...</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Back link */}
      <div>
        <Link
          href="/recipes"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6B665D] hover:text-[#C96E4D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Recipes
        </Link>
      </div>

      {/* Header */}
      <div className="bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-8 sm:p-10 space-y-3 shadow-xs">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C96E4D]/10 text-[#C96E4D] text-xs font-mono uppercase tracking-widest font-bold border border-[#C96E4D]/20">
          <Compass className="w-3.5 h-3.5" />
          Interactive Composition Studio
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#28251F]">
          Create a recipe
        </h1>
        <p className="text-base text-[#6B665D] font-sans">
          Build a new recipe from ingredients and recipes already in your library. Watch the live composition structure update in real-time as you compose.
        </p>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <div>
            <strong>Composition Error: </strong>
            <span>{error}</span>
          </div>
        </div>
      )}

      {/* Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Editor Form */}
        <div className="lg:col-span-7 space-y-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* 1. Recipe Details */}
            <div className="bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
              <h2 className="font-serif text-2xl font-semibold text-[#28251F] border-b border-[#DDD8CA]/80 pb-3">
                1. Recipe Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-mono uppercase text-[#28251F] mb-1.5 font-bold">
                    Recipe Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Garden Herb Focaccia"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F7F5ED] border border-[#DDD8CA] rounded-xl text-base text-[#28251F] focus:outline-none focus:border-[#C96E4D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#28251F] mb-1.5 font-bold">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F7F5ED] border border-[#DDD8CA] rounded-xl text-sm text-[#28251F] focus:outline-none focus:border-[#C96E4D]"
                  >
                    {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#28251F] mb-1.5 font-bold">
                    Base Servings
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
                  <label className="block text-xs font-mono uppercase text-[#28251F] mb-1.5 font-bold">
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
                  <label className="block text-xs font-mono uppercase text-[#28251F] mb-1.5 font-bold">
                    Description & Culinary Notes
                  </label>
                  <textarea
                    rows="2"
                    placeholder="Describe how this recipe comes together..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F7F5ED] border border-[#DDD8CA] rounded-xl text-sm text-[#28251F] focus:outline-none focus:border-[#C96E4D]"
                  />
                </div>
              </div>
            </div>

            {/* 2. Raw Ingredients */}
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
                  <div key={idx} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-3 bg-[#F7F5ED] border border-[#DDD8CA]/80 rounded-2xl animate-in fade-in duration-200">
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
                        className="w-full px-3 py-2 bg-[#FFFDF8] border border-[#DDD8CA] rounded-xl text-sm font-mono text-[#28251F] focus:outline-none"
                        placeholder="Qty"
                      />
                    </div>

                    <div className="w-full sm:w-24">
                      <input
                        type="text"
                        value={row.unit}
                        onChange={(e) => updateIngredientRow(idx, 'unit', e.target.value)}
                        className="w-full px-3 py-2 bg-[#FFFDF8] border border-[#DDD8CA] rounded-xl text-sm font-mono text-[#28251F] focus:outline-none"
                        placeholder="Unit"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => removeIngredientRow(idx)}
                      className="p-2 text-[#6B665D] hover:text-[#C96E4D] hover:bg-[#EFECE2] rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Sub-Recipes Used */}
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

              <p className="text-xs text-[#6B665D] font-sans">
                Nest existing sauces, doughs, or composite dishes inside this new recipe. Cycle prevention runs automatically to prevent loops!
              </p>

              <div className="space-y-3">
                {subRecipeRows.map((row, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-3 bg-[#F7F5ED] border border-[#DDD8CA]/80 rounded-2xl animate-in fade-in duration-200">
                    <div className="flex-1">
                      <select
                        value={row.recipe}
                        onChange={(e) => updateSubRecipeRow(idx, 'recipe', e.target.value)}
                        className="w-full px-3 py-2 bg-[#FFFDF8] border border-[#DDD8CA] rounded-xl text-sm text-[#28251F] focus:outline-none"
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
                        className="w-full px-3 py-2 bg-[#FFFDF8] border border-[#DDD8CA] rounded-xl text-sm font-mono text-[#28251F] focus:outline-none"
                        placeholder="Portions"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => removeSubRecipeRow(idx)}
                      className="p-2 text-[#6B665D] hover:text-[#C96E4D] hover:bg-[#EFECE2] rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Instructions */}
            <div className="bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-6 sm:p-8 space-y-4 shadow-xs">
              <h2 className="font-serif text-2xl font-semibold text-[#28251F] border-b border-[#DDD8CA]/80 pb-3">
                4. Preparation Steps (Optional)
              </h2>
              <textarea
                rows="4"
                placeholder="Enter each step on a new line (e.g. 1. Sauté garlic in olive oil...)"
                value={instructionsText}
                onChange={(e) => setInstructionsText(e.target.value)}
                className="w-full px-4 py-3 bg-[#F7F5ED] border border-[#DDD8CA] rounded-xl text-sm text-[#28251F] focus:outline-none focus:border-[#C96E4D]"
              />
            </div>

            {/* Actions */}
            <div className="pt-2 flex items-center justify-end gap-4">
              <Link
                href="/recipes"
                className="px-6 py-3.5 rounded-full border border-[#DDD8CA] text-[#28251F] hover:border-[#28251F] text-xs font-semibold uppercase tracking-wider bg-[#FFFDF8] cursor-pointer"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={submitting}
                className="px-8 py-3.5 rounded-full bg-[#C96E4D] text-white hover:bg-[#B85E3D] text-xs font-semibold uppercase tracking-wider transition-colors shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {submitting ? 'Saving...' : 'Save Recipe'}
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT COLUMN: Live Structure Preview */}
        <div className="lg:col-span-5 sticky top-24 space-y-6">
          <div className="bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-6 sm:p-8 space-y-6 shadow-md">
            <div className="space-y-1 pb-4 border-b border-[#DDD8CA]/80">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#69785A] font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Live Preview
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#28251F]">
                {name || 'Untitled Recipe'}
              </h3>
              {description && (
                <p className="text-xs text-[#6B665D] line-clamp-2">
                  {description}
                </p>
              )}
              <div className="flex items-center gap-2 pt-2 text-xs font-mono text-[#69785A]">
                <span className="px-2.5 py-0.5 rounded-full bg-[#69785A]/10 font-bold border border-[#69785A]/20">{category}</span>
                <span>• {servings} servings</span>
                <span className="capitalize">• {visibility}</span>
              </div>
            </div>

            {/* Live Composition Architecture */}
            <div className="space-y-3 font-sans">
              <div className="text-xs font-mono uppercase tracking-wider text-[#6B665D] font-bold">
                Composition Architecture:
              </div>

              {subRecipeRows.length > 0 && (
                <div className="space-y-2">
                  {subRecipeRows.map((row, idx) => {
                    const subR = recMap.get(row.recipe);
                    return (
                      <div
                        key={idx}
                        className="p-3 rounded-2xl bg-[#EFECE2] border border-[#DDD8CA] flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-2 font-semibold text-[#28251F]">
                          <Layers className="w-4 h-4 text-[#C96E4D]" />
                          <span>{subR?.name || 'Select Sub-Recipe'}</span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#C96E4D]/15 text-[#C96E4D] border border-[#C96E4D]/20">
                            Sub-Recipe
                          </span>
                        </div>
                        <span className="font-mono text-[#6B665D]">×{row.quantity}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {ingredientRows.length > 0 && (
                <div className="space-y-2">
                  {ingredientRows.map((row, idx) => {
                    const ing = ingMap.get(row.ingredient);
                    return (
                      <div
                        key={idx}
                        className="p-3 rounded-2xl bg-[#F7F5ED] border border-[#DDD8CA]/80 flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-2 font-medium text-[#28251F]">
                          <span className="w-2 h-2 rounded-full bg-[#69785A]" />
                          <span>{ing?.name || 'Select Ingredient'}</span>
                        </div>
                        <span className="font-mono text-[#69785A] font-bold">
                          {row.quantity} {row.unit}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="p-4 rounded-2xl bg-[#EBF0E6] border border-[#DDD8CA] text-xs text-[#69785A] leading-relaxed">
              <strong>Cycle Prevention Active:</strong> When saved, the backend will verify that adding these components will not create a circular dependency loop.
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
