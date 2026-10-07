'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  ChevronDown,
  ArrowUpRight,
  Utensils,
  Layers,
  Sparkles,
  GitBranch,
  ListTree,
  Users
} from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';
import { getRecipeImage } from '@/lib/recipeImages';

// Category color dot accents for raw ingredient nodes
const CATEGORY_COLORS = {
  'Fresh Produce': 'bg-[#69785A] text-[#69785A]',
  'Fresh Herbs': 'bg-[#5F7350] text-[#5F7350]',
  'Dairy & Eggs': 'bg-[#D4A853] text-[#D4A853]',
  'Grains & Staples': 'bg-[#B08958] text-[#B08958]',
  'Spices & Seasonings': 'bg-[#C96E4D] text-[#C96E4D]',
  'Oils & Condiments': 'bg-[#8C8645] text-[#8C8645]',
  'Proteins & Meat': 'bg-[#A66868] text-[#A66868]',
  'Pantry Extras': 'bg-[#6B665D] text-[#6B665D]'
};

/**
 * Botanical Olive Tree Watermark SVG
 * Delicately sits behind the composition map at low opacity (0.05).
 */
function OliveTreeWatermark() {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none flex items-center justify-center opacity-[0.05]"
      aria-hidden="true"
    >
      <svg
        className="w-[120%] h-[120%] max-w-4xl text-[#69785A]"
        viewBox="0 0 800 600"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M400 580 C390 450 410 330 380 200 C365 140 330 80 260 40" strokeWidth="2.5" />
        <path d="M380 220 C420 180 480 140 560 90" strokeWidth="2" />
        <path d="M395 350 C460 300 530 280 620 250" strokeWidth="1.8" />
        <path d="M388 420 C320 370 250 340 160 320" strokeWidth="1.8" />
        <path d="M365 140 C310 120 250 130 180 150" strokeWidth="1.5" />

        <path d="M480 140 C520 110 560 120 620 100" />
        <path d="M530 280 C580 250 630 270 690 260" />
        <path d="M250 340 C210 310 170 330 120 310" />
        <path d="M310 120 C280 90 240 80 190 60" />

        <path d="M260 40 C250 30 230 35 220 50 C230 60 250 55 260 40 Z" fill="currentColor" fillOpacity="0.25" />
        <path d="M240 55 C225 45 205 50 195 65 C205 75 225 70 240 55 Z" fill="currentColor" fillOpacity="0.25" />
        <path d="M280 50 C290 35 310 35 320 50 C310 65 290 65 280 50 Z" fill="currentColor" fillOpacity="0.25" />
        
        <path d="M560 90 C575 80 595 85 605 100 C595 110 575 105 560 90 Z" fill="currentColor" fillOpacity="0.25" />
        <path d="M580 105 C600 95 620 100 630 115 C615 125 595 120 580 105 Z" fill="currentColor" fillOpacity="0.25" />
        <path d="M530 115 C520 100 500 105 490 120 C500 135 520 130 530 115 Z" fill="currentColor" fillOpacity="0.25" />

        <path d="M620 250 C635 240 655 245 665 260 C655 270 635 265 620 250 Z" fill="currentColor" fillOpacity="0.25" />
        <path d="M640 265 C660 255 680 260 690 275 C675 285 655 280 640 265 Z" fill="currentColor" fillOpacity="0.25" />
        <path d="M590 270 C580 255 560 260 550 275 C560 290 580 285 590 270 Z" fill="currentColor" fillOpacity="0.25" />

        <path d="M160 320 C145 310 125 315 115 330 C125 340 145 335 160 320 Z" fill="currentColor" fillOpacity="0.25" />
        <path d="M185 330 C175 315 155 320 145 335 C155 350 175 345 185 330 Z" fill="currentColor" fillOpacity="0.25" />
        <path d="M220 335 C230 320 250 325 260 340 C250 355 230 350 220 335 Z" fill="currentColor" fillOpacity="0.25" />

        <circle cx="230" cy="70" r="5" fill="currentColor" fillOpacity="0.3" />
        <circle cx="585" cy="130" r="5.5" fill="currentColor" fillOpacity="0.3" />
        <circle cx="650" cy="290" r="5" fill="currentColor" fillOpacity="0.3" />
        <circle cx="150" cy="355" r="5.5" fill="currentColor" fillOpacity="0.3" />
        <circle cx="340" cy="110" r="4.5" fill="currentColor" fillOpacity="0.3" />
      </svg>
    </div>
  );
}

