import React from 'react';

export default function MathBackground({ children, className = "" }) {
  return (
    <div className={`relative w-full overflow-hidden bg-white ${className}`}>
      
      {/* Subtle Graph Paper & Coordinate Grid Art */}
      <div className="absolute inset-0 math-grid-pattern opacity-60 pointer-events-none z-0"></div>

      {/* Decorative Golden Ratio Spiral Overlay (Top Right) */}
      <div className="absolute -top-24 -right-24 w-[450px] h-[450px] opacity-10 pointer-events-none z-0 text-brand-600">
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-current" fill="none" strokeWidth="0.5">
          <rect x="0" y="0" width="100" height="100" />
          <rect x="0" y="0" width="61.8" height="100" />
          <rect x="61.8" y="38.2" width="38.2" height="61.8" />
          <rect x="61.8" y="38.2" width="23.6" height="38.2" />
          <path d="M 0 100 A 100 100 0 0 1 100 0" strokeDasharray="2,2" />
          <path d="M 0 100 A 61.8 61.8 0 0 1 61.8 38.2" />
        </svg>
      </div>

      {/* Trigonometric Sine & Cosine Wave curves overlay (Bottom Left) */}
      <div className="absolute -bottom-12 -left-12 w-96 h-48 opacity-10 pointer-events-none z-0 text-blue-700">
        <svg viewBox="0 0 400 150" className="w-full h-full stroke-current fill-none" strokeWidth="1.5">
          <path d="M 0,75 Q 100,0 200,75 T 400,75" />
          <path d="M 0,75 Q 100,150 200,75 T 400,75" strokeDasharray="3,3" />
        </svg>
      </div>

      {/* Content wrapper */}
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
}
