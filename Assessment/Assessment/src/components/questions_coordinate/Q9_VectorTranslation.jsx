import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Move, CheckCircle2 } from 'lucide-react';

export const Q9_VectorTranslation = ({ onStateChange }) => {
  const [selectedCoord, setSelectedCoord] = useState(null);

  const options = [
    { label: "(6, 5)", val: "(6, 5)", isCorrect: true },
    { label: "(2, 5)", val: "(2, 5)", isCorrect: false },
    { label: "(6, 2)", val: "(6, 2)", isCorrect: false },
    { label: "(5, 6)", val: "(5, 6)", isCorrect: false },
  ];

  const handleSelect = (opt) => {
    setSelectedCoord(opt.val);
    if (onStateChange) {
      onStateChange(opt.val, opt.isCorrect);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <Move className="w-5 h-5 text-amber-400" />
            <span>Vector Translation v = (+4, +3)</span>
          </h4>
          <span className="text-xs font-mono text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20">
            Start Vertex: (2, 2)
          </span>
        </div>

        <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-xs text-slate-300 space-y-1">
          <p className="font-semibold text-amber-300">Vector Addition:</p>
          <p className="font-mono text-slate-400">(X_new, Y_new) = (2 + 4, 2 + 3) = (6, 5)</p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          {options.map((opt) => {
            const isSelected = selectedCoord === opt.val;
            return (
              <motion.button
                key={opt.val}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelect(opt)}
                className={`py-3 px-4 rounded-xl border text-sm font-bold transition-all cursor-pointer ${
                  isSelected
                    ? opt.isCorrect
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500 shadow-glow-yellow'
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