/**
 * RAW INGREDIENT NODE (Leaf node)
 * Smaller, lighter, distinct from recipe cards.
 */
function RawIngredientNode({ node }) {
  const dotColorClass = CATEGORY_COLORS[node.category] || CATEGORY_COLORS['Pantry Extras'];
  const ingId = node._id || node.id;

  return (
    <div className="group relative bg-[#FFFDF8] hover:bg-[#F7F5ED] border border-[#DDD8CA] hover:border-[#69785A]/50 rounded-2xl p-3.5 transition-all duration-200 flex items-center justify-between gap-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-2.5 h-2.5 rounded-full shrink-0 ${dotColorClass.split(' ')[0]} ring-4 ring-[#DDD8CA]/30`}
          title={node.category}
        />

        <div className="flex flex-col min-w-0">
          <Link
            href={`/ingredients/${ingId}`}
            className="font-serif text-base font-semibold text-[#28251F] group-hover:text-[#C96E4D] transition-colors truncate"
          >
            {node.name}
          </Link>
          <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#6B665D]">
            <span>INGREDIENT</span>
            {node.category && <span>• {node.category}</span>}
          </div>
        </div>
      </div>

      {node.quantity > 0 && (
        <div className="shrink-0 font-mono text-xs font-semibold text-[#69785A] bg-[#69785A]/10 px-2.5 py-1 rounded-lg border border-[#69785A]/20">
          {node.quantity} {node.unit || ''}
        </div>
      )}
    </div>
  );
}

/**
 * NESTED RECIPE NODE (Portal into sub-recipe)
 * Contains mini recipe photo, title, RECIPE badge, expand toggle & Open recipe link.
 */
