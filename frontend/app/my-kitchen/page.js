'use client';
import { useMemo } from 'react';
import Link from 'next/link';
import { Plus, BookOpen, Heart, Clock, Layers, Sparkles } from 'lucide-react';
import { getAllRecipes } from '@/lib/data';
import RecipeCard from '@/components/RecipeCard';

export default function MyKitchenPage() {
  const allRecipes = useMemo(() => getAllRecipes(), []);

  // Filter curated recipes for demo user profile
  const savedRecipes = useMemo(() => {
    return allRecipes.filter(r => ['recipe_margherita_pizza', 'recipe_lasagna', 'recipe_butter_chicken'].includes(r.id));
  }, [allRecipes]);

  const customCompositions = useMemo(() => {
    return allRecipes.filter(r => ['recipe_grand_feast', 'recipe_family_pasta_feast'].includes(r.id));
  }, [allRecipes]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Kitchen Profile Header */}
      <div className="bg-[#FAF8F3] border border-[#DED8CA] rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-xs">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B9664E]/10 border border-[#B9664E]/20 text-[#B9664E] text-xs font-mono uppercase tracking-widest font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Personal Culinary Workspace
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#25231F]">
            My Kitchen
          </h1>
          <p className="text-base text-[#6C665D] max-w-xl font-sans">
            Manage your saved recipes, craft custom composite dishes, and inspect your kitchen's aggregated ingredient requirements.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
          <Link
            href="/create-recipe"
            className="px-6 py-3.5 rounded-full bg-[#B9664E] text-white hover:bg-[#9E523C] text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create Recipe
          </Link>
          <Link
            href="/ingredients"
            className="px-6 py-3.5 rounded-full border border-[#DED8CA] bg-[#F7F4EC] text-[#25231F] hover:border-[#25231F] text-xs font-semibold uppercase tracking-wider transition-colors text-center"
          >
            Pantry Inventory
          </Link>
        </div>
      </div>

      {/* Stats Summary Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-sans">
        <div className="p-5 rounded-2xl bg-[#FAF8F3] border border-[#DED8CA]">
          <span className="text-xs font-mono uppercase text-[#6C665D]">Saved Recipes</span>
          <div className="font-serif text-3xl font-semibold text-[#25231F] mt-1">
            {savedRecipes.length}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#FAF8F3] border border-[#DED8CA]">
          <span className="text-xs font-mono uppercase text-[#6C665D]">Custom Compositions</span>
          <div className="font-serif text-3xl font-semibold text-[#667054] mt-1">
            {customCompositions.length}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#FAF8F3] border border-[#DED8CA]">
          <span className="text-xs font-mono uppercase text-[#6C665D]">Max Recipe Depth</span>
          <div className="font-serif text-3xl font-semibold text-[#B9664E] mt-1">
            Depth 4
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#FAF8F3] border border-[#DED8CA]">
          <span className="text-xs font-mono uppercase text-[#6C665D]">Kitchen Role</span>
          <div className="font-serif text-2xl font-semibold text-[#25231F] mt-1">
            Head Chef
          </div>
        </div>
      </div>

      {/* Section 1: My Custom Compositions */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-[#DED8CA] pb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#B9664E]" />
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#25231F]">
              My Custom Compositions
            </h2>
          </div>
          <Link href="/create-recipe" className="text-xs font-mono text-[#B9664E] hover:underline font-semibold">
            + Build New
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {customCompositions.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>

      {/* Section 2: Saved Recipes */}
      <div className="space-y-6 pt-4">
        <div className="flex items-center justify-between border-b border-[#DED8CA] pb-4">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#667054]" />
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#25231F]">
              Saved Recipes
            </h2>
          </div>
          <Link href="/recipes" className="text-xs font-mono text-[#667054] hover:underline font-semibold">
            Explore All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {savedRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>

    </div>
  );
}
