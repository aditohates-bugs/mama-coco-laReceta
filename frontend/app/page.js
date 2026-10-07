'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Layers, Sparkles, Utensils } from 'lucide-react';
import { recipesApi, ingredientsApi } from '@/lib/api';
import RecipeCard from '@/components/RecipeCard';
import CompositionMap from '@/components/CompositionMap';
import ImageWithFallback from '@/components/ImageWithFallback';

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [demoTree, setDemoTree] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      recipesApi.getAll().catch(() => []),
      ingredientsApi.getAll().catch(() => []),
    ]).then(async ([recipesData, ingredientsData]) => {
      setRecipes(recipesData);
      setIngredients(ingredientsData);

      if (recipesData.length > 0) {
        // Find pizza margherita or first recipe for tree demo
        const demoRecipe = recipesData.find((r) => r.name.includes('Margherita') || r.name.includes('Pizza')) || recipesData[0];
        try {
          const treeData = await recipesApi.getTree(demoRecipe._id);
          setDemoTree(treeData);
        } catch (e) {
          console.error('Failed to load demo tree:', e);
        }
      }
      setLoading(false);
    });
  }, []);

  const heroRecipe = recipes[0] || null;

  if (loading) {
    return (
      <div className="max-w-[1340px] mx-auto px-4 py-20 text-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#C96E4D] mx-auto mb-4" />
        <p className="font-serif text-lg text-[#6B665D]">Loading La Receta Library...</p>
      </div>
    );
  }

  return (
    <div className="space-y-24 pb-20 max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* 1. HERO SECTION */}
      <section className="pt-8 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#69785A]/10 border border-[#69785A]/20 text-[#69785A] text-xs font-mono tracking-widest uppercase font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Approachable Recipe & Ingredient Library
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#28251F] leading-[1.05]">
              Recipes, <br />
              <span className="italic font-normal text-[#C96E4D]">composed.</span>
            </h1>

            <p className="text-lg text-[#6B665D] max-w-2xl leading-relaxed font-sans">
              Discover recipes, explore their ingredients, and see how one recipe can become part of another. La Receta makes culinary composition intuitive and joyful for every home cook.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/recipes"
                className="px-8 py-4 rounded-full bg-[#C96E4D] text-white hover:bg-[#B85E3D] text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_2px_8px_rgba(201,110,77,0.25)] group cursor-pointer"
              >
                Explore Recipes
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/create-recipe"
                className="px-8 py-4 rounded-full border border-[#D9CC9E] bg-[#FBF7E9] hover:border-[#29251D] text-[#29251D] text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-2xs cursor-pointer"
              >
                Create a Recipe
              </Link>
            </div>

            {/* Derived Stats */}
            <div className="pt-8 border-t border-[#D9CC9E] grid grid-cols-3 gap-6 font-sans">
              <div>
                <span className="font-serif text-3xl font-semibold text-[#29251D]">{recipes.length}</span>
                <p className="text-xs text-[#6B665D] mt-0.5">Library Recipes</p>
              </div>
              <div>
                <span className="font-serif text-3xl font-semibold text-[#69785A]">{ingredients.length}</span>
                <p className="text-xs text-[#6B665D] mt-0.5">Pantry Ingredients</p>
              </div>
              <div>
                <span className="font-serif text-3xl font-semibold text-[#C96E4D]">∞</span>
                <p className="text-xs text-[#6B665D] mt-0.5">Recursive Nesting</p>
              </div>
            </div>
          </div>

          {/* Right Hero Image Card */}
          {heroRecipe && (
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden border border-[#D9CC9E] bg-[#FBF7E9] shadow-xl p-3 sm:p-4 rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="relative aspect-4/3 rounded-2xl overflow-hidden">
                  <ImageWithFallback
                    src={heroRecipe.image}
                    title={heroRecipe.name}
                    category={heroRecipe.category}
                    alt={heroRecipe.name}
                    priority
                    className="w-full h-full object-cover"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-[#29251D]/80 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-mono tracking-wider uppercase text-white font-semibold">
                      <Layers className="w-3.5 h-3.5 text-[#C96E4D]" />
                      Featured Dish
                    </div>
                    <h2 className="font-serif text-3xl font-semibold leading-tight">
                      {heroRecipe.name}
                    </h2>
                    <p className="text-xs text-[#E8EEDF] line-clamp-1 font-sans">
                      {heroRecipe.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* 2. FEATURED RECIPES */}
      {recipes.length > 0 && (
        <section className="space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D9CC9E] pb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#C96E4D] font-bold">
                Curated Selections
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#29251D] mt-1">
                Featured Recipes
              </h2>
            </div>
            <Link
              href="/recipes"
              className="text-xs font-semibold uppercase tracking-wider text-[#69785A] hover:text-[#C96E4D] transition-colors flex items-center gap-1 font-sans cursor-pointer"
            >
              Browse All Recipes ({recipes.length})
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recipes.slice(0, 3).map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        </section>
      )}

      {/* 3. SIGNATURE FEATURE — CULINARY COMPOSITION MAP */}
      {demoTree && (
        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C96E4D]/10 border border-[#C96E4D]/20 text-[#C96E4D] text-xs font-mono uppercase tracking-widest font-bold">
              <Layers className="w-3.5 h-3.5" />
              Signature Feature
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#29251D]">
              Recipes are built from other recipes.
            </h2>
            <p className="text-base sm:text-lg text-[#6B665D] leading-relaxed font-sans">
              A recipe is rarely just a flat list of raw ingredients. Dishes like Pizza Margherita use Pizza Sauce and Pizza Dough, which themselves use tomatoes, garlic, flour, and herbs.
            </p>
          </div>

          <div className="w-full">
            <CompositionMap tree={demoTree} title={`${demoTree.name} — Composition Breakdown`} />
          </div>
        </section>
      )}

      {/* 4. EXPLORE PANTRY INGREDIENTS */}
      {ingredients.length > 0 && (
        <section className="space-y-10">
          <div className="flex items-center justify-between border-b border-[#D9CC9E] pb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#69785A] font-bold">
                Pantry Discovery
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#29251D] mt-1">
                Explore Fresh Ingredients
              </h2>
            </div>
            <Link
              href="/ingredients"
              className="text-xs font-semibold uppercase tracking-wider text-[#69785A] hover:text-[#C96E4D] transition-colors flex items-center gap-1 font-sans cursor-pointer"
            >
              Pantry Index →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {ingredients.slice(0, 10).map((ing) => (
              <Link
                key={ing._id}
                href={`/ingredients/${ing._id}`}
                className="p-5 rounded-2xl bg-[#FBF7E9] border border-[#D9CC9E] hover:border-[#69785A] hover:shadow-xs transition-all group flex flex-col justify-between h-32"
              >
                <span className="text-[11px] font-mono text-[#69785A] uppercase font-semibold">
                  {ing.category}
                </span>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl font-semibold text-[#29251D] group-hover:text-[#69785A] transition-colors truncate">
                    {ing.name}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#6B665D] group-hover:text-[#69785A] group-hover:translate-x-1 transition-transform shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 5. CALL TO ACTION */}
      <section className="bg-[#69785A] text-white rounded-3xl p-10 sm:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10 shadow-md">
        <div className="max-w-2xl space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#D4A853] font-bold">
            Start Cooking & Composing
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
            Ready to find your next recipe?
          </h2>
          <p className="text-base text-[#EBF0E6] leading-relaxed font-sans">
            Search our recipe index, explore raw ingredients, or create your own custom sub-recipes.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full sm:w-auto">
          <Link
            href="/recipes"
            className="px-8 py-4 rounded-full bg-[#C96E4D] text-white hover:bg-[#B85E3D] text-xs font-semibold uppercase tracking-wider transition-colors text-center shadow-xs cursor-pointer"
          >
            Find a Recipe
          </Link>
          <Link
            href="/create-recipe"
            className="px-8 py-4 rounded-full border border-white/40 text-white hover:bg-white/10 text-xs font-semibold uppercase tracking-wider transition-colors text-center cursor-pointer"
          >
            Create Recipe
          </Link>
        </div>
      </section>

    </div>
  );
}
