import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const Q3_FindMissingLeg = ({ onStateChange }) => {
  const [baseDistance, setBaseDistance] = useState(6);
  const [selectedOpt, setSelectedOpt] = useState('');

  const ladderLength = 10;
  const height = Math.round(Math.sqrt(ladderLength * ladderLength - baseDistance * baseDistance));

  const handleSelectOption = (opt) => {
    setSelectedOpt(opt);
    const isCorr = opt === '8 m';
    if (onStateChange) {
      onStateChange(opt, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <span>🪜 Animated Leaning Ladder Wall Physics</span>
          </h4>
          <span className="text-xs font-mono font-bold text-sky-300 bg-sky-500/10 px-3 py-1 rounded-xl border border-sky-500/30">
            Ladder c = 10 m
          </span>
        </div>

        {/* Dynamic SVG Leaning Ladder Scene */}
        <div className="h-56 bg-slate-950 rounded-2xl border border-slate-800 p-4 relative flex items-center justify-center overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 280 180">
            {/* Building Wall (Vertical) */}
            <rect x="30" y="10" width="20" height="150" fill="#334155" />
            <line x1="50" y1="20" x2="50" y2="160" stroke="#f59e0b" strokeWidth="4" />
            
            {/* Ground (Horizontal) */}
            <line x1="50" y1="160" x2="250" y2="160" stroke="#3b82f6" strokeWidth="4" />
            
            {/* Ladder (Diagonal) */}
            <line x1="50" y1={160 - height * 14} x2={50 + baseDistance * 14} y2="160" stroke="#10b981" strokeWidth="6" strokeLinecap="round" />
          </svg>

          <span className="absolute left-[22%] top-[40%] text-xs font-mono font-extrabold text-amber-400 bg-slate-900 px-2 py-0.5 rounded border border-amber-500/30">
            Height h = {height} m
          </span>
          <span className="absolute bottom-[8%] left-[45%] text-xs font-mono font-extrabold text-blue-400 bg-slate-900 px-2 py-0.5 rounded border border-blue-500/30">
            Base b = {baseDistance} m
          </span>
          <span className="absolute top-[35%] right-[25%] text-xs font-mono font-extrabold text-emerald-400 bg-slate-900 px-2 py-0.5 rounded border border-emerald-500/30">
            Ladder = 10 m
          </span>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            A 10 m ladder leans against a building wall. Its base is 6 m from the wall. How high up the wall does it reach?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['7 m', '8 m', '9 m', '12 m'].map((opt) => (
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