function NestedRecipeNode({ node, level = 1 }) {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = node.children && node.children.length > 0;
  const recipeId = node._id || node.id;
  const imageSrc = node.image || getRecipeImage(node.name, node.category);

  return (
    <div className="relative space-y-3">
      <div className="group relative bg-[#FFFDF8] border border-[#DDD8CA] hover:border-[#C96E4D] rounded-2xl p-4 transition-all duration-300 shadow-[0_2px_6px_rgba(0,0,0,0.03)] hover:shadow-md hover:-translate-y-0.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          
          {/* Mini Recipe Photo + Info */}
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-[#DDD8CA] shrink-0 bg-[#EFECE2] shadow-2xs group-hover:scale-105 transition-transform duration-300">
              <ImageWithFallback
                src={imageSrc}
                title={node.name}
                category={node.category}
                alt={node.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-serif text-lg font-semibold text-[#28251F] group-hover:text-[#C96E4D] transition-colors">
                  {node.name}
                </span>

                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full font-bold bg-[#C96E4D]/10 text-[#C96E4D] border border-[#C96E4D]/20">
                  RECIPE
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#6B665D] mt-0.5 font-sans">
                <span>{node.category || 'Sub-recipe'}</span>
                {node.quantity > 0 && (
                  <>
                    <span>•</span>
                    <span className="font-mono text-[#69785A] font-semibold">{node.quantity} {node.unit || 'portion'}</span>
                  </>
                )}
                {hasChildren && (
                  <>
                    <span>•</span>
                    <span>{node.children.length} components</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Actions: Open Recipe Link + Expand/Collapse Button */}
          <div className="flex items-center gap-2.5 self-end sm:self-auto shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#DDD8CA]/60 w-full sm:w-auto justify-between sm:justify-end">
            <Link
              href={`/recipes/${recipeId}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#69785A] hover:text-[#C96E4D] transition-colors py-1 px-2.5 rounded-lg hover:bg-[#EFECE2]"
              title={`View ${node.name} recipe`}
            >
              <span>Open recipe</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            {hasChildren && (
              <button
                onClick={() => setExpanded(!expanded)}
                aria-expanded={expanded}
                className="inline-flex items-center gap-1 text-xs font-semibold font-mono px-3 py-1.5 rounded-xl bg-[#EFECE2] hover:bg-[#C96E4D] hover:text-white text-[#28251F] transition-all duration-200 cursor-pointer shadow-2xs"
              >
                <span>{expanded ? 'Collapse' : 'Expand'}</span>
                {expanded ? (
                  <ChevronDown className="w-3.5 h-3.5" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5" />
                )}
              </button>
            )}
          </div>

        </div>
      </div>

      {/* Children Unfolding Container */}
      {hasChildren && expanded && (
        <div className="relative pl-4 sm:pl-7 space-y-3 animate-in fade-in slide-in-from-top-1 duration-300">
          <div
            className="absolute left-2 sm:left-3.5 top-0 bottom-4 w-px bg-[#DDD8CA] border-l border-dashed border-[#C96E4D]/40"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            {node.children.map((child, idx) => {
              const childKey = child._id || child.id || idx;
              return (
                <div key={childKey} className="relative">
                  <div
                    className="absolute -left-2 sm:-left-3.5 top-5 w-2 sm:w-3.5 h-px bg-[#DDD8CA]"
                    aria-hidden="true"
                  />

                  {child.type === 'recipe' ? (
                    <div className="col-span-full">
                      <NestedRecipeNode node={child} level={level + 1} />
                    </div>
                  ) : (
                    <RawIngredientNode node={child} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * ROOT RECIPE NODE
 * Prominent top starting point of composition.
 */
function RootRecipeNode({ tree }) {
  const directSubRecipes = (tree.children || []).filter((c) => c.type === 'recipe').length;
  const directIngredients = (tree.children || []).filter((c) => c.type === 'ingredient').length;
  const imageSrc = tree.image || getRecipeImage(tree.name, tree.category);

  return (
    <div className="relative z-10 bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-5 sm:p-7 shadow-[0_4px_16px_rgba(40,37,31,0.05)] space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        
        <div className="flex items-center gap-4 sm:gap-5 min-w-0">
          <div className="relative w-18 h-18 sm:w-22 sm:h-22 rounded-2xl overflow-hidden border border-[#DDD8CA] shrink-0 bg-[#EFECE2] shadow-xs">
            <ImageWithFallback
              src={imageSrc}
              title={tree.name}
              category={tree.category}
              alt={tree.name}
              priority
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#C96E4D] font-bold">
                MAIN RECIPE
              </span>
              {tree.category && (
                <>
                  <span className="text-xs text-[#6B665D]">•</span>
                  <span className="text-xs font-semibold text-[#69785A] uppercase tracking-wider">
                    {tree.category}
                  </span>
                </>
              )}
            </div>

            <h3 className="font-serif text-2xl sm:text-4xl font-semibold text-[#28251F] leading-tight truncate">
              {tree.name}
            </h3>

            {tree.description && (
              <p className="text-xs sm:text-sm text-[#6B665D] line-clamp-1 font-sans">
                {tree.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#DDD8CA]">
          {tree.servings && (
            <div className="flex items-center gap-1.5 text-xs font-mono text-[#6B665D] font-semibold">
              <Users className="w-3.5 h-3.5 text-[#69785A]" />
              <span>{tree.servings} Servings</span>
            </div>
          )}

          <div className="flex items-center gap-2 text-xs font-mono font-semibold px-3 py-1.5 rounded-xl bg-[#EFECE2] text-[#28251F] border border-[#DDD8CA]">
            <Layers className="w-3.5 h-3.5 text-[#C96E4D]" />
            <span>{directSubRecipes} Sub-Recipes</span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono font-semibold px-3 py-1.5 rounded-xl bg-[#EFECE2] text-[#28251F] border border-[#DDD8CA]">
            <Utensils className="w-3.5 h-3.5 text-[#69785A]" />
            <span>{directIngredients} Direct Ingredients</span>
          </div>
        </div>

      </div>
    </div>
  );
}

/**
 * COMPACT TREE FALLBACK (Mode B)
 * Used when node count > 15 or max depth > 3.
 */
function CompactTreeNode({ node, level = 0 }) {
  const [expanded, setExpanded] = useState(true);
  const isRecipe = node.type === 'recipe';
  const hasChildren = node.children && node.children.length > 0;
  const recipeId = node._id || node.id;
  const imageSrc = node.image || getRecipeImage(node.name, node.category);

  return (
    <div className={`relative ${level > 0 ? 'ml-4 sm:ml-7 mt-2' : ''}`}>
      {level > 0 && (
        <div
          className="absolute -left-4 sm:-left-7 top-4 bottom-0 w-px bg-[#DDD8CA] border-l border-dashed border-[#C96E4D]/40"
          aria-hidden="true"
        />
      )}

      <div className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
        level === 0
          ? 'bg-[#EFECE2] border-[#DDD8CA] text-[#28251F] font-semibold'
          : isRecipe
          ? 'bg-[#FFFDF8] hover:bg-[#F7F5ED] border-[#DDD8CA] text-[#28251F]'
          : 'bg-[#F7F5ED] border-[#E7E2D6] text-[#28251F]'
      }`}>
        <div className="flex items-center gap-2.5 min-w-0">
          {isRecipe && hasChildren ? (
            <button
              onClick={() => setExpanded(!expanded)}
              aria-label={expanded ? 'Collapse' : 'Expand'}
              className="p-1 rounded-lg bg-[#EFECE2] hover:bg-[#C96E4D] hover:text-white transition-colors cursor-pointer"
            >
              {expanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>
          ) : isRecipe ? (
            <div className="w-5 h-5 rounded-md bg-[#C96E4D]/15 text-[#C96E4D] flex items-center justify-center text-[10px]">
              <Layers className="w-3 h-3" />
            </div>
          ) : (
            <div className="w-2 h-2 rounded-full bg-[#69785A] shrink-0 ml-1.5 mr-0.5" />
          )}

          {isRecipe && (
            <div className="w-6 h-6 rounded-md overflow-hidden shrink-0 border border-[#DDD8CA]">
              <ImageWithFallback
                src={imageSrc}
                title={node.name}
                category={node.category}
                alt={node.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <span className="font-serif text-sm font-medium truncate">
            {node.name}
          </span>

          <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#DDD8CA]/40 text-[#6B665D]">
            {isRecipe ? (level === 0 ? 'Main Recipe' : 'Sub-Recipe') : 'Ingredient'}
          </span>

          {isRecipe && level > 0 && (
            <Link
              href={`/recipes/${recipeId}`}
              className="text-[10px] text-[#69785A] hover:text-[#C96E4D] font-semibold flex items-center gap-0.5"
            >
              <span>Open</span>
              <ArrowUpRight className="w-2.5 h-2.5" />
            </Link>
          )}
        </div>

        {node.quantity > 0 && (
          <div className="font-mono text-xs text-[#69785A] font-semibold shrink-0 ml-2">
            {node.quantity} {node.unit || ''}
          </div>
        )}
      </div>

      {hasChildren && expanded && (
        <div className="space-y-1.5 mt-1.5">
          {node.children.map((child, idx) => (
            <CompactTreeNode key={child._id || child.id || idx} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Calculate max tree depth and total node count
 */
function getTreeMetrics(node, currentDepth = 1) {
  if (!node) return { maxDepth: 0, totalNodes: 0 };
  let maxDepth = currentDepth;
  let totalNodes = 1;

  if (node.children && node.children.length > 0) {
    for (const child of node.children) {
      const childMetrics = getTreeMetrics(child, currentDepth + 1);
      if (childMetrics.maxDepth > maxDepth) maxDepth = childMetrics.maxDepth;
      totalNodes += childMetrics.totalNodes;
    }
  }

  return { maxDepth, totalNodes };
}

/**
 * Main Culinary Composition Map Component
 */
export default function CompositionMap({ tree, title = "How this dish comes together" }) {
  const { maxDepth, totalNodes } = useMemo(() => getTreeMetrics(tree), [tree]);

  // Thresholds: MAX_MAP_NODES = 15, MAX_MAP_DEPTH = 3
  const isDeepTree = maxDepth > 3 || totalNodes > 15;

  // Seamless auto mode selection based on composition complexity
  const [selectedViewMode, setSelectedViewMode] = useState('map');
  const viewMode = isDeepTree ? 'compact' : selectedViewMode;

  if (!tree) return null;

  const directSubRecipes = (tree.children || []).filter((c) => c.type === 'recipe');
  const directIngredients = (tree.children || []).filter((c) => c.type === 'ingredient');

  return (
    <div className="relative bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-6 sm:p-9 shadow-xs space-y-8 overflow-hidden">
      
      {/* Background Olive Tree Line-Art Illustration */}
      <OliveTreeWatermark />

      {/* Top Header */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#DDD8CA] gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C96E4D] font-bold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            Recipe Composition
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#28251F]">
            {title}
          </h2>
          <p className="text-xs text-[#6B665D] mt-1 font-sans">
            Explore the recipes and ingredients that make up this dish.
          </p>
        </div>

        {/* Seamless View Mode Switcher */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center bg-[#EFECE2] p-1 rounded-full border border-[#DDD8CA]">
            <button
              onClick={() => setSelectedViewMode('map')}
              disabled={isDeepTree}
              className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'map'
                    ? 'bg-[#FFFDF8] text-[#28251F] shadow-xs'
                    : 'text-[#6B665D] hover:text-[#28251F]'
                  } ${isDeepTree ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <GitBranch className="w-3.5 h-3.5 text-[#C96E4D]" />
              Composition Map
            </button>
            <button
              onClick={() => setSelectedViewMode('compact')}
              className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'compact'
                  ? 'bg-[#FFFDF8] text-[#28251F] shadow-xs'
                  : 'text-[#6B665D] hover:text-[#28251F]'
              }`}
            >
              <ListTree className="w-3.5 h-3.5 text-[#69785A]" />
              Compact Tree
            </button>
          </div>
        </div>
      </div>

      {/* MODE A: VISUAL COMPOSITION MAP */}
      {viewMode === 'map' ? (
        <div className="relative z-10 space-y-8 animate-in fade-in duration-300">
          
          <RootRecipeNode tree={tree} />

          {tree.children && tree.children.length > 0 && (
            <div className="relative pl-3 sm:pl-8 space-y-8">
              
              <div
                className="absolute left-3 sm:left-7 top-0 bottom-6 w-px bg-[#DDD8CA] border-l border-dashed border-[#C96E4D]/40"
                aria-hidden="true"
              />

              {directSubRecipes.length > 0 && (
                <div className="relative space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="w-4 sm:w-6 h-px bg-[#DDD8CA]" aria-hidden="true" />
                    <span className="text-xs font-mono uppercase tracking-widest text-[#C96E4D] font-bold bg-[#FFFDF8] px-2 py-0.5 rounded-md border border-[#DDD8CA]">
                      Component Sub-Recipes ({directSubRecipes.length})
                    </span>
                  </div>

                  <div className="space-y-4 pl-4 sm:pl-6">
                    {directSubRecipes.map((sub, idx) => (
                      <NestedRecipeNode key={sub._id || sub.id || idx} node={sub} level={1} />
                    ))}
                  </div>
                </div>
              )}

              {directIngredients.length > 0 && (
                <div className="relative space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="w-4 sm:w-6 h-px bg-[#DDD8CA]" aria-hidden="true" />
                    <span className="text-xs font-mono uppercase tracking-widest text-[#69785A] font-bold bg-[#FFFDF8] px-2 py-0.5 rounded-md border border-[#DDD8CA]">
                      Direct Ingredients ({directIngredients.length})
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pl-4 sm:pl-6">
                    {directIngredients.map((ing, idx) => (
                      <RawIngredientNode key={ing._id || ing.id || idx} node={ing} />
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

        </div>
      ) : (
        /* MODE B: COMPACT TREE FALLBACK */
        <div className="relative z-10 animate-in fade-in duration-300">
          <CompactTreeNode node={tree} level={0} />
        </div>
      )}

    </div>
  );
}
