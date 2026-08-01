import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const Q5_PythagoreanTripleMatcher = ({ onStateChange }) => {
  const [selectedOpt, setSelectedOpt] = useState('');

  const handleSelectOption = (opt) => {
    setSelectedOpt(opt);
    const isCorr = opt === '25 units²';
    if (onStateChange) {
      onStateChange(opt, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <span>🟦 Playable Proof: Moving Square Area Puzzle</span>
          </h4>
          <span className="text-xs font-mono font-bold text-amber-300 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/30">
            Area(a²) + Area(b²) = Area(c²)
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center gap-6">
          <div className="text-center space-y-1">
            <div className="w-16 h-16 rounded-xl bg-amber-500/20 border-2 border-amber-400 grid place-items-center font-mono font-extrabold text-amber-300 text-lg">
              9
            </div>
            <span className="text-xs font-bold text-amber-400 block">Leg a² = 3²</span>
          </div>

          <span className="text-2xl font-bold text-white">+</span>

          <div className="text-center space-y-1">
            <div className="w-20 h-20 rounded-xl bg-blue-500/20 border-2 border-blue-400 grid place-items-center font-mono font-extrabold text-blue-300 text-lg">
              16
            </div>
            <span className="text-xs font-bold text-blue-400 block">Leg b² = 4²</span>
          </div>

          <span className="text-2xl font-bold text-white">=</span>

          <div className="text-center space-y-1">
            <div className="w-24 h-24 rounded-xl bg-emerald-500/20 border-2 border-emerald-400 grid place-items-center font-mono font-extrabold text-emerald-300 text-xl shadow-glow-green">
              25
            </div>
            <span className="text-xs font-bold text-emerald-400 block">Hypotenuse c² = 5²</span>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            Fit the square areas from leg a² (9 units²) and leg b² (16 units²) into hypotenuse square c². What is total area c²?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['25 units²', '20 units²', '30 units²', '16 units²'].map((opt) => (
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
