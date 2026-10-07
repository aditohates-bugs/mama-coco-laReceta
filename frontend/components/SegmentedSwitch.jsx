'use client';
import { Layers, CheckCircle2 } from 'lucide-react';

export default function SegmentedSwitch({ activeTab, onChange }) {
  return (
    <div className="inline-flex items-center p-1.5 bg-[#EFEBE0] border border-[#DED8CA] rounded-full shadow-inner text-xs font-semibold uppercase tracking-wider">
      <button
        onClick={() => onChange('composition')}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 ${
          activeTab === 'composition'
            ? 'bg-[#25231F] text-[#F7F4EC] shadow-xs'
            : 'text-[#6C665D] hover:text-[#25231F]'
        }`}
      >
        <Layers className="w-4 h-4 text-[#B9664E]" />
        Composition Architecture
      </button>

      <button
        onClick={() => onChange('ingredients')}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 ${
          activeTab === 'ingredients'
            ? 'bg-[#25231F] text-[#F7F4EC] shadow-xs'
            : 'text-[#6C665D] hover:text-[#25231F]'
        }`}
      >
        <CheckCircle2 className="w-4 h-4 text-[#667054]" />
        Aggregated Ingredients
      </button>
    </div>
  );
}
