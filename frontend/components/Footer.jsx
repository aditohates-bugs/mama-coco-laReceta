import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#FFFDF8] text-[#28251F] border-t border-[#DDD8CA] pt-16 pb-12 mt-20 relative z-10">
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-[#DDD8CA]/80">
          
          {/* Brand Info with minimal culinary toque mark */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#EFECE2] border border-[#DDD8CA] text-[#C96E4D] flex items-center justify-center shadow-xs">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V20H6Z" />
                  <line x1="6" y1="17" x2="18" y2="17" />
                  <line x1="10" y1="20" x2="10" y2="17" />
                  <line x1="14" y1="20" x2="14" y2="17" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl tracking-tight font-semibold text-[#28251F] leading-none">
                  La Receta
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#69785A] font-semibold mt-1">
                  DIGITAL CULINARY LIBRARY
                </span>
              </div>
            </div>
            <p className="text-sm text-[#6B665D] leading-relaxed max-w-md font-sans">
              An approachable digital cookbook and culinary composition platform. Discover recipes, see how sauces and doughs come together, and explore a connected world of ingredients.
            </p>
          </div>

          {/* Navigation links */}
          <div>
            <h4 className="font-serif text-[#28251F] text-lg mb-4 tracking-wide font-semibold">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#6B665D]">
              <li>
                <Link href="/recipes" className="hover:text-[#C96E4D] transition-colors">
                  Recipe Index
                </Link>
              </li>
              <li>
                <Link href="/ingredients" className="hover:text-[#C96E4D] transition-colors">
                  Pantry & Ingredients
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-[#C96E4D] transition-colors">
                  User Profile
                </Link>
              </li>
              <li>
                <Link href="/my-kitchen" className="hover:text-[#C96E4D] transition-colors">
                  My Kitchen
                </Link>
              </li>
            </ul>
          </div>

          {/* Cook & Compose */}
          <div>
            <h4 className="font-serif text-[#28251F] text-lg mb-4 tracking-wide font-semibold">
              Create
            </h4>
            <ul className="space-y-2.5 text-sm text-[#6B665D]">
              <li>
                <Link href="/create-recipe" className="hover:text-[#C96E4D] transition-colors font-semibold text-[#C96E4D]">
                  + Build a New Recipe
                </Link>
              </li>
              <li>Composition Decision Maps</li>
              <li>Aggregated Ingredient Lists</li>
              <li>Modular Recipe Nesting</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B665D] font-sans">
          <p>© {new Date().getFullYear()} La Receta — Recipe Composition & Management System.</p>
          <p className="font-medium text-[#69785A]">Crafted for curious home cooks.</p>
        </div>
      </div>
    </footer>
  );
}
