'use client';
import { ShoppingBag, CheckCircle2, ListFilter } from 'lucide-react';
import Link from 'next/link';

export default function TotalIngredientsList({ ingredients = [], servings = 4 }) {
  if (!ingredients || ingredients.length === 0) {
    return (
      <div className="p-8 text-center text-[#6C665D] font-serif italic bg-[#FAF8F3] border border-[#DED8CA] rounded-2xl">
        No aggregated ingredients calculated.
      </div>
    );
  }

  // Group ingredients by category
  const grouped = ingredients.reduce((acc, curr) => {
    const cat = curr.category || 'Essentials';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(curr);
    return acc;
  }, {});

  return (
    <div className="bg-[#FAF8F3] border border-[#DED8CA] rounded-2xl p-6 sm:p-8 shadow-xs space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#DED8CA] gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#667054] font-mono text-xs uppercase tracking-widest font-semibold mb-1">
            <CheckCircle2 className="w-4 h-4" />
            Fully Aggregated Pantry Breakdown
          </div>
          <h3 className="font-serif text-2xl font-semibold text-[#25231F]">
            Total Raw Ingredient Requirements
          </h3>
          <p className="text-xs text-[#6C665D] mt-1 font-sans">
            Calculated recursively across all nested sub-recipes for {servings} servings.
          </p>
        </div>

        <button
          onClick={() => alert(`Added ${ingredients.length} aggregated ingredients to your kitchen shopping list!`)}
          className="self-start sm:self-auto px-4 py-2.5 rounded-full bg-[#25231F] text-[#F7F4EC] hover:bg-[#B9664E] text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-2 shadow-xs"
        >
          <ShoppingBag className="w-4 h-4" />
          Add All to Kitchen List
        </button>
      </div>

      <div className="space-y-6">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category} className="space-y-3">
            <h4 className="font-serif text-lg font-medium text-[#667054] tracking-wide border-b border-[#EBE5D8] pb-1.5 flex items-center gap-2">
              <ListFilter className="w-4 h-4 text-[#667054]" />
              {category}
              <span className="text-xs font-mono text-[#6C665D] font-normal">
                ({items.length})
              </span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {items.map((ing) => (
                <div
                  key={ing.id}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#F7F4EC] border border-[#EBE5D8] hover:border-[#DED8CA] transition-colors"
                >
                  <div className="flex flex-col">
                    <Link
                      href={`/ingredients/${ing.id}`}
                      className="font-serif text-base font-semibold text-[#25231F] hover:text-[#B9664E] transition-colors"
                    >
                      {ing.name}
                    </Link>
                    {ing.sources && ing.sources.length > 0 && (
                      <span className="text-[11px] text-[#6C665D] mt-0.5 line-clamp-1 font-sans">
                        From: {ing.sources.join(', ')}
                      </span>
                    )}
                  </div>

                  <div className="font-mono text-sm font-bold text-[#B9664E] bg-[#B9664E]/10 px-3 py-1 rounded-full shrink-0 ml-4">
                    {ing.totalQuantity} {ing.unit}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
