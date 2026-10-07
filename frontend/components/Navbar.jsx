'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Utensils, ChefHat, Plus, Search, User } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/recipes', label: 'Recipes', icon: BookOpen },
    { href: '/ingredients', label: 'Ingredients', icon: Utensils },
    { href: '/chefs', label: 'Chefs', icon: ChefHat },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F7F4EC]/90 backdrop-blur-md border-b border-[#DED8CA] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#25231F] text-[#F7F4EC] flex items-center justify-center font-serif text-lg font-semibold group-hover:bg-[#B9664E] transition-colors">
            MC
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl tracking-tight text-[#25231F] font-medium leading-none group-hover:text-[#B9664E] transition-colors">
              Mama Coco
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#6C665D] font-mono mt-0.5">
              LA RECETA
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors relative py-1 ${
                  isActive ? 'text-[#B9664E]' : 'text-[#25231F] hover:text-[#B9664E]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B9664E] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden sm:flex items-center gap-4">
          <Link
            href="/recipes"
            aria-label="Search recipes"
            className="p-2 text-[#25231F] hover:text-[#B9664E] hover:bg-[#EFEBE0] rounded-full transition-colors"
          >
            <Search className="w-5 h-5" />
          </Link>

          <Link
            href="/my-kitchen"
            className={`text-xs font-semibold uppercase tracking-wider px-3.5 py-2 rounded-full border transition-all flex items-center gap-1.5 ${
              pathname === '/my-kitchen'
                ? 'border-[#25231F] bg-[#25231F] text-[#F7F4EC]'
                : 'border-[#DED8CA] bg-transparent text-[#25231F] hover:border-[#25231F]'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            My Kitchen
          </Link>

          <Link
            href="/create-recipe"
            className="text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-full bg-[#B9664E] text-white hover:bg-[#9E523C] transition-all shadow-xs flex items-center gap-1.5 hover:shadow-md"
          >
            <Plus className="w-4 h-4" />
            Create Recipe
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#25231F] hover:bg-[#EFEBE0] rounded-lg"
          aria-label="Toggle Navigation"
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <span className={`h-0.5 bg-[#25231F] transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
            <span className={`h-0.5 bg-[#25231F] transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 bg-[#25231F] transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF8F3] border-b border-[#DED8CA] px-4 py-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 text-base font-medium text-[#25231F] py-2 px-3 rounded-lg hover:bg-[#EFEBE0]"
              >
                <link.icon className="w-5 h-5 text-[#667054]" />
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-4 border-t border-[#DED8CA] flex flex-col gap-3">
            <Link
              href="/my-kitchen"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-full border border-[#25231F] text-xs font-semibold uppercase tracking-wider text-[#25231F]"
            >
              My Kitchen
            </Link>
            <Link
              href="/create-recipe"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-full bg-[#B9664E] text-xs font-semibold uppercase tracking-wider text-white"
            >
              Create Recipe
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
