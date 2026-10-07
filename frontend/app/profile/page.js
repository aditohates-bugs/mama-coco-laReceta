'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Mail, BookOpen, Heart, LogOut, ArrowRight, ShieldCheck } from 'lucide-react';
import { getCurrentUser, clearAuthSession, recipesApi } from '@/lib/api';

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [myRecipesCount, setMyRecipesCount] = useState(0);
  const [savedCount, setSavedCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
      return;
    }
    setUser(currentUser);

    // Fetch user recipe statistics
    Promise.all([
      recipesApi.getAll({ owner: 'me' }).catch(() => []),
      recipesApi.getAll({ saved: 'true' }).catch(() => []),
    ]).then(([myRecipes, savedRecipes]) => {
      setMyRecipesCount(myRecipes.length);
      setSavedCount(savedRecipes.length);
      setLoading(false);
    });
  }, [router]);

  const handleLogout = () => {
    clearAuthSession();
    router.push('/login');
  };

  if (loading || !user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#C96E4D]"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-8 sm:p-12 shadow-sm space-y-8">
        
        {/* Header Avatar & Info */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-8 border-b border-[#DDD8CA]">
          <div className="w-24 h-24 rounded-full bg-[#C96E4D] text-white flex items-center justify-center font-serif text-4xl font-bold shadow-md">
            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>

          <div className="flex-1 text-center sm:text-left space-y-2">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <h1 className="font-serif text-3xl font-semibold text-[#28251F]">
                {user.name}
              </h1>
              <span className="px-3 py-1 rounded-full bg-[#69785A]/10 text-[#69785A] text-xs font-semibold uppercase tracking-wider flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Recipe Creator
              </span>
            </div>

            <p className="text-sm text-[#6B665D] flex items-center justify-center sm:justify-start gap-2">
              <Mail className="w-4 h-4 text-[#69785A]" />
              {user.email}
            </p>

            <p className="text-xs text-[#28251F]/80 italic pt-1">
              "{user.bio || 'Culinary enthusiast building modular recipe compositions.'}"
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-6 rounded-2xl bg-[#EFECE2]/60 border border-[#DDD8CA] flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-wider text-[#6B665D] font-semibold">
                Recipes Created
              </span>
              <p className="font-serif text-3xl font-bold text-[#28251F]">
                {myRecipesCount}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#C96E4D]/10 text-[#C96E4D]">
              <BookOpen className="w-6 h-6" />
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#EFECE2]/60 border border-[#DDD8CA] flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-wider text-[#6B665D] font-semibold">
                Saved Favorites
              </span>
              <p className="font-serif text-3xl font-bold text-[#28251F]">
                {savedCount}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#69785A]/10 text-[#69785A]">
              <Heart className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#DDD8CA]">
          <Link
            href="/my-kitchen"
            className="px-6 py-3 rounded-full bg-[#C96E4D] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#B85E3D] transition-all shadow-sm flex items-center gap-2"
          >
            <span>Go to My Kitchen</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            onClick={handleLogout}
            className="px-5 py-2.5 rounded-full border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

      </div>
    </div>
  );
}
