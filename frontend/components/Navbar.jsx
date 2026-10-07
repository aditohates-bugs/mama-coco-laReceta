'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BookOpen, Utensils, Plus, Search, Heart, Sparkles, User, LogOut } from 'lucide-react';
import { getCurrentUser, clearAuthSession } from '@/lib/api';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(getCurrentUser());

    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const handleLogout = () => {
    clearAuthSession();
    setUser(null);
    router.push('/');
  };

  const navLinks = [
    { href: '/recipes', label: 'Recipes', icon: BookOpen },
    { href: '/ingredients', label: 'Ingredients', icon: Utensils },
    { href: '/my-kitchen', label: 'My Kitchen', icon: Heart },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ease-in-out border-b ${
        scrolled
          ? 'bg-[#F7F1E3]/95 backdrop-blur-md border-[#E5DCCB] shadow-[0_4px_16px_-4px_rgba(41,37,29,0.08)] py-2.5'
          : 'bg-[#F7F1E3]/90 backdrop-blur-sm border-[#E5DCCB]/80 py-3.5 shadow-[0_2px_8px_-4px_rgba(41,37,29,0.04)]'
      }`}
    >
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-300">
        
        {/* Brand Mark */}
        <Link href="/" className="group flex items-center gap-3 select-none">
          <div className="relative w-9 h-9 rounded-xl bg-[#FFFDF8] border border-[#E5DCCB] flex items-center justify-center text-[#C96E4D] shadow-[0_1px_3px_rgba(0,0,0,0.03)] group-hover:border-[#C96E4D] transition-all duration-300 group-hover:rotate-[-3deg] group-hover:scale-105">
            <svg
              className="w-5 h-5 transition-transform duration-300"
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
            <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-[#D4A853] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          <div className="flex flex-col">
            <span className="font-serif text-xl sm:text-2xl tracking-tight text-[#29251D] font-semibold leading-none group-hover:text-[#C96E4D] transition-colors">
              La Receta
            </span>
            <span className="text-[10px] tracking-widest uppercase text-[#6B665D] font-medium mt-1">
              DIGITAL CULINARY LIBRARY
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-[#EBE2D3]/60 p-1.5 rounded-full border border-[#E5DCCB]/90">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ease-out group flex items-center gap-1.5 ${
                  isActive
                    ? 'text-[#C96E4D] font-bold'
                    : 'text-[#29251D] hover:text-[#C96E4D]'
                }`}
              >
                <span
                  className={`absolute inset-0 rounded-full transition-all duration-300 ease-out pointer-events-none ${
                    isActive
                      ? 'bg-[#FFFDF8] border border-[#E5DCCB] scale-100 opacity-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)]'
                      : 'bg-[#FFFDF8]/70 border border-transparent scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 group-hover:border-[#E5DCCB]'
                  }`}
                  aria-hidden="true"
                />

                <span className="relative z-10 flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform duration-300">
                  <link.icon
                    className={`w-3.5 h-3.5 transition-transform duration-300 group-hover:scale-110 ${
                      isActive ? 'text-[#C96E4D]' : 'text-[#69785A] group-hover:text-[#C96E4D]'
                    }`}
                  />
                  {link.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            href="/recipes"
            aria-label="Search recipes"
            className="p-2.5 text-[#29251D] hover:text-[#C96E4D] bg-[#FFFDF8]/90 hover:bg-[#FFFDF8] rounded-full border border-[#E5DCCB] transition-all hover:scale-105 active:scale-95 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
          >
            <Search className="w-4 h-4" />
          </Link>

          <Link
            href="/create-recipe"
            className="text-xs font-semibold uppercase tracking-wider px-4 py-2.5 rounded-full bg-[#C96E4D] text-white hover:bg-[#B85E3D] transition-all shadow-[0_2px_8px_rgba(201,110,77,0.25)] flex items-center gap-1.5 hover:shadow-md hover:scale-102 active:scale-98"
          >
            <Plus className="w-4 h-4" />
            <span>Create Recipe</span>
          </Link>

          {user ? (
            <div className="flex items-center gap-2 pl-2 border-l border-[#E5DCCB]">
              <Link
                href="/profile"
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFFDF8] border border-[#E5DCCB] text-xs font-medium text-[#29251D] hover:border-[#C96E4D] transition-all shadow-2xs"
              >
                <div className="w-5 h-5 rounded-full bg-[#C96E4D]/15 text-[#C96E4D] flex items-center justify-center font-bold text-[10px]">
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="max-w-[100px] truncate">{user.name}</span>
              </Link>

              <button
                onClick={handleLogout}
                title="Log out"
                className="p-2 text-[#6B665D] hover:text-[#C96E4D] hover:bg-[#FFFDF8] rounded-full border border-transparent hover:border-[#E5DCCB] transition-all"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 pl-2 border-l border-[#E5DCCB]">
              <Link
                href="/login"
                className="text-xs font-semibold text-[#29251D] hover:text-[#C96E4D] px-3 py-2 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="text-xs font-semibold px-3.5 py-1.5 rounded-full border border-[#C96E4D] text-[#C96E4D] hover:bg-[#C96E4D] hover:text-white transition-all"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2.5 text-[#29251D] bg-[#FFFDF8] hover:bg-[#F5EFDF] rounded-xl border border-[#E5DCCB]"
          aria-label="Toggle Navigation"
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <span className={`h-0.5 bg-[#29251D] transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
            <span className={`h-0.5 bg-[#29251D] transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 bg-[#29251D] transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F7F1E3] border-b border-[#E5DCCB] px-4 py-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200 shadow-md">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 text-base font-medium py-2.5 px-3.5 rounded-2xl transition-all ${
                  pathname === link.href
                    ? 'bg-[#FFFDF8] border border-[#E5DCCB] text-[#C96E4D] font-bold'
                    : 'text-[#29251D] hover:bg-[#FFFDF8]/60'
                }`}
              >
                <link.icon className="w-5 h-5 text-[#69785A]" />
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E5DCCB] flex flex-col gap-3">
            <Link
              href="/create-recipe"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3 rounded-full bg-[#C96E4D] text-xs font-semibold uppercase tracking-wider text-white shadow-xs"
            >
              + Create Recipe
            </Link>

            {user ? (
              <div className="flex flex-col gap-2 pt-2 border-t border-[#E5DCCB]/60">
                <Link
                  href="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-sm font-medium text-[#29251D] px-2 py-1"
                >
                  <User className="w-4 h-4 text-[#C96E4D]" />
                  <span>Profile ({user.name})</span>
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 text-sm font-medium text-red-600 px-2 py-1 text-left"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="flex gap-2 pt-2 border-t border-[#E5DCCB]/60">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center py-2 rounded-xl border border-[#E5DCCB] text-xs font-medium text-[#29251D]"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center py-2 rounded-xl border border-[#C96E4D] text-xs font-medium text-[#C96E4D]"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
