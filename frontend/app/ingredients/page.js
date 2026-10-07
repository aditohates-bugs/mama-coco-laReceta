'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Utensils, ArrowUpRight, BookOpen } from 'lucide-react';
import { getAllIngredients } from '@/lib/data';

export default function IngredientsPage() {
  const allIngredients = useMemo(() => getAllIngredients(), []);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const set = new Set(allIngredients.map((ing) => ing.category));
    return ['All', ...Array.from(set).sort()];
  }, [allIngredients]);

  const filteredIngredients = useMemo(() => {
    return allIngredients.filter((ing) => {
      const matchesSearch = ing.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || ing.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [allIngredients, searchQuery, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="space-y-3 border-b border-[#DED8CA] pb-8">
        <span className="text-xs font-mono uppercase tracking-widest text-[#667054] font-semibold">
          Modern Pantry Catalogue
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#25231F]">
          Ingredients Library
        </h1>
        <p className="text-base text-[#6C665D] max-w-2xl font-sans">
          Explore foundational raw ingredients, default units, and their cross-recipe compositions across the culinary archive.
        </p>
      </div>

      {/* Controls: Search + Categories */}
      <div className="space-y-6">
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6C665D]" />
          <input
            type="text"
            placeholder="Search pantry ingredients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-[#FAF8F3] border border-[#DED8CA] rounded-full text-sm text-[#25231F] placeholder-[#827C72] focus:outline-none focus:border-[#667054] transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#667054] text-white shadow-xs'
                  : 'bg-[#FAF8F3] border border-[#DED8CA] text-[#6C665D] hover:border-[#25231F] hover:text-[#25231F]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <div className="text-xs font-mono text-[#6C665D] border-b border-[#EBE5D8] pb-4">
        Showing {filteredIngredients.length} of {allIngredients.length} ingredients
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredIngredients.map((ing) => (
          <Link
            key={ing.id}
            href={`/ingredients/${ing.id}`}
            className="group flex flex-col justify-between p-5 bg-[#FAF8F3] border border-[#DED8CA] rounded-2xl hover:border-[#667054] hover:shadow-xs transition-all"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded-full bg-[#667054]/10 text-[#667054] font-semibold">
                  {ing.category}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#6C665D] group-hover:text-[#667054] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>

              <h3 className="font-serif text-2xl font-semibold text-[#25231F] group-hover:text-[#667054] transition-colors mt-3">
                {ing.name}
              </h3>
            </div>

            <div className="pt-4 mt-4 border-t border-[#EBE5D8] flex items-center justify-between text-xs font-mono text-[#6C665D]">
              <span>Unit: {ing.unit}</span>
              <span className="flex items-center gap-1 text-[#25231F] font-bold">
                <BookOpen className="w-3.5 h-3.5 text-[#B9664E]" />
                {ing.recipeUsageCount} {ing.recipeUsageCount === 1 ? 'recipe' : 'recipes'}
              </span>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
}
