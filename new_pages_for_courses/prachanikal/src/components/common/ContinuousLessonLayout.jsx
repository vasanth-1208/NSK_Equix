import React from 'react';
import { ArrowLeft, Compass, BookOpen } from 'lucide-react';

export const ContinuousLessonLayout = ({
  courseTitle = "EquiX",
  moduleTitle,
  trackBadge,
  backHref = "/courses/coordinate-geometry",
  bannerGradient = "from-brand-600 via-brand-500 to-indigo-600",
  sections = [],
  children
}) => {
  return (
    <div className="w-full min-h-screen bg-slate-50 pb-28">
      <div className="sticky top-0 z-30 border-b border-blue-100/80 bg-white/92 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-[1680px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-slate-500">
              <BookOpen className="h-4 w-4 text-brand-600" />
              <span>{courseTitle}</span>
            </div>
            <div className="mt-1 truncate text-sm font-semibold text-slate-900 sm:text-base">
              {moduleTitle}
            </div>
          </div>

          <a
            href={backHref}
            className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-blue-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to course
          </a>
        </div>
      </div>

      {/* Main Container */}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 pt-6 space-y-12">
        
        {/* Module Header Banner */}
        <div className={`relative rounded-3xl p-6 sm:p-8 bg-gradient-to-r ${bannerGradient} text-white shadow-xl overflow-hidden`}>
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-sky-100 mb-3">
              <Compass className="w-4 h-4" />
              <span>{trackBadge}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              {moduleTitle}
            </h1>
            <p className="text-xs sm:text-sm text-sky-100 mt-1 max-w-xl">
              Continuous Interactive Learning Experience • Scroll downward to discover concepts, playable simulations, and inline challenges naturally!
            </p>
          </div>
        </div>

        {/* Continuous Section Stream */}
        <div className="space-y-14">
          {children}
        </div>

      </div>
    </div>
  );
};

export default ContinuousLessonLayout;
