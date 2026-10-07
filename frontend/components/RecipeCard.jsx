'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Layers, Users, Eye, Utensils, X, Compass, User } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';

export default function RecipeCard({ recipe }) {
  const router = useRouter();
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [isExpanding, setIsExpanding] = useState(false);

  if (!recipe) return null;

  const recipeId = recipe._id || recipe.id;
  const ownerName = recipe.owner?.name || recipe.owner || null;

  const subRecipes = recipe.components?.filter((c) => c.type === 'recipe') || [];
  const rawIngredients = recipe.components?.filter((c) => c.type === 'ingredient') || [];

  const subRecipeCount = recipe.subRecipeCount !== undefined ? recipe.subRecipeCount : subRecipes.length;
  const rawIngCount = recipe.rawIngCount !== undefined ? recipe.rawIngCount : rawIngredients.length;

  const handleCardClick = (e) => {
    if (e.target.closest('button') || e.target.closest('a')) return;
    e.preventDefault();
    setIsExpanding(true);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      router.push(`/recipes/${recipeId}`);
      return;
    }

    if (typeof document !== 'undefined' && document.startViewTransition) {
      document.startViewTransition(() => {
        router.push(`/recipes/${recipeId}`);
      });
    } else {
      setTimeout(() => {
        router.push(`/recipes/${recipeId}`);
      }, 260);
    }
  };

  return (
    <>
      <div
        onClick={handleCardClick}
        className={`group flex flex-col bg-[#FBF7E9] border border-[#D9CC9E] rounded-3xl overflow-hidden hover:border-[#C96E4D] hover:shadow-xl transition-all duration-300 ease-out cursor-pointer relative ${
          isExpanding
            ? 'scale-[1.03] shadow-2xl z-30 ring-2 ring-[#C96E4D] opacity-95 transition-transform duration-300'
            : 'hover:-translate-y-1'
        }`}
      >
        {/* Image Container */}
        <div className="relative aspect-4/3 w-full overflow-hidden bg-[#F8F2DC]">
          <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105 group-hover:translate-y-[-1%]">
            <ImageWithFallback
              src={recipe.image}
              title={recipe.name}
              category={recipe.category}
              alt={recipe.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Category Pill */}
          <div className="absolute top-3.5 left-3.5 bg-[#FBF7E9]/95 backdrop-blur-xs px-3.5 py-1 rounded-full border border-[#D9CC9E] text-[11px] font-semibold tracking-wider text-[#29251D] uppercase shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            {recipe.category || 'Main Course'}
          </div>

          {/* Quick Inspect Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setQuickViewOpen(true);
            }}
            aria-label={`Quick inspect ${recipe.name}`}
            className="absolute bottom-3.5 right-3.5 bg-[#FBF7E9]/95 hover:bg-[#C96E4D] hover:text-white text-[#29251D] px-3 py-1.5 rounded-full border border-[#D9CC9E] text-xs font-semibold tracking-wide transition-all duration-200 shadow-xs flex items-center gap-1.5 opacity-90 group-hover:opacity-100 hover:scale-105 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick Inspect
          </button>

          <div className="absolute top-3.5 right-3.5 w-7 h-7 rounded-full bg-[#FBF7E9]/90 border border-[#D9CC9E] flex items-center justify-center text-[#69785A] opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-2xs">
            <Compass className="w-4 h-4 text-[#C96E4D]" />
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 flex flex-col flex-1 justify-between gap-4">
          <div className="space-y-2">
            <h3 className="font-serif text-2xl font-semibold text-[#29251D] group-hover:text-[#C96E4D] transition-colors leading-snug">
              {recipe.name}
            </h3>

            {recipe.description && (
              <p className="text-xs text-[#6B665D] line-clamp-2 leading-relaxed font-sans">
                {recipe.description}
              </p>
            )}
          </div>

          {/* Footer Metrics */}
          <div className="pt-3.5 border-t border-[#D9CC9E]/70 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#6B665D]">
              <span className="flex items-center gap-1.5 font-medium">
                <Users className="w-3.5 h-3.5 text-[#69785A]" />
                {recipe.servings || 1} servings
              </span>

              <span className="text-[11px] font-mono text-[#C96E4D] bg-[#C96E4D]/10 px-2.5 py-0.5 rounded-full font-semibold border border-[#C96E4D]/20">
                {subRecipeCount > 0
                  ? `${subRecipeCount} sub-recipe${subRecipeCount > 1 ? 's' : ''}`
                  : `${rawIngCount} direct ingredients`}
              </span>
            </div>

            {ownerName && (
              <div className="text-[11px] text-[#6B665D] flex items-center gap-1 font-mono">
                <User className="w-3 h-3 text-[#69785A]" />
                <span>By {ownerName}</span>
              </div>
            )}

            <div className="flex items-center justify-between text-xs font-semibold text-[#C96E4D] pt-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#69785A] font-medium">
                Composition
              </span>
              <span className="flex items-center gap-1 group-hover:translate-x-1.5 transition-transform duration-300">
                Open Recipe <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setQuickViewOpen(false)}
        >
          <div
            className="bg-[#FBF7E9] border border-[#D9CC9E] rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-6 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setQuickViewOpen(false)}
              className="absolute top-4 right-4 p-2 text-[#6B665D] hover:text-[#29251D] hover:bg-[#F8F2DC] rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-[#C96E4D] font-bold">
                {recipe.category}
              </span>
              <h3 className="font-serif text-3xl font-semibold text-[#29251D]">
                {recipe.name}
              </h3>
              {recipe.description && (
                <p className="text-xs text-[#6B665D] leading-relaxed">
                  {recipe.description}
                </p>
              )}
            </div>

            {/* Quick breakdown */}
            <div className="space-y-4 bg-[#F8F2DC] p-4 rounded-2xl border border-[#D9CC9E]">
              {subRecipes.length > 0 && (
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#C96E4D] uppercase tracking-wider flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" /> Sub-Recipes:
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {subRecipes.map((comp, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-full bg-[#FBF7E9] border border-[#D9CC9E] text-xs font-medium text-[#29251D]">
                        {comp.recipe?.name || comp.name || 'Sub-recipe'}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {rawIngredients.length > 0 && (
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#69785A] uppercase tracking-wider flex items-center gap-1.5">
                    <Utensils className="w-3.5 h-3.5" /> Direct Ingredients:
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {rawIngredients.map((comp, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-full bg-[#FBF7E9] border border-[#D9CC9E] text-xs font-medium text-[#29251D]">
                        {comp.ingredient?.name || comp.name || 'Ingredient'}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setQuickViewOpen(false)}
                className="px-5 py-2.5 rounded-full border border-[#D9CC9E] text-xs font-semibold text-[#29251D] uppercase hover:bg-[#F8F2DC] cursor-pointer"
              >
                Close
              </button>
              <Link
                href={`/recipes/${recipeId}`}
                onClick={() => setQuickViewOpen(false)}
                className="px-6 py-2.5 rounded-full bg-[#C96E4D] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#B85E3D] transition-colors flex items-center gap-1.5 shadow-xs"
              >
                Full Recipe Details <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
