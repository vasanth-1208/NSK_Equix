import React from 'react';

export default function MarqueeSection() {
  const topics = [
    "Learn Algebra",
    "Master Geometry",
    "Explore Calculus",
    "Probability",
    "Statistics",
    "Artificial Intelligence",
    "Problem Solving",
    "Critical Thinking",
    "Discrete Mathematics",
    "Linear Vectors",
    "Complex Analysis",
    "Differential Manifolds"
  ];

  const symbols = ["π", "Σ", "∞", "∫", "√", "Δ", "∂", "≈", "∇", "⊕", "λ", "θ", "Ω", "μ", "σ"];

  return (
    <section className="py-12 bg-gradient-to-r from-brand-600 via-blue-600 to-indigo-600 text-white overflow-hidden shadow-xl">
      
      {/* Ticker 1: Topics Scrolling Left */}
      <div className="flex overflow-hidden whitespace-nowrap mb-6">
        <div className="flex animate-marquee-left space-x-8 items-center font-bold text-lg sm:text-xl">
          {[...topics, ...topics, ...topics].map((item, idx) => (
            <div key={idx} className="flex items-center space-x-8">
              <span className="bg-white/10 px-4 py-2 rounded-2xl backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors">
                {item}
              </span>
              <span className="text-blue-200 text-xl">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* Ticker 2: Math Symbols Scrolling Right */}
      <div className="flex overflow-hidden whitespace-nowrap">
        <div className="flex animate-marquee-right space-x-12 items-center font-mono font-black text-2xl sm:text-3xl text-blue-200 opacity-90">
          {[...symbols, ...symbols, ...symbols, ...symbols].map((sym, idx) => (
            <div key={idx} className="flex items-center space-x-12">
              <span className="hover:scale-125 hover:text-white transition-transform cursor-pointer">
                {sym}
              </span>
              <span className="text-white/30 text-sm">◊</span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
