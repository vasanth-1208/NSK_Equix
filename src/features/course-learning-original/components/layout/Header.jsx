import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Sparkles, Compass, Triangle, CircleDot } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

export const Header = ({ 
  activePage, 
  setActivePage, 
}) => {
  const router = useRouter();
  const pages = [
    {
      id: 'separation',
      title: 'Measuring Separation',
      icon: Compass,
      badge: 'Level 1'
    },
    {
      id: 'pythagoras',
      title: "Pythagoras' Theorem",
      icon: Triangle,
      badge: 'Level 6'
    },
    {
      id: 'circles',
      title: 'Circles & Geometry',
      icon: CircleDot,
      badge: 'Level 9'
    }
  ];

  const currentPage = pages.find((page) => page.id === activePage) ?? pages[0];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-20">
          
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                audioSynth.playClick();
                router.push('/courses/coordinate-geometry');
              }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition"
              title="Back to course"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back</span>
            </button>

            <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setActivePage('separation'); audioSynth.playClick(); }}>
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-600 to-brand-400 flex items-center justify-center text-white shadow-glow">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-brand-700 to-brand-500 bg-clip-text text-transparent">
                    EquiX
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium truncate">
                  {currentPage.title} · {currentPage.badge}
                </p>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 text-sm font-semibold text-slate-500">
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-slate-700">
              {currentPage.badge}
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-700">{currentPage.title}</span>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
