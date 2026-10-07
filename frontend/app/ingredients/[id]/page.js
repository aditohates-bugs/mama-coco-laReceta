'use client';
import { use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Utensils, BookOpen, Layers } from 'lucide-react';
import { getIngredientById } from '@/lib/data';
import RecipeCard from '@/components/RecipeCard';

export default function IngredientDetailPage({ params }) {
  const resolvedParams = use(params);
  const ingId = resolvedParams.id;
  const ing = getIngredientById(ingId);

  if (!ing) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Back link */}
      <div>
        <Link
          href="/ingredients"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6C665D] hover:text-[#667054] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Pantry Library
        </Link>
      </div>

      {/* Ingredient Hero Banner */}
      <div className="bg-[#FAF8F3] border border-[#DED8CA] rounded-3xl p-8 sm:p-12 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#667054] font-semibold">
              Pantry Item Metadata
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#25231F]">
              {ing.name}
            </h1>
          </div>

          <div className="flex items-center gap-3 font-mono text-sm">
            <div className="px-4 py-2 rounded-xl bg-[#EFEBE0] border border-[#DED8CA] text-[#25231F]">
              Category: <span className="font-bold text-[#667054]">{ing.category}</span>
            </div>
            <div className="px-4 py-2 rounded-xl bg-[#EFEBE0] border border-[#DED8CA] text-[#25231F]">
              Default Unit: <span className="font-bold text-[#B9664E]">{ing.unit}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Referenced Recipes Section */}
      <div className="space-y-8">
        <div className="border-b border-[#DED8CA] pb-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#B9664E] font-semibold">
            Cross-Recipe Usage
          </span>
          <h2 className="font-serif text-3xl font-semibold text-[#25231F] mt-1">
            Recipes Using {ing.name} ({ing.directRecipes.length})
          </h2>
        </div>

        {ing.directRecipes.length === 0 ? (
          <div className="p-10 text-center bg-[#FAF8F3] border border-[#DED8CA] rounded-2xl text-[#6C665D] font-serif italic">
            This ingredient is not currently used directly in any recipes.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ing.directRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
