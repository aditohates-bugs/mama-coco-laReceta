import { getChefProfiles } from '@/lib/data';
import { Quote, BookOpen, Sparkles } from 'lucide-react';
import ImageWithFallback from '@/components/ImageWithFallback';

export default function ChefsPage() {
  const chefs = getChefProfiles();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header */}
      <div className="space-y-3 border-b border-[#DED8CA] pb-8">
        <span className="text-xs font-mono uppercase tracking-widest text-[#B9664E] font-semibold">
          Culinary Masters & Curators
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#25231F]">
          The Architects behind the Compositions
        </h1>
        <p className="text-base text-[#6C665D] max-w-2xl font-sans">
          Meet the chefs and curators who design foundational sauces, heritage doughs, and complex recursive culinary trees.
        </p>
      </div>

      {/* Chefs List */}
      <div className="space-y-12">
        {chefs.map((chef, idx) => (
          <div
            key={chef.id}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-10 rounded-3xl bg-[#FAF8F3] border border-[#DED8CA] shadow-xs ${
              idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            {/* Chef Portrait */}
            <div className="lg:col-span-5 relative aspect-4/3 rounded-2xl overflow-hidden border border-[#DED8CA]">
              <ImageWithFallback src={chef.image} title={chef.name} className="w-full h-full object-cover" />
            </div>

            {/* Chef Info */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#667054]/10 border border-[#667054]/20 text-[#667054] text-xs font-mono uppercase tracking-wider font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                {chef.specialty}
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#25231F]">
                {chef.name}
              </h2>

              <p className="text-sm font-mono text-[#B9664E]">
                {chef.title}
              </p>

              <p className="text-sm text-[#6C665D] leading-relaxed font-sans">
                {chef.bio}
              </p>

              {/* Quote Block */}
              <blockquote className="p-4 rounded-xl bg-[#EFEBE0] border-l-4 border-[#B9664E] text-xs font-serif italic text-[#25231F] flex items-start gap-3">
                <Quote className="w-5 h-5 text-[#B9664E] shrink-0" />
                <span>"{chef.quote}"</span>
              </blockquote>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
