'use client';

import { Utensils, CheckCircle2, ListFilter } from 'lucide-react';
import Link from 'next/link';

export default function TotalIngredientsList({ ingredients = [], servings = null }) {
  if (!ingredients || ingredients.length === 0) {
    return (
      <div className="p-8 text-center text-[#6B665D] font-serif italic bg-[#FBF7E9] border border-[#D9CC9E] rounded-3xl">
        No ingredient list available for this recipe.
      </div>
    );
  }

  // Group ingredients by category
  const grouped = ingredients.reduce((acc, curr) => {
    const cat = curr.category || 'Pantry Extras';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(curr);
    return acc;
  }, {});

  return (
    <div className="bg-[#FBF7E9] border border-[#D9CC9E] rounded-3xl p-6 sm:p-8 shadow-xs space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#D9CC9E] gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#69785A] font-mono text-xs uppercase tracking-widest font-semibold mb-1">
            <CheckCircle2 className="w-4 h-4" />
            Complete Ingredient Breakdown
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#29251D]">
            All Raw Ingredients Needed
          </h3>
          <p className="text-xs text-[#6B665D] mt-1 font-sans">
            {servings
              ? `Combined totals recursively aggregated and scaled for ${servings} servings.`
              : 'Combined totals recursively aggregated from all component sub-recipes in this dish.'}
          </p>
        </div>

        <button
          onClick={() => alert(`Saved ${ingredients.length} ingredients to your cooking list!`)}
          className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#69785A] text-white hover:bg-[#29251D] text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-2 shadow-xs cursor-pointer"
        >
          <Utensils className="w-4 h-4" />
          Export Cooking List
        </button>
      </div>

      <div className="space-y-6">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category} className="space-y-3">
            <h4 className="font-serif text-lg font-medium text-[#69785A] tracking-wide border-b border-[#D9CC9E]/60 pb-1.5 flex items-center gap-2">
              <ListFilter className="w-4 h-4 text-[#69785A]" />
              {category}
              <span className="text-xs font-mono text-[#6B665D] font-normal">
                ({items.length})
              </span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {items.map((ing, idx) => {
                const ingId = ing.id || ing._id;
                const qty = ing.quantity !== undefined ? ing.quantity : ing.totalQuantity;

                return (
                  <div
                    key={`${ingId}-${idx}`}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F8F2DC] border border-[#D9CC9E]/80 hover:border-[#D9CC9E] transition-colors"
                  >
                    <div className="flex flex-col">
                      <Link
                        href={`/ingredients/${ingId}`}
                        className="font-serif text-base font-semibold text-[#29251D] hover:text-[#C96E4D] transition-colors"
                      >
                        {ing.name}
                      </Link>
                    </div>

                    {qty > 0 && (
                      <div className="font-mono text-sm font-bold text-[#C96E4D] bg-[#C96E4D]/10 px-3 py-1 rounded-full shrink-0 ml-4 border border-[#C96E4D]/20">
                        {qty} {ing.unit}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
