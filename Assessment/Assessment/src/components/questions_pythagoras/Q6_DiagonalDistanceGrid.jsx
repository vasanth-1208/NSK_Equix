import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const Q6_DiagonalDistanceGrid = ({ onStateChange }) => {
  const [selectedOpt, setSelectedOpt] = useState('');

  const handleSelectOption = (opt) => {
    setSelectedOpt(opt);
    const isCorr = opt === '25 cubes';
    if (onStateChange) {
      onStateChange(opt, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <span>🧊 3D Voxel Block Builder (3² + 4² = 5²)</span>
          </h4>
          <span className="text-xs font-mono font-bold text-sky-300 bg-sky-500/10 px-3 py-1 rounded-xl border border-sky-500/30">
            Cube Volume &amp; Area Stack
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-around text-center">
          <div className="space-y-1">
            <span className="text-2xl block">🧊 9 Cubes</span>
            <span className="text-xs font-bold text-amber-400">3 × 3 = 9</span>
          </div>

          <span className="text-xl font-bold text-white">+</span>

          <div className="space-y-1">
            <span className="text-2xl block">🧊 16 Cubes</span>
            <span className="text-xs font-bold text-blue-400">4 × 4 = 16</span>
          </div>

          <span className="text-xl font-bold text-white">=</span>

          <div className="space-y-1">
            <span className="text-2xl block">🧊 25 Cubes</span>
            <span className="text-xs font-bold text-emerald-400">5 × 5 = 25</span>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            Stacking 3D voxel blocks: 3×3 = 9 cubes and 4×4 = 16 cubes. How many 1×1 cubes construct hypotenuse 5×5?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['25 cubes', '20 cubes', '18 cubes', '30 cubes'].map((opt) => (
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
