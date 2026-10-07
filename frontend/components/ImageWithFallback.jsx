'use client';
import { useState } from 'react';
import Image from 'next/image';

export default function ImageWithFallback({ src, alt, className = "", title = "Recipe" }) {
  const [error, setError] = useState(!src);

  if (error || !src) {
    const initials = title
      .split(' ')
      .slice(0, 2)
      .map(w => w[0])
      .join('')
      .toUpperCase();

    return (
      <div className={`relative bg-[#EFEBE0] border border-[#DED8CA] flex flex-col items-center justify-center overflow-hidden p-6 text-center select-none ${className}`}>
        {/* Subtle botanical / culinary pattern background */}
        <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(#667054_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative z-10 flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full border border-[#B9664E]/30 bg-[#FAF8F3] flex items-center justify-center font-serif text-[#B9664E] text-xl font-medium shadow-xs">
            {initials || "R"}
          </div>
          <span className="font-serif text-sm italic tracking-wide text-[#6C665D]">
            {title}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFEBE0] ${className}`}>
      <img
        src={src}
        alt={alt || title}
        className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
        onError={() => setError(true)}
      />
    </div>
  );
}
