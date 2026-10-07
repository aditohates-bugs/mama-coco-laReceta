'use client';
import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, Filter, Grid, List, Layers, ArrowUpRight } from 'lucide-react';
import { getAllRecipes, getCategories } from '@/lib/data';
import RecipeCard from '@/components/RecipeCard';
import Link from 'next/link';
import ImageWithFallback from '@/components/ImageWithFallback';

function RecipeLibraryContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const allRecipes = useMemo(() => getAllRecipes(), []);
  const categories = useMemo(() => ['All', ...getCategories()], []);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [filterDepth, setFilterDepth] = useState('all'); // 'all' | 'composed' | 'base'

  const filteredRecipes = useMemo(() => {
    return allRecipes.filter((recipe) => {
      // Search match
      const matchesSearch =
        recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (recipe.description && recipe.description.toLowerCase().includes(searchQuery.toLowerCase()));

      // Category match
      const matchesCategory =
        selectedCategory === 'All' || recipe.category === selectedCategory;

      // Depth match
      const matchesDepth =
        filterDepth === 'all' ||
        (filterDepth === 'composed' && recipe.subRecipeCount > 0) ||
        (filterDepth === 'base' && recipe.subRecipeCount === 0);

      return matchesSearch && matchesCategory && matchesDepth;
    });
  }, [allRecipes, searchQuery, selectedCategory, filterDepth]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="space-y-3 border-b border-[#DED8CA] pb-8">
        <span className="text-xs font-mono uppercase tracking-widest text-[#B9664E] font-semibold">
          Culinary Collection
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#25231F]">
          Recipe Library
        </h1>
        <p className="text-base text-[#6C665D] max-w-2xl font-sans">
          Browse, search, and inspect recipes engineered from raw pantry items and nested sub-recipe compositions.
        </p>
      </div>

      {/* Control Bar: Search + Category Filters + View Mode */}
      <div className="space-y-6">
        
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6C665D]" />
            <input
              type="text"
              placeholder="Search recipes by name, ingredient, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-[#FAF8F3] border border-[#DED8CA] rounded-full text-sm text-[#25231F] placeholder-[#827C72] focus:outline-none focus:border-[#B9664E] transition-colors"
            />
          </div>

          {/* Filter Pills + View Switcher */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2 md:pb-0">
            
            {/* Depth filter */}
            <select
              value={filterDepth}
              onChange={(e) => setFilterDepth(e.target.value)}
              className="px-4 py-3 bg-[#FAF8F3] border border-[#DED8CA] rounded-full text-xs font-semibold uppercase tracking-wider text-[#25231F] focus:outline-none focus:border-[#B9664E]"
            >
              <option value="all">All Structures</option>
              <option value="composed">Composed (Nested Recipes)</option>
              <option value="base">Base (Raw Ingredients)</option>
            </select>

            {/* Grid vs List toggle */}
            <div className="inline-flex p-1 bg-[#EFEBE0] border border-[#DED8CA] rounded-full">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-full transition-colors ${
                  viewMode === 'grid' ? 'bg-[#25231F] text-[#F7F4EC]' : 'text-[#6C665D]'
                }`}
                aria-label="Grid view"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-full transition-colors ${
                  viewMode === 'list' ? 'bg-[#25231F] text-[#F7F4EC]' : 'text-[#6C665D]'
                }`}
                aria-label="List view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#B9664E] text-white shadow-xs'
                  : 'bg-[#FAF8F3] border border-[#DED8CA] text-[#6C665D] hover:border-[#25231F] hover:text-[#25231F]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="text-xs font-mono text-[#6C665D] flex items-center justify-between border-b border-[#EBE5D8] pb-4">
        <span>Showing {filteredRecipes.length} of {allRecipes.length} recipes</span>
        {selectedCategory !== 'All' && (
          <button
            onClick={() => setSelectedCategory('All')}
            className="text-[#B9664E] hover:underline"
          >
            Clear category filter
          </button>
        )}
      </div>

      {/* Recipe Display */}
      {filteredRecipes.length === 0 ? (
        <div className="py-20 text-center bg-[#FAF8F3] border border-[#DED8CA] rounded-2xl p-8 space-y-4">
          <h3 className="font-serif text-2xl font-semibold text-[#25231F]">
            Nothing in the collection matches your search.
          </h3>
          <p className="text-sm text-[#6C665D] max-w-md mx-auto">
            Try adjusting your search query, clearing category filters, or exploring raw ingredients.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setFilterDepth('all');
            }}
            className="px-6 py-2.5 rounded-full bg-[#25231F] text-white text-xs uppercase tracking-wider font-semibold hover:bg-[#B9664E] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRecipes.map((recipe) => (
            <Link
              key={recipe.id}
              href={`/recipes/${recipe.id}`}
              className="group flex flex-col sm:flex-row items-stretch justify-between p-4 bg-[#FAF8F3] border border-[#DED8CA] rounded-2xl hover:border-[#B9664E] transition-all gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-[#EFEBE0]">
                  <ImageWithFallback src={recipe.image} title={recipe.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#667054]/15 text-[#667054] font-semibold">
                      {recipe.category}
                    </span>
                    {recipe.subRecipeCount > 0 && (
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#B9664E]/15 text-[#B9664E] font-semibold">
                        {recipe.subRecipeCount} Sub-Recipes
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#25231F] group-hover:text-[#B9664E] transition-colors mt-1">
                    {recipe.name}
                  </h3>
                  <p className="text-xs text-[#6C665D] line-clamp-1 mt-0.5">
                    {recipe.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 border-[#EBE5D8] pt-3 sm:pt-0">
                <div className="text-right text-xs font-mono text-[#6C665D]">
                  <div>{recipe.servings} servings</div>
                  <div>{recipe.prepTime + recipe.cookTime} mins total</div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#6C665D] group-hover:text-[#B9664E] group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function RecipeLibrary() {
  return (
    <Suspense fallback={<div className="p-12 text-center font-serif text-lg">Loading culinary collection...</div>}>
      <RecipeLibraryContent />
    </Suspense>
  );
}
