import Link from 'next/link';
import { ArrowRight, Layers, Sparkles, BookOpen, Utensils, ChefHat, CheckCircle2 } from 'lucide-react';
import { getFeaturedRecipes, getCategories, getCompositionTree } from '@/lib/data';
import RecipeCard from '@/components/RecipeCard';
import CompositionTree from '@/components/CompositionTree';
import ImageWithFallback from '@/components/ImageWithFallback';

export default function Home() {
  const featured = getFeaturedRecipes();
  const categories = getCategories();
  
  // Hero featured recipe
  const heroRecipe = featured.find(r => r.id === 'recipe_lasagna') || featured[0];
  
  // Interactive demo tree for the homepage signature feature
  const demoTree = getCompositionTree('recipe_lasagna');

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 sm:pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Text */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#667054]/10 border border-[#667054]/20 text-[#667054] text-xs font-mono tracking-widest uppercase font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Digital Culinary Library & Database
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#25231F] leading-[1.05]">
              Recipes, <br />
              <span className="italic font-normal text-[#B9664E]">composed.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#6C665D] max-w-xl leading-relaxed font-sans">
              Explore a culinary library where recipes are living compositions — engineered from pure raw ingredients, foundational bases, and sub-recipes nested within recipes.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/recipes"
                className="px-7 py-3.5 rounded-full bg-[#25231F] text-[#F7F4EC] hover:bg-[#B9664E] text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-sm group"
              >
                Explore Recipe Library
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/create-recipe"
                className="px-7 py-3.5 rounded-full border border-[#DED8CA] bg-[#FAF8F3] hover:border-[#25231F] text-[#25231F] text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2"
              >
                Create a Recipe
              </Link>
            </div>

            {/* Micro stats */}
            <div className="pt-8 border-t border-[#DED8CA] grid grid-cols-3 gap-6 font-sans">
              <div>
                <span className="font-serif text-3xl font-semibold text-[#25231F]">28+</span>
                <p className="text-xs text-[#6C665D] mt-0.5">Composed Recipes</p>
              </div>
              <div>
                <span className="font-serif text-3xl font-semibold text-[#667054]">70+</span>
                <p className="text-xs text-[#6C665D] mt-0.5">Pantry Ingredients</p>
              </div>
              <div>
                <span className="font-serif text-3xl font-semibold text-[#B9664E]">∞</span>
                <p className="text-xs text-[#6C665D] mt-0.5">Recursive Depth</p>
              </div>
            </div>
          </div>

          {/* Right Hero Image Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#DED8CA] bg-[#FAF8F3] shadow-xl p-3 sm:p-4 rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden">
                <ImageWithFallback
                  src={heroRecipe.image}
                  title={heroRecipe.name}
                  alt={heroRecipe.name}
                  className="w-full h-full object-cover"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#25231F]/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-mono tracking-wider uppercase text-white">
                    <Layers className="w-3.5 h-3.5 text-[#B9664E]" />
                    Featured Composition
                  </div>
                  <h2 className="font-serif text-3xl font-semibold leading-tight">
                    {heroRecipe.name}
                  </h2>
                  <p className="text-xs text-[#E2DCCF] line-clamp-1 font-sans">
                    {heroRecipe.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. FEATURED EDITORIAL SPREAD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DED8CA] pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#B9664E] font-semibold">
              Curated Selections
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#25231F] mt-1">
              Featured Culinary Compositions
            </h2>
          </div>
          <Link
            href="/recipes"
            className="text-xs font-semibold uppercase tracking-wider text-[#667054] hover:text-[#B9664E] transition-colors flex items-center gap-1 font-sans"
          >
            View Full Library ({featured.length}+)
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>

      {/* 3. SIGNATURE FEATURE — RECIPES ARE COMPOSITIONS */}
      <section className="bg-[#EFEBE0] border-y border-[#DED8CA] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B9664E]/10 border border-[#B9664E]/20 text-[#B9664E] text-xs font-mono uppercase tracking-widest font-semibold">
              <Layers className="w-3.5 h-3.5" />
              Core Architecture
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#25231F]">
              Recipes are compositions.
            </h2>
            <p className="text-base sm:text-lg text-[#6C665D] leading-relaxed font-sans">
              Unlike traditional flat ingredient lists, Mama Coco allows recipes to contain existing recipes to arbitrary depths. Bolognese Sauce contains Tomato Sauce, which contains fresh tomatoes, garlic, and olive oil.
            </p>
          </div>

          {/* Interactive Composition Diagram Demo */}
          <div className="max-w-4xl">
            <CompositionTree tree={demoTree} title="Interactive Lasagna Composition Architecture" />
          </div>

        </div>
      </section>

      {/* 4. EXPLORE BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="border-b border-[#DED8CA] pb-6">
          <span className="text-xs font-mono uppercase tracking-widest text-[#667054] font-semibold">
            Archive Taxonomy
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#25231F] mt-1">
            Explore by Culinary Category
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/recipes?category=${encodeURIComponent(cat)}`}
              className="p-5 rounded-2xl bg-[#FAF8F3] border border-[#DED8CA] hover:border-[#B9664E] hover:bg-[#F0ECDF] transition-all group flex flex-col justify-between h-32"
            >
              <span className="text-xs font-mono text-[#667054] font-semibold">Category</span>
              <div className="flex items-center justify-between">
                <span className="font-serif text-xl font-semibold text-[#25231F] group-hover:text-[#B9664E] transition-colors">
                  {cat}
                </span>
                <ArrowRight className="w-4 h-4 text-[#6C665D] group-hover:text-[#B9664E] group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. CULINARY PHILOSOPHY CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#25231F] text-[#F7F4EC] rounded-3xl p-10 sm:p-16 border border-[#38342E] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#B9664E]">
              Digital Cookbook & Pantry
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
              Ready to construct your culinary masterwork?
            </h2>
            <p className="text-sm sm:text-base text-[#A39D93] leading-relaxed font-sans">
              Start building recipes from pure raw ingredients or reuse existing sauces, pastes, and doughs from your personal kitchen.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full sm:w-auto">
            <Link
              href="/create-recipe"
              className="px-8 py-4 rounded-full bg-[#B9664E] text-white hover:bg-[#9E523C] text-xs font-semibold uppercase tracking-wider transition-colors text-center shadow-md"
            >
              Create New Recipe
            </Link>
            <Link
              href="/ingredients"
              className="px-8 py-4 rounded-full border border-[#544E45] text-[#F7F4EC] hover:bg-white/10 text-xs font-semibold uppercase tracking-wider transition-colors text-center"
            >
              Browse Pantry
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
