'use client';

import { useState } from 'react';
import { getRecipeImage } from '@/lib/recipeImages';

export default function ImageWithFallback({
  src,
  alt,
  className = "",
  title = "Recipe",
  category = "Main Course",
  priority = false
}) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Determine target image URL: provided src > category/title fallback
  const imageSrc = src || getRecipeImage(title, category);

  if (error || !imageSrc) {
    const initials = title
      .split(' ')
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();

    return (
      <div className={`relative bg-[#EFECE2] border border-[#DDD8CA] flex flex-col items-center justify-center overflow-hidden p-6 text-center select-none ${className}`}>
        <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#69785A_1px,transparent_1px)] [background-size:14px_14px]" />
        
        <div className="relative z-10 flex flex-col items-center gap-2.5">
          <div className="w-12 h-12 rounded-2xl border border-[#C96E4D]/30 bg-[#FFFDF8] flex items-center justify-center font-serif text-[#C96E4D] text-lg font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
            {initials || "R"}
          </div>
          <div className="flex flex-col items-center">
            <span className="font-serif text-sm font-semibold tracking-wide text-[#28251F]">
              {title}
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#69785A] mt-0.5">
              {category}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFECE2] ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-[#EFECE2] animate-pulse" />
      )}
      <img
        src={imageSrc}
        alt={alt || title}
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={`w-full h-full object-cover transition-opacity duration-500 ease-in-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
