'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';
import ImageWithFallback from '@/components/ImageWithFallback';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push('/my-kitchen');
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden border border-[#DED8CA] bg-[#FAF8F3] shadow-xl">
        
        {/* Left: Editorial Image */}
        <div className="relative hidden md:block aspect-auto bg-[#25231F]">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=800&q=80"
            title="Culinary Archives"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#25231F] via-transparent to-transparent p-8 flex flex-col justify-end text-[#F7F4EC]">
            <span className="font-serif text-3xl font-semibold">Join the Archives</span>
            <p className="text-xs text-[#A39D93] mt-1 font-sans">
              Create your profile to compose, save, and export recursive recipes.
            </p>
          </div>
        </div>

        {/* Right: Form */}
        <div className="p-8 sm:p-12 flex flex-col justify-center space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#667054] font-semibold">
              New Profile
            </span>
            <h1 className="font-serif text-3xl font-semibold text-[#25231F]">
              Create Kitchen Account
            </h1>
            <p className="text-xs text-[#6C665D] font-sans">
              Join the culinary composition network.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase text-[#25231F] mb-1.5 font-semibold">
                Full Name / Chef Alias
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6C665D]" />
                <input
                  type="text"
                  required
                  placeholder="Chef Auguste Escoffier"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#F7F4EC] border border-[#DED8CA] rounded-xl text-sm text-[#25231F] focus:outline-none focus:border-[#667054]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#25231F] mb-1.5 font-semibold">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6C665D]" />
                <input
                  type="email"
                  required
                  placeholder="chef@mamacoco.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#F7F4EC] border border-[#DED8CA] rounded-xl text-sm text-[#25231F] focus:outline-none focus:border-[#667054]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#25231F] mb-1.5 font-semibold">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6C665D]" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#F7F4EC] border border-[#DED8CA] rounded-xl text-sm text-[#25231F] focus:outline-none focus:border-[#667054]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#667054] text-white hover:bg-[#25231F] text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs flex items-center justify-center gap-2"
            >
              Register Account
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center pt-4 border-t border-[#EBE5D8] text-xs text-[#6C665D]">
            Already have a kitchen profile?{' '}
            <Link href="/login" className="text-[#667054] font-semibold hover:underline">
              Sign in here
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
