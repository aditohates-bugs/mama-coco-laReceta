'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  Utensils,
  ArrowRight,
  BookOpen,
  Sparkles,
  Filter,
  Leaf,
  Wheat,
  Milk,
  Flame,
  Apple,
  Droplet,
  Cookie
} from 'lucide-react';
import { ingredientsApi } from '@/lib/api';

const CATEGORY_IDENTITIES = {
  'Dairy & Eggs': {
    icon: Milk,
    bgTint: 'bg-[#FAF6E8]',
    border: 'border-[#E8DEB7]',
    accentText: 'text-[#9C7C28]',
    pillBg: 'bg-[#9C7C28]/10 text-[#9C7C28] border-[#9C7C28]/25',
    activeBg: 'bg-[#8F7224] text-white border-[#8F7224]'
  },
  'Grains & Staples': {
    icon: Wheat,
    bgTint: 'bg-[#F9F4EB]',
    border: 'border-[#E6D7C2]',
    accentText: 'text-[#8C6C3E]',
    pillBg: 'bg-[#8C6C3E]/10 text-[#8C6C3E] border-[#8C6C3E]/25',
    activeBg: 'bg-[#7C5F35] text-white border-[#7C5F35]'
  },
  'Fresh Produce': {
    icon: Apple,
    bgTint: 'bg-[#EFF3EB]',
    border: 'border-[#D3DFCC]',
    accentText: 'text-[#536746]',
    pillBg: 'bg-[#536746]/10 text-[#536746] border-[#536746]/25',
    activeBg: 'bg-[#4B5E3F] text-white border-[#4B5E3F]'
  },
  'Spices & Seasonings': {
    icon: Flame,
    bgTint: 'bg-[#FAF0EB]',
    border: 'border-[#ECD5C9]',
    accentText: 'text-[#B05B3D]',
    pillBg: 'bg-[#B05B3D]/10 text-[#B05B3D] border-[#B05B3D]/25',
    activeBg: 'bg-[#A35235] text-white border-[#A35235]'
  },
  'Oils & Condiments': {
    icon: Droplet,
    bgTint: 'bg-[#F6F5EB]',
    border: 'border-[#E2DFC4]',
    accentText: 'text-[#787332]',
    pillBg: 'bg-[#787332]/10 text-[#787332] border-[#787332]/25',
    activeBg: 'bg-[#6D682B] text-white border-[#6D682B]'
  },
  'Proteins & Meat': {
    icon: Utensils,
    bgTint: 'bg-[#F7F0F0]',
    border: 'border-[#EAD9D9]',
    accentText: 'text-[#8A5252]',
    pillBg: 'bg-[#8A5252]/10 text-[#8A5252] border-[#8A5252]/25',
    activeBg: 'bg-[#7D4848] text-white border-[#7D4848]'
  },
  'Pantry Extras': {
    icon: Sparkles,
    bgTint: 'bg-[#F7F5ED]',
    border: 'border-[#DDD8CA]',
    accentText: 'text-[#6B665D]',
    pillBg: 'bg-[#6B665D]/10 text-[#6B665D] border-[#6B665D]/25',
    activeBg: 'bg-[#28251F] text-white border-[#28251F]'
  }
};

