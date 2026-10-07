'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Trash2, Layers, Utensils, Save, Sparkles } from 'lucide-react';
import { getAllIngredients, getAllRecipes, getCategories } from '@/lib/data';

export default function CreateRecipePage() {
  const router = useRouter();

  const allIngredients = useMemo(() => getAllIngredients(), []);
  const allRecipes = useMemo(() => getAllRecipes(), []);
  const categories = useMemo(() => getCategories(), []);

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState(categories[0] || 'Main Course');
  const [servings, setServings] = useState(4);
  const [description, setDescription] = useState('');

  // Dynamic ingredient components
  const [ingredientRows, setIngredientRows] = useState([
    { ingredient_id: allIngredients[0]?.id || 'ing_flour', quantity: 100, unit: 'g' }
  ]);

  // Dynamic sub-recipe components
  const [subRecipeRows, setSubRecipeRows] = useState([
    { recipe_id: allRecipes[0]?.id || 'recipe_tomato_sauce', quantity: 1 }
  ]);

  // Ingredient Row Handlers
  const addIngredientRow = () => {
    setIngredientRows([
      ...ingredientRows,
      { ingredient_id: allIngredients[0]?.id || 'ing_flour', quantity: 50, unit: 'g' }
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

  // Sub-Recipe Row Handlers
  const addSubRecipeRow = () => {
    setSubRecipeRows([
      ...subRecipeRows,
      { recipe_id: allRecipes[0]?.id || 'recipe_tomato_sauce', quantity: 1 }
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

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Success! Created recipe composition "${name}" with ${ingredientRows.length} raw ingredients and ${subRecipeRows.length} sub-recipes.`);
    router.push('/my-kitchen');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Back link */}
      <div>
        <Link
          href="/my-kitchen"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6C665D] hover:text-[#B9664E] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to My Kitchen
        </Link>
      </div>

      {/* Header */}
      <div className="space-y-3 border-b border-[#DED8CA] pb-8">
        <span className="text-xs font-mono uppercase tracking-widest text-[#B9664E] font-semibold">
          Recursive Composition Engine
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#25231F]">
          Create Recipe Composition
        </h1>
        <p className="text-base text-[#6C665D] font-sans">
          Construct a recipe from raw pantry items and existing sub-recipes in your culinary library.
        </p>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-10">
        
        {/* Section 1: Basic Recipe Details */}
        <div className="bg-[#FAF8F3] border border-[#DED8CA] rounded-3xl p-6 sm:p-8 space-y-6">
          <h2 className="font-serif text-2xl font-semibold text-[#25231F] border-b border-[#EBE5D8] pb-3">
            1. Recipe Identity
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="sm:col-span-2">
              <label className="block text-xs font-mono uppercase text-[#25231F] mb-1.5 font-semibold">
                Recipe Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Artisanal Truffle Lasagna"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-[#F7F4EC] border border-[#DED8CA] rounded-xl text-base text-[#25231F] focus:outline-none focus:border-[#B9664E]"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#25231F] mb-1.5 font-semibold">
                Category / Cuisine
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 bg-[#F7F4EC] border border-[#DED8CA] rounded-xl text-sm text-[#25231F] focus:outline-none focus:border-[#B9664E]"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#25231F] mb-1.5 font-semibold">
                Default Servings
              </label>
              <input
                type="number"
                min="1"
                required
                value={servings}
                onChange={(e) => setServings(parseInt(e.target.value) || 1)}
                className="w-full px-4 py-3 bg-[#F7F4EC] border border-[#DED8CA] rounded-xl text-sm text-[#25231F] focus:outline-none focus:border-[#B9664E]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-mono uppercase text-[#25231F] mb-1.5 font-semibold">
                Description / Culinary Notes
              </label>
              <textarea
                rows="3"
                placeholder="Describe the composition, flavor profile, and heritage of this dish..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 bg-[#F7F4EC] border border-[#DED8CA] rounded-xl text-sm text-[#25231F] focus:outline-none focus:border-[#B9664E]"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Raw Ingredients */}
        <div className="bg-[#FAF8F3] border border-[#DED8CA] rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-[#EBE5D8] pb-3">
            <div className="flex items-center gap-2">
              <Utensils className="w-5 h-5 text-[#667054]" />
              <h2 className="font-serif text-2xl font-semibold text-[#25231F]">
                2. Raw Ingredients
              </h2>
            </div>
            <button
              type="button"
              onClick={addIngredientRow}
              className="px-3.5 py-1.5 rounded-full bg-[#667054]/15 text-[#667054] hover:bg-[#667054] hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Ingredient
            </button>
          </div>

          <div className="space-y-3">
            {ingredientRows.map((row, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-3 bg-[#F7F4EC] border border-[#EBE5D8] rounded-xl">
                
                {/* Ingredient Dropdown */}
                <div className="flex-1">
                  <select
                    value={row.ingredient_id}
                    onChange={(e) => updateIngredientRow(idx, 'ingredient_id', e.target.value)}
                    className="w-full px-3 py-2 bg-[#FAF8F3] border border-[#DED8CA] rounded-lg text-sm text-[#25231F] focus:outline-none focus:border-[#667054]"
                  >
                    {allIngredients.map((ing) => (
                      <option key={ing.id} value={ing.id}>
                        {ing.name} ({ing.unit})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quantity */}
                <div className="w-full sm:w-28">
                  <input
                    type="number"
                    min="0.1"
                    step="any"
                    value={row.quantity}
                    onChange={(e) => updateIngredientRow(idx, 'quantity', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-[#FAF8F3] border border-[#DED8CA] rounded-lg text-sm font-mono text-[#25231F] focus:outline-none"
                    placeholder="Qty"
                  />
                </div>

                {/* Unit */}
                <div className="w-full sm:w-24">
                  <input
                    type="text"
                    value={row.unit}
                    onChange={(e) => updateIngredientRow(idx, 'unit', e.target.value)}
                    className="w-full px-3 py-2 bg-[#FAF8F3] border border-[#DED8CA] rounded-lg text-sm font-mono text-[#25231F] focus:outline-none"
                    placeholder="Unit"
                  />
                </div>

                {/* Remove Row */}
                {ingredientRows.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeIngredientRow(idx)}
                    className="p-2 text-[#6C665D] hover:text-[#B9664E] hover:bg-[#EFEBE0] rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Sub-Recipe Components (Core Differentiator) */}
        <div className="bg-[#FAF8F3] border border-[#DED8CA] rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-[#EBE5D8] pb-3">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#B9664E]" />
              <h2 className="font-serif text-2xl font-semibold text-[#25231F]">
                3. Nested Sub-Recipe Components
              </h2>
            </div>
            <button
              type="button"
              onClick={addSubRecipeRow}
              className="px-3.5 py-1.5 rounded-full bg-[#B9664E]/15 text-[#B9664E] hover:bg-[#B9664E] hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Sub-Recipe Component
            </button>
          </div>

          <p className="text-xs text-[#6C665D] font-sans">
            Select existing recipes (e.g. Tomato Sauce, Dough, Pesto, Bolognese) to nest inside this recipe.
          </p>

          <div className="space-y-3">
            {subRecipeRows.map((row, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-3 bg-[#F7F4EC] border border-[#EBE5D8] rounded-xl">
                
                {/* Recipe Select */}
                <div className="flex-1">
                  <select
                    value={row.recipe_id}
                    onChange={(e) => updateSubRecipeRow(idx, 'recipe_id', e.target.value)}
                    className="w-full px-3 py-2 bg-[#FAF8F3] border border-[#DED8CA] rounded-lg text-sm text-[#25231F] focus:outline-none focus:border-[#B9664E]"
                  >
                    {allRecipes.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} ({r.category})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Component Quantity */}
                <div className="w-full sm:w-32">
                  <input
                    type="number"
                    min="1"
                    value={row.quantity}
                    onChange={(e) => updateSubRecipeRow(idx, 'quantity', parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 bg-[#FAF8F3] border border-[#DED8CA] rounded-lg text-sm font-mono text-[#25231F] focus:outline-none"
                    placeholder="Portion Qty"
                  />
                </div>

                {/* Remove Row */}
                <button
                  type="button"
                  onClick={() => removeSubRecipeRow(idx)}
                  className="p-2 text-[#6C665D] hover:text-[#B9664E] hover:bg-[#EFEBE0] rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Submit Bar */}
        <div className="pt-4 flex items-center justify-end gap-4">
          <Link
            href="/my-kitchen"
            className="px-6 py-3.5 rounded-full border border-[#DED8CA] text-[#25231F] hover:border-[#25231F] text-xs font-semibold uppercase tracking-wider"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="px-8 py-3.5 rounded-full bg-[#25231F] text-white hover:bg-[#B9664E] text-xs font-semibold uppercase tracking-wider transition-colors shadow-md flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save Recipe Composition
          </button>
        </div>

      </form>

    </div>
  );
}
