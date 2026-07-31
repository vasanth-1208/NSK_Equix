import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight, Play, Pause, Globe, History } from 'lucide-react';

export default function MathematicianQuotes({ quotes }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // 3-second autoplay interval with pause on hover
  useEffect(() => {
    if (!isPlaying || isHovered || !quotes || quotes.length === 0) return;
    
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % quotes.length);
    }, 3000); // 3 Seconds visible duration

    return () => clearInterval(timer);
  }, [isPlaying, isHovered, quotes]);

  if (!quotes || quotes.length === 0) return null;

  const currentQuote = quotes[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % quotes.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-blue-50/40 via-white to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-brand-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Quote className="w-4 h-4 text-brand-600" />
            <span>Voices of Genius</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Mathematician Quotes & Wisdom
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Be inspired by the visionary thoughts that shaped calculus, number theory, geometry, and computing.
          </p>
        </div>

        {/* Carousel Container - Hover pauses autoplay */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative max-w-5xl mx-auto group/carousel"
        >
          
          {/* Main Card Container */}
          <div className="glass-card rounded-3xl p-8 sm:p-12 shadow-2xl border border-blue-100 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden transition-all duration-500">
            
            {/* Background Watermark Quote Icon */}
            <Quote className="absolute -bottom-6 -right-6 w-64 h-64 text-blue-100/50 pointer-events-none -z-0" />

            {/* Hover pause indicator overlay */}
            {isHovered && (
              <div className="absolute top-4 right-4 z-20 bg-slate-900/80 text-white text-[10px] font-bold px-3 py-1 rounded-full backdrop-blur-md flex items-center space-x-1.5 animate-in fade-in duration-200">
                <Pause className="w-3 h-3 text-amber-400" />
                <span>Autoplay Paused (Hovered)</span>
              </div>
            )}

            {/* Left Column: Portrait */}
            <div className="lg:col-span-5 relative flex justify-center z-10">
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl overflow-hidden shadow-xl ring-4 ring-blue-100 group">
                <img
                  key={currentQuote.portrait}
                  src={currentQuote.portrait}
                  alt={currentQuote.author}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 animate-in fade-in zoom-in-95 duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <div className="flex items-center space-x-2 text-xs font-semibold text-blue-200">
                    <Globe className="w-3.5 h-3.5" />
                    <span>{currentQuote.country}</span>
                    <span>•</span>
                    <History className="w-3.5 h-3.5" />
                    <span>{currentQuote.era}</span>
                  </div>
                  <h4 className="text-xl font-bold">{currentQuote.author}</h4>
                </div>
              </div>
            </div>

            {/* Right Column: Quote & Short Contribution */}
            <div className="lg:col-span-7 space-y-6 z-10 text-left">
              <Quote className="w-12 h-12 text-brand-600 opacity-80" />
              
              <blockquote className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug tracking-tight italic min-h-[5rem] animate-in fade-in slide-in-from-right-4 duration-500">
                "{currentQuote.quote}"
              </blockquote>

              <div className="space-y-2 pt-4 border-t border-slate-100">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-600">Contribution & Bio</p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed min-h-[4rem]">
                  {currentQuote.bio}
                </p>
              </div>
            </div>

          </div>

          {/* Carousel Navigation Controls */}
          <div className="flex items-center justify-between mt-8 max-w-5xl mx-auto px-4">
            
            {/* Dots indicator */}
            <div className="flex items-center space-x-2">
              {quotes.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentIndex === idx ? 'w-8 bg-brand-600' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                  title={`Slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Play/Pause & Arrow Buttons */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-3 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-brand-600 hover:border-blue-300 shadow-sm transition-all"
                title={isPlaying ? "Pause Autoplay" : "Play Autoplay"}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>

              <button
                onClick={handlePrev}
                className="p-3 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-brand-600 hover:border-blue-300 shadow-sm transition-all hover:scale-105"
                title="Previous Quote"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={handleNext}
                className="p-3 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-brand-600 hover:border-blue-300 shadow-sm transition-all hover:scale-105"
                title="Next Quote"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
