'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { ingredientsApi } from '@/lib/api';
import RecipeCard from '@/components/RecipeCard';

export default function IngredientDetailPage({ params }) {
  const resolvedParams = use(params);
  const ingId = resolvedParams.id;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ingredientsApi.getById(ingId).then((res) => {
      setData(res);
      setLoading(false);
    }).catch(() => {
      setLoading(false);
    });
  }, [ingId]);

  if (loading) {
    return (
      <div className="max-w-[1340px] mx-auto px-4 py-20 text-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#69785A] mx-auto mb-4" />
        <p className="font-serif text-lg text-[#6B665D]">Loading ingredient details...</p>
      </div>
    );
  }

  if (!data || !data.ingredient) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-[#28251F]">Ingredient Not Found</h1>
        <p className="text-sm text-[#6B665D]">The requested ingredient could not be found.</p>
        <Link href="/ingredients" className="inline-block px-6 py-2.5 rounded-full bg-[#69785A] text-white text-xs font-semibold uppercase">
          Back to Pantry
        </Link>
      </div>
    );
  }

  const { ingredient, usedInRecipes } = data;

  return (
    <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Back link */}
      <div>
        <Link
          href="/ingredients"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6B665D] hover:text-[#69785A] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Pantry
        </Link>
      </div>

      {/* Ingredient Hero Banner */}
      <div className="bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-8 sm:p-12 space-y-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#69785A]/10 text-[#69785A] text-xs font-mono uppercase tracking-widest font-semibold border border-[#69785A]/20">
              <Sparkles className="w-3.5 h-3.5" />
              Pantry Ingredient
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl font-semibold text-[#28251F]">
              {ingredient.name}
            </h1>
            {ingredient.description && (
              <p className="text-base text-[#6B665D] font-sans max-w-xl">
                {ingredient.description}
              </p>
            )}
            <p className="text-xs text-[#6B665D] font-sans">
              Used in <strong className="text-[#28251F]">{usedInRecipes.length}</strong> public recipe(s) in the library.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <div className="px-4 py-2.5 rounded-2xl bg-[#F7F5ED] border border-[#DDD8CA] text-[#28251F]">
              Category: <span className="font-bold text-[#69785A]">{ingredient.category}</span>
            </div>
            {ingredient.defaultUnit && (
              <div className="px-4 py-2.5 rounded-2xl bg-[#F7F5ED] border border-[#DDD8CA] text-[#28251F]">
                Standard Unit: <span className="font-bold text-[#C96E4D]">{ingredient.defaultUnit}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Direct Recipe Usage */}
      <div className="space-y-6">
        <div className="border-b border-[#DDD8CA] pb-4 flex items-center justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#69785A] font-bold">
              Recipe Usage
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#28251F] mt-1">
              Recipes using {ingredient.name} ({usedInRecipes.length})
            </h2>
          </div>
        </div>

        {usedInRecipes.length === 0 ? (
          <div className="p-8 text-center bg-[#FFFDF8] border border-[#DDD8CA] rounded-2xl text-[#6B665D] font-serif italic">
            This ingredient is not currently used in any public recipes.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {usedInRecipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
