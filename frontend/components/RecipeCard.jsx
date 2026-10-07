import Link from 'next/link';
import { ArrowUpRight, Layers, Clock, Users } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';

export default function RecipeCard({ recipe, compact = false }) {
  if (!recipe) return null;

  return (
    <Link
      href={`/recipes/${recipe.id}`}
      className="group flex flex-col bg-[#FAF8F3] border border-[#DED8CA] rounded-2xl overflow-hidden hover:border-[#B9664E]/60 hover:shadow-md transition-all duration-300 transform"
    >
      {/* Image container */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-[#EFEBE0]">
        <ImageWithFallback
          src={recipe.image}
          title={recipe.name}
          alt={recipe.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />

        {/* Category Pill */}
        <div className="absolute top-3 left-3 bg-[#F7F4EC]/90 backdrop-blur-xs px-3 py-1 rounded-full border border-[#DED8CA] text-[11px] font-semibold tracking-wider text-[#25231F] uppercase shadow-xs">
          {recipe.category}
        </div>

        {/* Depth badge if nested recipe */}
        {recipe.depth > 1 && (
          <div className="absolute top-3 right-3 bg-[#667054] text-white px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider flex items-center gap-1 shadow-xs">
            <Layers className="w-3 h-3" />
            Depth {recipe.depth}
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif text-2xl font-semibold text-[#25231F] group-hover:text-[#B9664E] transition-colors leading-tight">
              {recipe.name}
            </h3>
            <ArrowUpRight className="w-5 h-5 text-[#6C665D] group-hover:text-[#B9664E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mt-1" />
          </div>

          <p className="text-xs text-[#6C665D] mt-2 line-clamp-2 leading-relaxed">
            {recipe.description || 'Artisanal recipe composition.'}
          </p>
        </div>

        {/* Metadata Footer */}
        <div className="pt-3 border-t border-[#EBE5D8] flex items-center justify-between text-xs text-[#6C665D] font-sans">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-[#667054]" />
              {recipe.servings} servings
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#667054]" />
              {recipe.prepTime + recipe.cookTime}m
            </span>
          </div>

          <div className="text-[11px] font-mono text-[#B9664E] bg-[#B9664E]/10 px-2 py-0.5 rounded">
            {recipe.subRecipeCount > 0
              ? `${recipe.subRecipeCount} sub-recipe${recipe.subRecipeCount > 1 ? 's' : ''}`
              : `${recipe.rawIngCount} ing`}
          </div>
        </div>
      </div>
    </Link>
  );
}
