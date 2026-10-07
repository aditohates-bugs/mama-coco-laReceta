'use client';

import { GitBranch, Utensils } from 'lucide-react';

export default function SegmentedSwitch({ activeTab, onChange }) {
  return (
    <div className="inline-flex items-center p-1.5 bg-[#EFECE2] border border-[#DDD8CA] rounded-full text-xs font-semibold uppercase tracking-wider">
      <button
        onClick={() => onChange('composition')}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${
          activeTab === 'composition'
            ? 'bg-[#C96E4D] text-white shadow-xs'
            : 'text-[#6B665D] hover:text-[#28251F]'
        }`}
      >
        <GitBranch className="w-4 h-4" />
        Composition Map
      </button>

      <button
        onClick={() => onChange('ingredients')}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${
          activeTab === 'ingredients'
            ? 'bg-[#69785A] text-white shadow-xs'
            : 'text-[#6B665D] hover:text-[#28251F]'
        }`}
      >
        <Utensils className="w-4 h-4" />
        All Ingredients
      </button>
    </div>
  );
}
