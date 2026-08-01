import React, { useState } from 'react';

export const Q9_ShadowHeightCalc = ({ onStateChange }) => {
  const [selectedOpt, setSelectedOpt] = useState('');

  const handleSelectOption = (opt) => {
    setSelectedOpt(opt);
    const isCorr = opt === '10 units';
    if (onStateChange) {
      onStateChange(opt, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <span>📈 Interactive Coordinate Grid Distance Explorer</span>
          </h4>
          <span className="text-xs font-mono font-bold text-sky-300 bg-sky-500/10 px-3 py-1 rounded-xl border border-sky-500/30">
            d = √((Δx)² + (Δy)²)
          </span>
        </div>

        {/* Coordinate Grid Scene */}
        <div className="h-56 bg-slate-950 rounded-2xl border border-slate-800 p-4 relative flex items-center justify-center overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 280 180">
            <defs>
              <pattern id="coord-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#coord-grid)" />

            <line x1="40" y1="140" x2="180" y2="140" stroke="#3b82f6" strokeWidth="4" />
            <line x1="180" y1="140" x2="180" y2="40" stroke="#f59e0b" strokeWidth="4" />
            <line x1="40" y1="140" x2="180" y2="40" stroke="#10b981" strokeWidth="4" />
            
            <circle cx="40" cy="140" r="5" fill="#3b82f6" />
            <circle cx="180" cy="40" r="5" fill="#10b981" />
          </svg>

          <span className="absolute left-[10%] bottom-[10%] text-xs font-mono font-extrabold text-blue-400 bg-slate-900 px-2 py-0.5 rounded border border-blue-500/30">
            (1, 1)
          </span>
          <span className="absolute right-[22%] top-[15%] text-xs font-mono font-extrabold text-emerald-400 bg-slate-900 px-2 py-0.5 rounded border border-emerald-500/30">
            (7, 9)
          </span>
          <span className="absolute top-[40%] left-[25%] text-xs font-mono font-extrabold text-emerald-300 bg-slate-900 px-2 py-0.5 rounded border border-emerald-500/30">
            Distance d = ?
          </span>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            Points (1, 1) and (7, 9) form legs Δx = 6 and Δy = 8. Calculate hypotenuse distance d = √(6² + 8²).
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['10 units', '12 units', '14 units', '9 units'].map((opt) => (
              <button
                key={opt}
                onClick={() => handleSelectOption(opt)}
                className={`p-3 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                  selectedOpt === opt
                    ? 'bg-emerald-500/30 text-white border-emerald-500 shadow-glow-green'
                    : 'bg-slate-950 text-slate-200 border-slate-800 hover:border-slate-700'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
