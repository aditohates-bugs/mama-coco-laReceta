'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Users, Layers, Share2, Heart, Edit3, Utensils, Scale, Trash2 } from 'lucide-react';
import { recipesApi, getCurrentUser } from '@/lib/api';
import ImageWithFallback from '@/components/ImageWithFallback';
import SegmentedSwitch from '@/components/SegmentedSwitch';
import CompositionMap from '@/components/CompositionMap';
import TotalIngredientsList from '@/components/TotalIngredientsList';

export default function RecipeDetailPage({ params }) {
  const resolvedParams = use(params);
  const recipeId = resolvedParams.id;
  const router = useRouter();

  const [recipe, setRecipe] = useState(null);
  const [tree, setTree] = useState(null);
  const [expandedIngredients, setExpandedIngredients] = useState([]);
  const [isOwner, setIsOwner] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState('composition'); // 'composition' | 'ingredients'
  const [servingMultiplier, setServingMultiplier] = useState(1);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [recipeRes, treeRes, ingredientsRes] = await Promise.all([
          recipesApi.getById(recipeId),
          recipesApi.getTree(recipeId).catch(() => null),
          recipesApi.getExpandedIngredients(recipeId).catch(() => null),
        ]);

        setRecipe(recipeRes.recipe);
        setIsOwner(recipeRes.isOwner);
        setIsSaved(recipeRes.isSaved);
        setTree(treeRes);
        if (ingredientsRes?.ingredients) {
          setExpandedIngredients(ingredientsRes.ingredients);
        }
      } catch (err) {
        console.error('Failed to load recipe detail:', err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [recipeId]);

  // Recalculate expanded ingredients when portion multiplier changes
  useEffect(() => {
    if (!recipe) return;
    const targetServings = (recipe.servings || 1) * servingMultiplier;

    recipesApi.getExpandedIngredients(recipeId, targetServings).then((res) => {
      if (res?.ingredients) {
        setExpandedIngredients(res.ingredients);
      }
    }).catch(() => {});
  }, [recipeId, recipe, servingMultiplier]);

  const handleToggleSave = async () => {
    try {
      const user = getCurrentUser();
      if (!user) {
        router.push('/login');
        return;
      }
      const res = await recipesApi.toggleSave(recipeId);
      setIsSaved(res.isSaved);
    } catch (err) {
      alert(err.message || 'Failed to update saved recipe');
    }
  };

  const handleDeleteRecipe = async () => {
    if (!confirm('Are you sure you want to delete this recipe?')) return;
    try {
      setDeleting(true);
      await recipesApi.delete(recipeId);
      router.push('/my-kitchen');
    } catch (err) {
      alert(err.message || 'Failed to delete recipe');
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-[1340px] mx-auto px-4 py-20 text-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#C96E4D] mx-auto mb-4" />
        <p className="font-serif text-lg text-[#6B665D]">Loading recipe details...</p>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-[#28251F]">Recipe Not Found</h1>
        <p className="text-sm text-[#6B665D]">The requested recipe could not be loaded or is private.</p>
        <Link href="/recipes" className="inline-block px-6 py-2.5 rounded-full bg-[#C96E4D] text-white text-xs font-semibold uppercase">
          Back to Recipes
        </Link>
      </div>
    );
  }

  const subRecipesCount = recipe.components?.filter((c) => c.type === 'recipe').length || 0;
  const rawIngCount = recipe.components?.filter((c) => c.type === 'ingredient').length || 0;
  const currentServings = (recipe.servings || 1) * servingMultiplier;

  return (
    <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Back Link */}
      <div>
        <Link
          href="/recipes"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6B665D] hover:text-[#C96E4D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Recipes
        </Link>
      </div>

      {/* Recipe Header Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left: Recipe Image */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-4/3 rounded-3xl overflow-hidden border border-[#DDD8CA] shadow-md bg-[#FFFDF8]">
            <ImageWithFallback
              src={recipe.image}
              title={recipe.name}
              category={recipe.category}
              alt={recipe.name}
              priority
              className="w-full h-full object-cover"
            />
            
            <div className="absolute top-4 left-4 bg-[#FFFDF8]/95 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-[#DDD8CA] text-xs font-semibold uppercase tracking-wider text-[#28251F] shadow-xs">
              {recipe.category || 'Main Course'}
            </div>

            {subRecipesCount > 0 && (
              <div className="absolute top-4 right-4 bg-[#C96E4D] text-white px-3 py-1.5 rounded-full text-xs font-mono tracking-wider flex items-center gap-1.5 shadow-xs font-semibold">
                <Layers className="w-4 h-4" />
                {subRecipesCount} Sub-Recipes
              </div>
            )}
          </div>
        </div>

        {/* Right: Recipe Metadata & Scale Controls */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#C96E4D] font-bold">
              Culinary Composition
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#28251F] leading-tight">
              {recipe.name}
            </h1>
            {recipe.description && (
              <p className="text-base text-[#6B665D] leading-relaxed font-sans">
                {recipe.description}
              </p>
            )}
            {recipe.owner?.name && (
              <p className="text-xs text-[#69785A] font-mono font-medium">
                Recipe Creator: {recipe.owner.name}
              </p>
            )}
          </div>

          {/* Real Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-[#FFFDF8] border border-[#DDD8CA] font-sans">
            <div>
              <span className="text-[11px] font-mono text-[#6B665D] uppercase tracking-wider">Servings</span>
              <div className="flex items-center gap-2 mt-1">
                <Users className="w-4 h-4 text-[#69785A]" />
                <span className="font-serif text-xl font-semibold text-[#28251F]">
                  {currentServings}
                </span>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono text-[#6B665D] uppercase tracking-wider">Direct Ingredients</span>
              <div className="flex items-center gap-2 mt-1">
                <Utensils className="w-4 h-4 text-[#69785A]" />
                <span className="font-serif text-xl font-semibold text-[#28251F]">
                  {rawIngCount}
                </span>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono text-[#6B665D] uppercase tracking-wider">Nested Recipes</span>
              <div className="flex items-center gap-2 mt-1">
                <Layers className="w-4 h-4 text-[#C96E4D]" />
                <span className="font-serif text-xl font-semibold text-[#28251F]">
                  {subRecipesCount}
                </span>
              </div>
            </div>
          </div>

          {/* Portion Multiplier */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-[#EFECE2] border border-[#DDD8CA]">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#28251F] flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-[#69785A]" /> Adjust Portion Multiplier:
            </span>
            <div className="flex items-center gap-2">
              {[0.5, 1, 2, 3].map((mult) => (
                <button
                  key={mult}
                  onClick={() => setServingMultiplier(mult)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                    servingMultiplier === mult
                      ? 'bg-[#28251F] text-white shadow-xs'
                      : 'bg-[#FFFDF8] border border-[#DDD8CA] text-[#28251F] hover:border-[#28251F]'
                  }`}
                >
                  {mult}x
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleToggleSave}
              className={`flex-1 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 border cursor-pointer ${
                isSaved
                  ? 'bg-[#C96E4D] text-white border-[#C96E4D]'
                  : 'bg-[#FFFDF8] border-[#DDD8CA] text-[#28251F] hover:border-[#28251F]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? 'Saved in My Kitchen' : 'Save to Kitchen'}
            </button>

            {isOwner && (
              <>
                <Link
                  href={`/recipes/${recipe._id}/edit`}
                  className="px-5 py-3.5 rounded-full bg-[#FFFDF8] border border-[#DDD8CA] text-[#28251F] hover:border-[#28251F] text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-2"
                >
                  <Edit3 className="w-4 h-4 text-[#69785A]" />
                  Edit
                </Link>

                <button
                  onClick={handleDeleteRecipe}
                  disabled={deleting}
                  className="p-3.5 rounded-full bg-[#FFFDF8] border border-red-200 text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  title="Delete Recipe"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </>
            )}

            <button
              onClick={() => alert(`Share URL: ${window.location.href}`)}
              className="p-3.5 rounded-full bg-[#FFFDF8] border border-[#DDD8CA] text-[#28251F] hover:border-[#28251F] transition-colors cursor-pointer"
              aria-label="Share recipe"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Instructions Section if present */}
      {recipe.instructions?.length > 0 && (
        <div className="bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xs">
          <h2 className="font-serif text-2xl font-semibold text-[#28251F]">Preparation & Cooking Instructions</h2>
          <ol className="space-y-3 list-decimal list-inside text-sm text-[#28251F] font-sans">
            {recipe.instructions.map((step, idx) => (
              <li key={idx} className="leading-relaxed pl-2">
                <span className="text-[#28251F] font-medium">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* HOW THIS RECIPE COMES TOGETHER SECTION */}
      <div className="pt-8 border-t border-[#DDD8CA] space-y-8">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#28251F]">
              How this recipe comes together
            </h2>
            <p className="text-xs text-[#6B665D] mt-1 font-sans">
              Explore the ingredients and sub-recipes that compose this dish.
            </p>
          </div>

          <SegmentedSwitch activeTab={activeTab} onChange={setActiveTab} />
        </div>

        {/* Tab Content */}
        {activeTab === 'composition' ? (
          <CompositionMap tree={tree} title={`${recipe.name} — Recipe Composition`} />
        ) : (
          <TotalIngredientsList ingredients={expandedIngredients} servings={currentServings} />
        )}

      </div>

    </div>
  );
}
