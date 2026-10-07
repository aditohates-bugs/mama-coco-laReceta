'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, Grid, List, Utensils, X, ArrowUpRight, Plus } from 'lucide-react';
import { recipesApi, ingredientsApi } from '@/lib/api';
import RecipeCard from '@/components/RecipeCard';
import Link from 'next/link';
import ImageWithFallback from '@/components/ImageWithFallback';

function RecipeLibraryContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [recipes, setRecipes] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedIngredient, setSelectedIngredient] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [filterDepth, setFilterDepth] = useState('all');

  useEffect(() => {
    Promise.all([
      recipesApi.getAll().catch(() => []),
      ingredientsApi.getAll().catch(() => []),
    ]).then(([recipesData, ingredientsData]) => {
      setRecipes(recipesData);
      setIngredients(ingredientsData);
      setLoading(false);
    });
  }, []);

  const categories = useMemo(() => {
    const set = new Set(['All']);
    recipes.forEach((r) => {
      if (r.category) set.add(r.category);
    });
    return Array.from(set);
  }, [recipes]);

  const topIngredients = useMemo(() => {
    return ingredients.slice(0, 12);
  }, [ingredients]);

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      // 1. Search query match
      const matchesSearch =
        !searchQuery ||
        recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (recipe.category && recipe.category.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (recipe.description && recipe.description.toLowerCase().includes(searchQuery.toLowerCase()));

      // 2. Category match
      const matchesCategory =
        selectedCategory === 'All' || recipe.category === selectedCategory;

      // 3. Ingredient match
      const matchesIngredient =
        !selectedIngredient ||
        recipe.components?.some(
          (c) =>
            c.type === 'ingredient' &&
            (c.ingredient?._id === selectedIngredient._id || c.ingredient === selectedIngredient._id)
        );

      // 4. Structural depth match
      const subRecipeCount = recipe.components?.filter((c) => c.type === 'recipe').length || 0;
      const matchesDepth =
        filterDepth === 'all' ||
        (filterDepth === 'composed' && subRecipeCount > 0) ||
        (filterDepth === 'base' && subRecipeCount === 0);

      return matchesSearch && matchesCategory && matchesIngredient && matchesDepth;
    });
  }, [recipes, searchQuery, selectedCategory, selectedIngredient, filterDepth]);

  if (loading) {
    return (
      <div className="max-w-[1340px] mx-auto px-4 py-20 text-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#C96E4D] mx-auto mb-4" />
        <p className="font-serif text-lg text-[#6B665D]">Loading digital recipe library...</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* 1. LIBRARY HERO & PROMINENT SEARCH */}
      <div className="bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-8 sm:p-12 space-y-6 shadow-xs relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#69785A_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 relative z-10">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#C96E4D] font-bold">
              Interactive Recipe Index
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#28251F]">
              Find something to cook.
            </h1>
            <p className="text-base text-[#6B665D] max-w-xl font-sans">
              Explore recipes, ingredients, and the sub-recipe compositions that bring them together.
            </p>
          </div>

          <Link
            href="/create-recipe"
            className="px-6 py-3 rounded-full bg-[#C96E4D] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#B85E3D] transition-all flex items-center gap-2 self-start sm:self-auto shrink-0 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Create Recipe</span>
          </Link>
        </div>

        {/* Large Prominent Search Bar */}
        <div className="relative max-w-2xl z-10">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B665D]" />
          <input
            type="text"
            placeholder="Search recipes or ingredients (e.g. Pizza, Sauce, Tomatoes)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-13 pr-10 py-4 bg-[#F7F5ED] border border-[#DDD8CA] rounded-full text-base text-[#28251F] placeholder-[#8E887E] focus:outline-none focus:border-[#C96E4D] shadow-inner transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B665D] hover:text-[#28251F] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 2. INGREDIENT-FIRST DISCOVERY BAR */}
      {topIngredients.length > 0 && (
        <div className="bg-[#EFECE2] border border-[#DDD8CA] rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 text-[#69785A] font-mono text-xs uppercase tracking-widest font-bold">
                <Utensils className="w-4 h-4" />
                Ingredient-First Discovery
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#28251F] mt-0.5">
                Cook with what you have
              </h2>
            </div>

            {selectedIngredient && (
              <button
                onClick={() => setSelectedIngredient(null)}
                className="self-start text-xs font-semibold text-[#C96E4D] hover:underline flex items-center gap-1 font-mono cursor-pointer"
              >
                Clear selected ingredient ({selectedIngredient.name}) ×
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
            {topIngredients.map((ing) => {
              const isSelected = selectedIngredient?._id === ing._id;
              return (
                <button
                  key={ing._id}
                  onClick={() => setSelectedIngredient(isSelected ? null : ing)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                    isSelected
                      ? 'bg-[#69785A] text-white ring-2 ring-[#69785A]/50'
                      : 'bg-[#FFFDF8] border border-[#DDD8CA] text-[#28251F] hover:border-[#69785A] hover:bg-[#EBF0E6]'
                  }`}
                >
                  <span>{ing.name}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${isSelected ? 'bg-white/20 text-white' : 'bg-[#EFECE2] text-[#6B665D]'}`}>
                    {ing.category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. CATEGORY & VIEW CONTROLS */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-[#DDD8CA] pb-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#C96E4D] text-white shadow-xs'
                    : 'bg-[#FFFDF8] border border-[#DDD8CA] text-[#6B665D] hover:border-[#28251F] hover:text-[#28251F]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <select
              value={filterDepth}
              onChange={(e) => setFilterDepth(e.target.value)}
              className="px-4 py-2.5 bg-[#FFFDF8] border border-[#DDD8CA] rounded-full text-xs font-semibold uppercase tracking-wider text-[#28251F] focus:outline-none cursor-pointer"
            >
              <option value="all">All Structures</option>
              <option value="composed">Contains Sub-Recipes</option>
              <option value="base">Direct Ingredients Only</option>
            </select>

            <div className="inline-flex p-1 bg-[#EFECE2] border border-[#DDD8CA] rounded-full">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-full transition-colors cursor-pointer ${
                  viewMode === 'grid' ? 'bg-[#28251F] text-white' : 'text-[#6B665D]'
                }`}
                aria-label="Grid view"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-full transition-colors cursor-pointer ${
                  viewMode === 'list' ? 'bg-[#28251F] text-white' : 'text-[#6B665D]'
                }`}
                aria-label="List view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="text-xs font-mono text-[#6B665D] flex items-center justify-between">
          <span>
            Showing {filteredRecipes.length} of {recipes.length} recipes
            {selectedIngredient && ` containing "${selectedIngredient.name}"`}
          </span>

          {(selectedCategory !== 'All' || selectedIngredient || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedIngredient(null);
                setSearchQuery('');
                setFilterDepth('all');
              }}
              className="text-[#C96E4D] hover:underline font-semibold cursor-pointer"
            >
              Reset all filters
            </button>
          )}
        </div>
      </div>

      {/* 4. RECIPE COLLECTION DISPLAY */}
      {filteredRecipes.length === 0 ? (
        <div className="py-20 text-center bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-8 space-y-4">
          <h3 className="font-serif text-2xl font-semibold text-[#28251F]">
            No recipes match your filter criteria.
          </h3>
          <p className="text-sm text-[#6B665D] max-w-md mx-auto">
            Try choosing a different ingredient, clearing search terms, or exploring all recipe categories.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedIngredient(null);
              setFilterDepth('all');
            }}
            className="px-6 py-2.5 rounded-full bg-[#28251F] text-white text-xs uppercase tracking-wider font-semibold hover:bg-[#C96E4D] transition-colors cursor-pointer"
          >
            Clear Search & Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRecipes.map((recipe) => {
            const subRecipeCount = recipe.components?.filter((c) => c.type === 'recipe').length || 0;
            const ingCount = recipe.components?.filter((c) => c.type === 'ingredient').length || 0;

            return (
              <Link
                key={recipe._id}
                href={`/recipes/${recipe._id}`}
                className="group flex flex-col sm:flex-row items-stretch justify-between p-4 bg-[#FFFDF8] border border-[#DDD8CA] rounded-2xl hover:border-[#C96E4D] transition-all gap-4 shadow-2xs"
              >
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-[#EFECE2]">
                    <ImageWithFallback
                      src={recipe.image}
                      title={recipe.name}
                      category={recipe.category}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-[#69785A]/15 text-[#69785A] font-semibold border border-[#69785A]/20">
                        {recipe.category || 'Main Course'}
                      </span>
                      {subRecipeCount > 0 && (
                        <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-[#C96E4D]/15 text-[#C96E4D] font-semibold border border-[#C96E4D]/20">
                          {subRecipeCount} Sub-Recipes
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#28251F] group-hover:text-[#C96E4D] transition-colors mt-1">
                      {recipe.name}
                    </h3>
                    {recipe.description && (
                      <p className="text-xs text-[#6B665D] line-clamp-1 mt-0.5">
                        {recipe.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 border-[#DDD8CA]/60 pt-3 sm:pt-0">
                  <div className="text-right text-xs font-mono text-[#6B665D]">
                    {recipe.servings && <div>{recipe.servings} servings</div>}
                    <div>{ingCount} ingredients</div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#6B665D] group-hover:text-[#C96E4D] group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      )}

    </div>
  );
}

export default function RecipeLibrary() {
  return (
    <Suspense fallback={<div className="p-12 text-center font-serif text-lg text-[#6B665D]">Loading recipe library...</div>}>
      <RecipeLibraryContent />
    </Suspense>
  );
}
