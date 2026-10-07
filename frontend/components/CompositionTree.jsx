'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, ChevronDown, Layers, Sparkles, Scale, Info } from 'lucide-react';

function CompositionNode({ node, level = 0, isRoot = false }) {
  const [expanded, setExpanded] = useState(true);

  if (!node) return null;

  const isRecipe = node.type === 'recipe';
  const isCycle = node.type === 'recipe_cycle';
  const isIngredient = node.type === 'ingredient';
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className={`relative ${level > 0 ? 'ml-4 sm:ml-8 mt-2.5' : ''}`}>
      {/* Connector line for nested levels */}
      {level > 0 && (
        <div
          className="absolute -left-4 sm:-left-6 top-5 bottom-0 w-[2px] bg-[#DED8CA]"
          aria-hidden="true"
        />
      )}

      <div
        className={`group relative flex flex-col sm:flex-row sm:items-center justify-between p-3.5 sm:p-4 rounded-xl border transition-all duration-200 ${
          isRoot
            ? 'bg-[#25231F] text-[#F7F4EC] border-[#25231F] shadow-md'
            : isRecipe
            ? 'bg-[#FAF8F3] hover:bg-[#F0ECDF] border-[#DED8CA] text-[#25231F] shadow-2xs'
            : isCycle
            ? 'bg-[#FDF2F2] border-[#F87171] text-[#991B1B]'
            : 'bg-[#F7F4EC] border-[#EBE5D8] text-[#25231F]'
        }`}
      >
        {/* Left Side: Expand toggle icon + Title + Category */}
        <div className="flex items-center gap-3">
          {isRecipe && hasChildren ? (
            <button
              onClick={() => setExpanded(!expanded)}
              aria-label={expanded ? "Collapse recipe node" : "Expand recipe node"}
              className={`p-1 rounded-md transition-colors ${
                isRoot
                  ? 'hover:bg-[#38342E] text-[#B9664E]'
                  : 'hover:bg-[#E2DCCF] text-[#B9664E]'
              }`}
            >
              {expanded ? (
                <ChevronDown className="w-5 h-5" />
              ) : (
                <ChevronRight className="w-5 h-5" />
              )}
            </button>
          ) : isIngredient ? (
            <div className="w-7 h-7 rounded-full bg-[#667054]/15 text-[#667054] flex items-center justify-center text-xs shrink-0 font-mono font-bold">
              •
            </div>
          ) : (
            <div className="w-7 h-7" />
          )}

          <div className="flex flex-col">
            <div className="flex items-center gap-2 flex-wrap">
              {isRecipe && !isRoot ? (
                <Link
                  href={`/recipes/${node.id}`}
                  className="font-serif text-lg font-semibold hover:text-[#B9664E] hover:underline underline-offset-4 transition-colors"
                >
                  {node.name}
                </Link>
              ) : (
                <span
                  className={`font-serif text-lg font-semibold ${
                    isRoot ? 'text-white' : 'text-[#25231F]'
                  }`}
                >
                  {node.name}
                </span>
              )}

              {/* Node Badge */}
              <span
                className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full ${
                  isRoot
                    ? 'bg-[#B9664E] text-white'
                    : isRecipe
                    ? 'bg-[#667054]/15 text-[#667054] font-semibold'
                    : 'bg-[#DED8CA]/50 text-[#6C665D]'
                }`}
              >
                {isRecipe ? (isRoot ? 'Root Recipe' : 'Sub-Recipe') : 'Raw Ingredient'}
              </span>
            </div>

            {node.category && (
              <span
                className={`text-xs ${
                  isRoot ? 'text-[#A39D93]' : 'text-[#6C665D]'
                }`}
              >
                {node.category}
              </span>
            )}
          </div>
        </div>

        {/* Right Side: Quantity & Metrics */}
        <div className="mt-2 sm:mt-0 flex items-center gap-4 pl-10 sm:pl-0 font-mono text-sm">
          <div className="flex items-center gap-1.5 font-medium">
            <Scale
              className={`w-4 h-4 ${
                isRoot ? 'text-[#B9664E]' : 'text-[#667054]'
              }`}
            />
            <span className={isRoot ? 'text-[#F7F4EC]' : 'text-[#25231F]'}>
              {node.quantity} {node.unit || (isRecipe ? 'portion' : '')}
            </span>
          </div>
        </div>
      </div>

      {/* Render Nested Children if expanded */}
      {isRecipe && hasChildren && expanded && (
        <div className="space-y-2 border-l-2 border-[#DED8CA]/70 pl-2 sm:pl-4 mt-2">
          {node.children.map((child, idx) => (
            <CompositionNode
              key={`${child.id}-${idx}`}
              node={child}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function CompositionTree({ tree, title = "Composition Architecture" }) {
  if (!tree) return null;

  return (
    <div className="bg-[#FAF8F3] border border-[#DED8CA] rounded-2xl p-6 sm:p-8 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-[#DED8CA] gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#B9664E] font-mono text-xs uppercase tracking-widest font-semibold mb-1">
            <Layers className="w-4 h-4" />
            Recursive Tree Engine
          </div>
          <h3 className="font-serif text-2xl font-semibold text-[#25231F]">
            {title}
          </h3>
        </div>

        <div className="flex items-center gap-3 text-xs text-[#6C665D] font-mono bg-[#EFEBE0] px-3.5 py-2 rounded-lg border border-[#DED8CA]">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B9664E]" /> Sub-Recipe
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#667054]" /> Raw Ingredient
          </span>
        </div>
      </div>

      <CompositionNode node={tree} isRoot={true} />
    </div>
  );
}
