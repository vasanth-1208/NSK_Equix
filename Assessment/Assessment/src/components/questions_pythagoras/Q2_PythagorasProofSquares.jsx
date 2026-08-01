import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const Q2_PythagorasProofSquares = ({ onStateChange }) => {
  const [equation, setEquation] = useState(['', '', '']);
  const [selectedOpt, setSelectedOpt] = useState('');

  const handleSelectOption = (opt) => {
    setSelectedOpt(opt);
    const isCorr = opt === 'a² + b² = c²';
    if (onStateChange) {
      onStateChange(opt, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <span>📐 Build the Pythagorean Equation</span>
          </h4>
          <span className="text-xs font-mono font-bold text-amber-300 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/30">
            Formula Assembly
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center gap-3">
          <div className="px-5 py-3 rounded-2xl bg-amber-500/20 text-amber-300 font-mono font-extrabold text-xl border border-amber-500/40">
            a²
          </div>
          <span className="text-2xl font-bold text-white">+</span>
          <div className="px-5 py-3 rounded-2xl bg-blue-500/20 text-blue-300 font-mono font-extrabold text-xl border border-blue-500/40">
            b²
          </div>
          <span className="text-2xl font-bold text-white">=</span>
          <div className="px-5 py-3 rounded-2xl bg-emerald-500/20 text-emerald-300 font-mono font-extrabold text-xl border border-emerald-500/40">
            c²
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            Select the correct mathematical equation representing Pythagoras' Theorem:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['a² + b² = c²', 'a + b = c', 'a² × b² = c²', 'a² - b² = c²'].map((opt) => (
              <button
                key={opt}
                onClick={() => handleSelectOption(opt)}
                className={`p-3 rounded-xl border text-xs font-mono font-extrabold transition-all cursor-pointer ${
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
