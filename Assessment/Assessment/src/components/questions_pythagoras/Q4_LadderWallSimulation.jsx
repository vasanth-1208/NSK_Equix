import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const Q4_LadderWallSimulation = ({ onStateChange }) => {
  const [selectedOpt, setSelectedOpt] = useState('');

  const handleSelectOption = (opt) => {
    setSelectedOpt(opt);
    const isCorr = opt === '10 m';
    if (onStateChange) {
      onStateChange(opt, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <span>🏗️ Construction Site Crane Beam Challenge</span>
          </h4>
          <span className="text-xs font-mono font-bold text-amber-300 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/30">
            Steel Support Beam
          </span>
        </div>

        {/* Construction Crane Scene */}
        <div className="h-56 bg-slate-950 rounded-2xl border border-slate-800 p-4 relative flex items-center justify-center overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 280 180">
            {/* Tower Crane Frame */}
            <line x1="40" y1="20" x2="40" y2="160" stroke="#f59e0b" strokeWidth="6" />
            <line x1="40" y1="160" x2="200" y2="160" stroke="#3b82f6" strokeWidth="6" />
            {/* Diagonal Cable Beam */}
            <line x1="40" y1="40" x2="200" y2="160" stroke="#10b981" strokeWidth="5" strokeDasharray="6 4" />
          </svg>

          <span className="absolute left-[18%] top-[35%] text-xs font-mono font-extrabold text-amber-400 bg-slate-900 px-2 py-0.5 rounded border border-amber-500/30">
            a = 6 m
          </span>
          <span className="absolute bottom-[10%] left-[45%] text-xs font-mono font-extrabold text-blue-400 bg-slate-900 px-2 py-0.5 rounded border border-blue-500/30">
            b = 8 m
          </span>
          <span className="absolute top-[35%] right-[20%] text-xs font-mono font-extrabold text-emerald-400 bg-slate-900 px-2 py-0.5 rounded border border-emerald-500/30">
            Beam c = ?
          </span>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            Engineers lift a diagonal support steel beam with perpendicular legs a = 6 m and b = 8 m. Calculate beam length c = √(6² + 8²).
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['10 m', '12 m', '14 m', '11 m'].map((opt) => (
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
