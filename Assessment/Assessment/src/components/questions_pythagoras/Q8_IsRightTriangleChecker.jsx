import React, { useState } from 'react';

export const Q8_IsRightTriangleChecker = ({ onStateChange }) => {
  const [selectedOpt, setSelectedOpt] = useState('');

  const handleSelectOption = (opt) => {
    setSelectedOpt(opt);
    const isCorr = opt === '13 m';
    if (onStateChange) {
      onStateChange(opt, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <span>🤖 Warehouse Robot Delivery Challenge</span>
          </h4>
          <span className="text-xs font-mono font-bold text-sky-300 bg-sky-500/10 px-3 py-1 rounded-xl border border-sky-500/30">
            Diagonal Path
          </span>
        </div>

        {/* Warehouse Grid Scene */}
        <div className="h-56 bg-slate-950 rounded-2xl border border-slate-800 p-4 relative flex items-center justify-center overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 280 180">
            <line x1="30" y1="140" x2="230" y2="140" stroke="#3b82f6" strokeWidth="4" />
            <line x1="230" y1="140" x2="230" y2="40" stroke="#f59e0b" strokeWidth="4" />
            <line x1="30" y1="140" x2="230" y2="40" stroke="#10b981" strokeWidth="4" strokeDasharray="6 4" />
          </svg>

          <span className="absolute left-[15%] bottom-[12%] text-xs font-mono font-extrabold text-blue-400 bg-slate-900 px-2 py-0.5 rounded border border-blue-500/30">
            East = 12 m
          </span>
          <span className="absolute right-[8%] top-[45%] text-xs font-mono font-extrabold text-amber-400 bg-slate-900 px-2 py-0.5 rounded border border-amber-500/30">
            North = 5 m
          </span>
          <span className="absolute top-[35%] left-[30%] text-xs font-mono font-extrabold text-emerald-400 bg-slate-900 px-2 py-0.5 rounded border border-emerald-500/30">
            Robot Route = ?
          </span>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            A warehouse robot moves 12 m East and 5 m North. Compute its diagonal delivery path c = √(12² + 5²).
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['13 m', '15 m', '17 m', '14 m'].map((opt) => (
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
