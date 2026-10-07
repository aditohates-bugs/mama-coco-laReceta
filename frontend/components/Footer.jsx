import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#25231F] text-[#F7F4EC] border-t border-[#38342E] pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-[#38342E]">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#B9664E] text-white flex items-center justify-center font-serif text-base font-semibold">
                MC
              </div>
              <span className="font-serif text-2xl tracking-tight font-medium">
                Mama Coco
              </span>
            </div>
            <p className="text-sm text-[#A39D93] leading-relaxed max-w-md font-sans">
              A premium digital culinary archive & composition library. Explore recipes engineered from pure ingredients, foundational bases, and recursive culinary trees.
            </p>
          </div>

          {/* Navigation links */}
          <div>
            <h4 className="font-serif text-[#F7F4EC] text-lg mb-4 tracking-wide font-medium">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-[#A39D93]">
              <li>
                <Link href="/recipes" className="hover:text-[#B9664E] transition-colors">
                  Recipe Collection
                </Link>
              </li>
              <li>
                <Link href="/ingredients" className="hover:text-[#B9664E] transition-colors">
                  Pantry & Ingredients
                </Link>
              </li>
              <li>
                <Link href="/chefs" className="hover:text-[#B9664E] transition-colors">
                  Culinary Masters
                </Link>
              </li>
              <li>
                <Link href="/my-kitchen" className="hover:text-[#B9664E] transition-colors">
                  My Kitchen
                </Link>
              </li>
            </ul>
          </div>

          {/* System & Architecture */}
          <div>
            <h4 className="font-serif text-[#F7F4EC] text-lg mb-4 tracking-wide font-medium">
              Architecture
            </h4>
            <ul className="space-y-2 text-sm text-[#A39D93] font-mono text-xs">
              <li>Recursive Composition Engine</li>
              <li>Aggregated Pantry Mapping</li>
              <li>Data-Driven Culinary Trees</li>
              <li>Standalone Preview v1.0</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#827C72] font-sans">
          <p>© {new Date().getFullYear()} Mama Coco — La Receta. All rights reserved.</p>
          <p className="font-mono">Culinary Archive & Knowledge Engine</p>
        </div>
      </div>
    </footer>
  );
}
