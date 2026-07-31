import React from 'react';
import { Sparkles, ArrowRight, BookOpen } from 'lucide-react';

export default function CTASection({ onGetStarted, onBrowseCourses }) {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-tr from-brand-700 via-brand-600 to-sky-500 p-10 sm:p-16 text-white shadow-2xl text-center space-y-8">
          
          {/* Subtle math graph overlay */}
          <div className="absolute inset-0 math-grid-pattern opacity-20 pointer-events-none"></div>

          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white border border-white/30">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Join 125,000+ Mathematics Scholars</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight max-w-3xl mx-auto leading-tight">
            Ready to Master Mathematics? <br />
            Start Learning Today.
          </h2>

          <p className="text-base sm:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Unlock your full mathematical potential with AI tutors, 3D interactive visualizations, step-by-step proof verification, and verified course certificates.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={onGetStarted}
              className="w-full sm:w-auto bg-white hover:bg-blue-50 text-brand-700 font-bold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={onBrowseCourses}
              className="w-full sm:w-auto bg-brand-800/60 hover:bg-brand-800 text-white font-bold px-8 py-4 rounded-2xl border border-white/30 hover:border-white/60 transition-all flex items-center justify-center space-x-2"
            >
              <BookOpen className="w-5 h-5 text-blue-200" />
              <span>Browse Courses</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
