'use client';

import { useEffect, useState } from 'react';

export default function LivingBackground() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* 1. Wheat / Grain Sprig Top Left (with scroll parallax) */}
      <svg
        className="absolute -top-12 -left-12 w-96 h-96 text-[#69785A] opacity-[0.045] animate-float-1 transition-transform duration-700 ease-out"
        style={{ transform: `translate3d(0, ${scrollY * 0.04}px, 0)` }}
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M50 95 Q42 50 15 5" />
        <path d="M42 75 Q28 65 20 48" />
        <path d="M46 60 Q32 48 26 32" />
        <path d="M49 45 Q36 32 30 18" />
        <path d="M46 80 Q62 70 68 54" />
        <path d="M48 64 Q64 52 70 38" />
        <path d="M50 48 Q66 36 72 22" />
      </svg>

      {/* 2. Rosemary / Herb Branch Top Right */}
      <svg
        className="absolute top-24 -right-16 w-110 h-110 text-[#C96F50] opacity-[0.035] animate-float-2 transition-transform duration-700 ease-out"
        style={{ transform: `translate3d(0, ${scrollY * -0.05}px, 0)` }}
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M85 95 Q50 60 10 20" />
        <path d="M70 80 C60 70 50 80 40 85" />
        <path d="M55 65 C45 55 35 65 25 70" />
        <path d="M40 50 C30 40 20 50 10 55" />
        <path d="M75 75 C85 65 95 75 98 85" />
        <path d="M60 60 C70 50 80 60 85 70" />
        <path d="M45 45 C55 35 65 45 70 55" />
        <circle cx="10" cy="20" r="2.5" fill="currentColor" />
      </svg>

      {/* 3. Subtle Garlic Bulb / Tomato Contour Mid-Left */}
      <svg
        className="absolute top-[42%] -left-20 w-88 h-88 text-[#D7A94B] opacity-[0.04] animate-float-3 transition-transform duration-700 ease-out"
        style={{ transform: `translate3d(0, ${scrollY * 0.03}px, 0)` }}
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <circle cx="50" cy="55" r="34" />
        <path d="M50 21 L50 9" />
        <path d="M46 15 C48 9 52 9 54 15" />
        <path d="M50 21 C36 34 36 76 50 89" />
        <path d="M50 21 C64 34 64 76 50 89" />
        <path d="M22 45 C35 55 65 55 78 45" strokeDasharray="2 3" />
      </svg>

      {/* 4. Minimal Saucepan / Whisk Line-Art Mid-Right */}
      <svg
        className="absolute top-[58%] -right-14 w-80 h-80 text-[#68765A] opacity-[0.035] animate-float-1 transition-transform duration-700 ease-out"
        style={{ transform: `translate3d(0, ${scrollY * -0.04}px, 0)` }}
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        {/* Steam curve */}
        <path d="M40 25 C45 20 40 15 45 10" />
        <path d="M55 25 C60 20 55 15 60 10" />
        {/* Pot silhouette */}
        <path d="M20 40 L80 40 L72 75 C70 82 65 85 50 85 C35 85 30 82 28 75 Z" />
        <path d="M12 45 L20 45" strokeWidth="2" />
        <path d="M80 45 L88 45" strokeWidth="2" />
      </svg>

      {/* 5. Delicate Basil Leaf Lower Center-Left */}
      <svg
        className="absolute top-[82%] left-16 w-84 h-84 text-[#C96F50] opacity-[0.035] animate-float-2 transition-transform duration-700 ease-out"
        style={{ transform: `translate3d(0, ${scrollY * 0.02}px, 0)` }}
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M50 15 C25 32 15 68 50 88 C85 68 75 32 50 15 Z" />
        <path d="M50 15 L50 88" />
        <path d="M50 40 C36 48 26 52 20 62" />
        <path d="M50 55 C36 64 26 68 22 76" />
        <path d="M50 40 C64 48 74 52 80 62" />
        <path d="M50 55 C64 64 74 68 78 76" />
      </svg>

      {/* 6. Soft Organic Curved Line Lower Right */}
      <svg
        className="absolute bottom-8 right-20 w-96 h-96 text-[#68765A] opacity-[0.03] animate-float-3"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M5 95 Q40 40 95 15" />
        <circle cx="35" cy="62" r="5" strokeWidth="1" />
        <circle cx="65" cy="35" r="7" strokeWidth="1" />
      </svg>
    </div>
  );
}
