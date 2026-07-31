import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function TestimonialsSection({ testimonials }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!testimonials || testimonials.length === 0) return null;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const item = testimonials[currentIndex];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-50 text-brand-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>Student Success Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Loved by Learners Worldwide
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            See how EquiX helps students master complex calculus, linear algebra, and discrete mathematics.
          </p>
        </div>

        {/* Carousel Card */}
        <div className="max-w-4xl mx-auto glass-card rounded-3xl p-8 sm:p-12 shadow-xl border border-blue-100 relative">
          <Quote className="w-16 h-16 text-blue-100 absolute top-8 left-8 -z-0" />

          <div className="relative z-10 space-y-6">
            
            {/* Rating Stars */}
            <div className="flex items-center space-x-1">
              {[...Array(item.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
              ))}
            </div>

            <blockquote className="text-xl sm:text-2xl font-semibold text-slate-900 leading-snug">
              "{item.feedback}"
            </blockquote>

            <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-brand-500"
                />
                <div>
                  <h4 className="text-lg font-bold text-slate-900">{item.name}</h4>
                  <p className="text-xs font-medium text-slate-500">{item.role}</p>
                </div>
              </div>

              <div className="inline-flex items-center space-x-2 bg-blue-50 text-brand-700 px-3 py-1.5 rounded-full text-xs font-bold border border-blue-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Verified Course: {item.courseCompleted}</span>
              </div>
            </div>

          </div>

          {/* Nav Controls */}
          <div className="flex items-center justify-end space-x-3 mt-8 pt-4 border-t border-slate-100">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-brand-600 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-brand-600 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
