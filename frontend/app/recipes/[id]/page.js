'use client';
import { useState, useMemo, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Clock, Users, Layers, Share2, Heart, Edit3, Sparkles, AlertCircle } from 'lucide-react';
import { getRecipeById, getCompositionTree, getExpandedTotalIngredients } from '@/lib/data';
import ImageWithFallback from '@/components/ImageWithFallback';
import SegmentedSwitch from '@/components/SegmentedSwitch';
import CompositionTree from '@/components/CompositionTree';
import TotalIngredientsList from '@/components/TotalIngredientsList';

export default function RecipeDetailPage({ params }) {
  const resolvedParams = use(params);
  const recipeId = resolvedParams.id;

  const recipe = useMemo(() => getRecipeById(recipeId), [recipeId]);
  const [activeTab, setActiveTab] = useState('composition'); // 'composition' | 'ingredients'
  const [servingMultiplier, setServingMultiplier] = useState(1);
  const [saved, setSaved] = useState(false);

  if (!recipe) {
    notFound();
  }

  // Calculate composition tree and expanded total ingredients recursively
  const tree = useMemo(() => {
    return getCompositionTree(recipe.id, servingMultiplier);
  }, [recipe.id, servingMultiplier]);

  const totalIngredients = useMemo(() => {
    return getExpandedTotalIngredients(recipe.id, servingMultiplier);
  }, [recipe.id, servingMultiplier]);

  const currentServings = recipe.servings * servingMultiplier;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Back Link */}
      <div>
        <Link
          href="/recipes"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6C665D] hover:text-[#B9664E] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Recipe Library
        </Link>
      </div>

      {/* Flagship Recipe Header / Identity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left: Recipe Hero Image */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-4/3 rounded-3xl overflow-hidden border border-[#DED8CA] shadow-md bg-[#FAF8F3]">
            <ImageWithFallback
              src={recipe.image}
              title={recipe.name}
              alt={recipe.name}
              className="w-full h-full object-cover"
            />
            
            <div className="absolute top-4 left-4 bg-[#F7F4EC]/90 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-[#DED8CA] text-xs font-semibold uppercase tracking-wider text-[#25231F] shadow-xs">
              {recipe.category}
            </div>

            {recipe.depth > 1 && (
              <div className="absolute top-4 right-4 bg-[#667054] text-white px-3 py-1.5 rounded-full text-xs font-mono tracking-wider flex items-center gap-1.5 shadow-xs">
                <Layers className="w-4 h-4" />
                Depth {recipe.depth} Composite
              </div>
            )}
          </div>
        </div>

        {/* Right: Recipe Metadata & Controls */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#B9664E] font-semibold">
              Recipe Identity & Architecture
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#25231F] leading-tight">
              {recipe.name}
            </h1>
            <p className="text-base text-[#6C665D] leading-relaxed font-sans">
              {recipe.description || 'A masterfully structured recipe composition.'}
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-[#FAF8F3] border border-[#DED8CA] font-sans">
            <div>
              <span className="text-[11px] font-mono text-[#6C665D] uppercase tracking-wider">Servings</span>
              <div className="flex items-center gap-2 mt-1">
                <Users className="w-4 h-4 text-[#667054]" />
                <span className="font-serif text-xl font-semibold text-[#25231F]">
                  {currentServings}
                </span>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono text-[#6C665D] uppercase tracking-wider">Total Time</span>
              <div className="flex items-center gap-2 mt-1">
                <Clock className="w-4 h-4 text-[#667054]" />
                <span className="font-serif text-xl font-semibold text-[#25231F]">
                  {recipe.prepTime + recipe.cookTime}m
                </span>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono text-[#6C665D] uppercase tracking-wider">Sub-Recipes</span>
              <div className="flex items-center gap-2 mt-1">
                <Layers className="w-4 h-4 text-[#B9664E]" />
                <span className="font-serif text-xl font-semibold text-[#25231F]">
                  {recipe.subRecipeCount}
                </span>
              </div>
            </div>
          </div>

          {/* Serving Scaler */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-[#EFEBE0] border border-[#DED8CA]">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#25231F]">
              Adjust Scale Multiplier:
            </span>
            <div className="flex items-center gap-2">
              {[0.5, 1, 2, 3].map((mult) => (
                <button
                  key={mult}
                  onClick={() => setServingMultiplier(mult)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                    servingMultiplier === mult
                      ? 'bg-[#25231F] text-[#F7F4EC] shadow-xs'
                      : 'bg-[#FAF8F3] border border-[#DED8CA] text-[#25231F] hover:border-[#25231F]'
                  }`}
                >
                  {mult}x
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => setSaved(!saved)}
              className={`flex-1 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 border ${
                saved
                  ? 'bg-[#B9664E] text-white border-[#B9664E]'
                  : 'bg-[#FAF8F3] border-[#DED8CA] text-[#25231F] hover:border-[#25231F]'
              }`}
            >
              <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
              {saved ? 'Saved in Kitchen' : 'Save Recipe'}
            </button>

            <Link
              href={`/recipes/${recipe.id}/edit`}
              className="px-5 py-3 rounded-full bg-[#FAF8F3] border border-[#DED8CA] text-[#25231F] hover:border-[#25231F] text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-2"
            >
              <Edit3 className="w-4 h-4 text-[#667054]" />
              Edit
            </Link>

            <button
              onClick={() => alert(`Copied share link for ${recipe.name}`)}
              className="p-3 rounded-full bg-[#FAF8F3] border border-[#DED8CA] text-[#25231F] hover:border-[#25231F] transition-colors"
              aria-label="Share recipe"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* SEGMENTED SWITCH & CORE EXPLORER */}
      <div className="pt-8 border-t border-[#DED8CA] space-y-8">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#25231F]">
              Culinary Breakdown
            </h2>
            <p className="text-xs text-[#6C665D] mt-1 font-sans">
              Switch between recursive nested components and aggregated raw pantry quantities.
            </p>
          </div>

          <SegmentedSwitch activeTab={activeTab} onChange={setActiveTab} />
        </div>

        {/* Tab Content */}
        {activeTab === 'composition' ? (
          <CompositionTree tree={tree} title={`${recipe.name} — Composition Architecture`} />
        ) : (
          <TotalIngredientsList ingredients={totalIngredients} servings={currentServings} />
        )}

      </div>

    </div>
  );
}
