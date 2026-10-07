'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus, Heart, Layers, Sparkles, User, BookOpen } from 'lucide-react';
import { recipesApi, getCurrentUser } from '@/lib/api';
import RecipeCard from '@/components/RecipeCard';

export default function MyKitchenPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [myRecipes, setMyRecipes] = useState([]);
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
      return;
    }
    setUser(currentUser);

    Promise.all([
      recipesApi.getAll({ owner: 'me' }).catch(() => []),
      recipesApi.getAll({ saved: 'true' }).catch(() => []),
    ]).then(([myRes, savedRes]) => {
      setMyRecipes(myRes);
      setSavedRecipes(savedRes);
      setLoading(false);
    });
  }, [router]);

  if (loading) {
    return (
      <div className="max-w-[1340px] mx-auto px-4 py-20 text-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#C96E4D] mx-auto mb-4" />
        <p className="font-serif text-lg text-[#6B665D]">Loading your personal kitchen space...</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Kitchen Profile Header */}
      <div className="bg-[#FFFDF8] border border-[#DDD8CA] rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-xs">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C96E4D]/10 border border-[#C96E4D]/20 text-[#C96E4D] text-xs font-mono uppercase tracking-widest font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            Personal Kitchen Space
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#28251F]">
            {user ? `${user.name}'s Kitchen` : 'My Kitchen'}
          </h1>
          <p className="text-base text-[#6B665D] max-w-xl font-sans">
            Manage your created recipes, saved favorites, and recipe composition hierarchies.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
          <Link
            href="/create-recipe"
            className="px-6 py-3.5 rounded-full bg-[#C96E4D] text-white hover:bg-[#B85E3D] text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Create Recipe
          </Link>
          <Link
            href="/ingredients"
            className="px-6 py-3.5 rounded-full border border-[#DDD8CA] bg-[#F7F5ED] text-[#28251F] hover:border-[#28251F] text-xs font-semibold uppercase tracking-wider transition-colors text-center cursor-pointer"
          >
            Ingredient Database
          </Link>
        </div>
      </div>

      {/* Stats Summary Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 font-sans">
        <div className="p-5 rounded-2xl bg-[#FFFDF8] border border-[#DDD8CA]">
          <span className="text-xs font-mono uppercase text-[#6B665D]">My Created Recipes</span>
          <div className="font-serif text-3xl font-semibold text-[#C96E4D] mt-1">
            {myRecipes.length}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#FFFDF8] border border-[#DDD8CA]">
          <span className="text-xs font-mono uppercase text-[#6B665D]">Saved Favorites</span>
          <div className="font-serif text-3xl font-semibold text-[#69785A] mt-1">
            {savedRecipes.length}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#FFFDF8] border border-[#DDD8CA]">
          <span className="text-xs font-mono uppercase text-[#6B665D]">Account Role</span>
          <div className="font-serif text-xl font-semibold text-[#28251F] mt-1">
            Recipe Creator
          </div>
        </div>
      </div>

      {/* Section 1: User's Created Recipes */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-[#DDD8CA] pb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#C96E4D]" />
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#28251F]">
              My Recipes ({myRecipes.length})
            </h2>
          </div>
          <Link href="/create-recipe" className="text-xs font-mono text-[#C96E4D] hover:underline font-semibold cursor-pointer">
            + Create New Recipe
          </Link>
        </div>

        {myRecipes.length === 0 ? (
          <div className="p-12 text-center bg-[#FFFDF8] border border-[#DDD8CA] rounded-2xl space-y-3">
            <p className="font-serif text-xl font-semibold text-[#28251F]">You haven't created any recipes yet.</p>
            <p className="text-xs text-[#6B665D]">Start building your first modular recipe composition now.</p>
            <Link
              href="/create-recipe"
              className="inline-block px-5 py-2.5 rounded-full bg-[#C96E4D] text-white text-xs font-semibold uppercase tracking-wider"
            >
              + Create Recipe
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {myRecipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>

      {/* Section 2: Saved Favorites */}
      <div className="space-y-6 pt-4">
        <div className="flex items-center justify-between border-b border-[#DDD8CA] pb-4">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#69785A]" />
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#28251F]">
              Saved Recipes ({savedRecipes.length})
            </h2>
          </div>
          <Link href="/recipes" className="text-xs font-mono text-[#69785A] hover:underline font-semibold cursor-pointer">
            Explore All Recipes
          </Link>
        </div>

        {savedRecipes.length === 0 ? (
          <div className="p-12 text-center bg-[#FFFDF8] border border-[#DDD8CA] rounded-2xl text-[#6B665D]">
            <p className="font-serif text-xl font-semibold text-[#28251F]">No saved recipes.</p>
            <p className="text-xs text-[#6B665D] mt-1">Click the heart button on any recipe to save it to your kitchen.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {savedRecipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