export default function IngredientsPage() {
  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    ingredientsApi.getAll().then((data) => {
      setIngredients(data);
      setLoading(false);
    }).catch(() => {
      setLoading(false);
    });
  }, []);

  const categoryStats = useMemo(() => {
    const counts = {};
    ingredients.forEach((ing) => {
      counts[ing.category] = (counts[ing.category] || 0) + 1;
    });
    return Object.entries(counts).map(([name, count]) => {
      const identity = CATEGORY_IDENTITIES[name] || CATEGORY_IDENTITIES['Pantry Extras'];
      return {
        name,
        count,
        ...identity
      };
    });
  }, [ingredients]);

  const filteredIngredients = useMemo(() => {
    return ingredients.filter((ing) => {
      const matchesSearch = ing.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || ing.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [ingredients, searchQuery, selectedCategory]);

  if (loading) {
    return (
      <div className="max-w-[1340px] mx-auto px-4 py-20 text-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#69785A] mx-auto mb-4" />
        <p className="font-serif text-lg text-[#6B665D]">Loading ingredient database...</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      
      {/* 1. PANTRY HERO */}
      <div className="bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-8 sm:p-14 space-y-6 shadow-xs relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#69785A_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="max-w-2xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#69785A]/10 border border-[#69785A]/20 text-[#69785A] text-xs font-mono uppercase tracking-widest font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Digital Culinary Pantry
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#28251F] leading-tight">
            What's in the pantry?
          </h1>
          <p className="text-base sm:text-lg text-[#6B665D] font-sans">
            Explore the fresh ingredients, herbs, and staples that build the foundational sauces, doughs, and composite dishes across the library.
          </p>
        </div>

        {/* Large Prominent Pantry Search */}
        <div className="relative max-w-xl pt-2 z-10">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B665D]" />
          <input
            type="text"
            placeholder="Search ingredients (e.g. Flour, Basil, Tomatoes, Garlic)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-13 pr-6 py-4 bg-[#F7F5ED] border border-[#DDD8CA] rounded-full text-base text-[#28251F] placeholder-[#8E887E] focus:outline-none focus:border-[#69785A] transition-colors shadow-inner"
          />
        </div>
      </div>

      {/* 2. PANTRY SHELVES WITH CATEGORY VISUAL IDENTITIES */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#DDD8CA] pb-3">
          <h2 className="font-serif text-2xl font-semibold text-[#28251F] flex items-center gap-2">
            <span>Pantry Shelves</span>
            <span className="text-xs font-mono font-normal text-[#6B665D]">
              ({categoryStats.length} sections)
            </span>
          </h2>
          {selectedCategory !== 'All' && (
            <button
              onClick={() => setSelectedCategory('All')}
              className="text-xs font-mono text-[#C96E4D] hover:underline font-semibold cursor-pointer"
            >
              Show all ingredients
            </button>
          )}
        </div>

        {/* Restrained Category Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`group p-4 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between h-28 cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#28251F] text-white border-[#28251F] shadow-sm'
                : 'bg-[#FFFDF8] border-[#DDD8CA] text-[#28251F] hover:border-[#69785A] hover:bg-[#EFECE2]'
            }`}
          >
            <Filter className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${
              selectedCategory === 'All' ? 'text-[#D4A853]' : 'text-[#69785A]'
            }`} />
            <div>
              <div className="font-serif text-sm font-semibold leading-tight group-hover:translate-x-0.5 transition-transform">
                All Pantry
              </div>
              <div className="text-[11px] font-mono opacity-80 mt-0.5">
                {ingredients.length} items
              </div>
            </div>
          </button>

          {categoryStats.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.name;

            return (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`group p-4 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between h-28 cursor-pointer ${
                  isSelected
                    ? cat.activeBg
                    : `${cat.bgTint} ${cat.border} text-[#28251F] hover:shadow-xs hover:border-[#69785A]`
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <Icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                    isSelected ? 'text-white' : cat.accentText
                  }`} />
                  <span className={`text-[10px] font-mono font-semibold opacity-70 group-hover:opacity-100 ${
                    isSelected ? 'text-white' : cat.accentText
                  }`}>
                    {cat.count}
                  </span>
                </div>

                <div>
                  <div className="font-serif text-sm font-semibold leading-tight line-clamp-1 group-hover:translate-x-0.5 transition-transform">
                    {cat.name}
                  </div>
                  <div className="text-[10px] font-mono opacity-70 mt-0.5">
                    {cat.count} items
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. INGREDIENT CARDS */}
      <div className="space-y-6">
        <div className="text-xs font-mono text-[#6B665D] flex items-center justify-between border-b border-[#DDD8CA]/80 pb-4">
          <span>
            Showing {filteredIngredients.length} of {ingredients.length} ingredients
            {selectedCategory !== 'All' && ` in "${selectedCategory}"`}
          </span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-[#C96E4D] hover:underline cursor-pointer"
            >
              Clear search query
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredIngredients.map((ing) => {
            const identity = CATEGORY_IDENTITIES[ing.category] || CATEGORY_IDENTITIES['Pantry Extras'];
            const Icon = identity.icon;

            return (
              <Link
                key={ing._id}
                href={`/ingredients/${ing._id}`}
                className={`group flex flex-col justify-between p-6 rounded-3xl border transition-all duration-300 relative overflow-hidden bg-[#FFFDF8] border-[#DDD8CA] hover:border-[#69785A] hover:shadow-md hover:-translate-y-1 ${identity.bgTint}/30`}
              >
                <div className="absolute -bottom-3 -right-3 w-16 h-16 text-[#69785A] opacity-[0.05] group-hover:opacity-[0.10] group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 pointer-events-none">
                  <Icon className="w-full h-full" />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-mono uppercase px-3 py-1 rounded-full font-semibold flex items-center gap-1.5 border ${identity.pillBg}`}>
                      <Icon className="w-3 h-3" />
                      {ing.category}
                    </span>
                    {ing.defaultUnit && (
                      <span className="text-[11px] font-mono text-[#6B665D]">
                        Unit: {ing.defaultUnit}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#28251F] group-hover:text-[#C96E4D] transition-colors leading-snug">
                    {ing.name}
                  </h3>
                </div>

                <div className="pt-4 mt-6 border-t border-[#DDD8CA]/60 flex items-center justify-between text-xs font-mono">
                  <span className="text-[#69785A] font-sans font-semibold flex items-center gap-1">
                    View Usage
                  </span>

                  <span className="text-[#69785A] font-sans font-semibold flex items-center gap-1 group-hover:translate-x-1.5 transition-transform duration-300">
                    <ArrowRight className="w-4 h-4 text-[#C96E4D]" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

    </div>
  );
}
