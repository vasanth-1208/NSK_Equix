import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const Q8_ParallelPerpendicularLines = ({ onStateChange }) => {
  const [selectedSlope, setSelectedSlope] = useState(null);

  const options = [
    { label: 'm₂ = -0.5', val: '-0.5', isCorrect: true },
    { label: 'm₂ = 2', val: '2', isCorrect: false },
    { label: 'm₂ = -2', val: '-2', isCorrect: false },
    { label: 'm₂ = 0.5', val: '0.5', isCorrect: false },
  ];

  const handleSelect = (opt) => {
    setSelectedSlope(opt.val);
    if (onStateChange) {
      onStateChange(opt.val, opt.isCorrect);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-bold text-white">Perpendicular Line Slope</h4>
          <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/20">
            Given L₁ Slope m₁ = 2
          </span>
        </div>

        <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-xs text-slate-300 space-y-1">
          <p className="font-semibold text-brand-300">Perpendicular Condition:</p>
          <p className="font-mono text-slate-400">m₁ × m₂ = -1  →  m₂ = -1 / m₁ = -1 / 2 = -0.5</p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          {options.map((opt) => {
            const isSelected = selectedSlope === opt.val;
            return (
              <motion.button
                key={opt.val}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelect(opt)}
                className={`py-3 px-4 rounded-xl border text-sm font-bold transition-all cursor-pointer ${
                  isSelected
                    ? opt.isCorrect
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500 shadow-glow-green'
                      : 'bg-rose-500/20 text-rose-300 border-rose-500 shadow-glow-red'
                    : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-700'
                }`}
              >
                {opt.label}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
