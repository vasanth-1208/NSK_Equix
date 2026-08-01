import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, CheckCircle2 } from 'lucide-react';

export const Q4_SlopeRiseRunBuilder = ({ onStateChange }) => {
  const [selectedSlope, setSelectedSlope] = useState(null);

  const options = [
    { label: 'm = 2', val: '2', isCorrect: true },
    { label: 'm = 0.5', val: '0.5', isCorrect: false },
    { label: 'm = 4', val: '4', isCorrect: false },
    { label: 'm = -2', val: '-2', isCorrect: false },
  ];

  const handleSelect = (val, isCorr) => {
    setSelectedSlope(val);
    if (onStateChange) {
      onStateChange(val, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <span>Slope m = Rise / Run</span>
          </h4>
          <span className="text-xs font-mono text-slate-400">A(2,1) → B(6,9)</span>
        </div>

        {/* Visual Slope Diagram */}
        <div className="h-44 bg-slate-950 rounded-2xl border border-slate-800 p-4 relative flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {/* Horizontal Run */}
            <line x1="25%" y1="75%" x2="75%" y2="75%" stroke="#10b981" strokeWidth="2" strokeDasharray="4 4" />
            {/* Vertical Rise */}
            <line x1="75%" y1="75%" x2="75%" y2="25%" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 4" />
            {/* Slope Line */}
            <line x1="25%" y1="75%" x2="75%" y2="25%" stroke="#f59e0b" strokeWidth="3" />
          </svg>

          {/* Point A */}
          <div className="absolute left-[25%] top-[75%] -translate-x-1/2 -translate-y-1/2 font-mono text-xs font-bold text-white bg-slate-900 px-2 py-0.5 rounded border border-slate-700">
            A(2,1)
          </div>

          {/* Point B */}
          <div className="absolute left-[75%] top-[25%] -translate-x-1/2 -translate-y-1/2 font-mono text-xs font-bold text-white bg-slate-900 px-2 py-0.5 rounded border border-slate-700">
            B(6,9)
          </div>

          {/* Formula Badge overlay */}
          <div className="absolute top-4 left-4 bg-slate-900/90 border border-slate-700 px-3 py-1.5 rounded-xl text-xs space-y-0.5">
            <div className="text-blue-400 font-semibold">Rise (y₂ - y₁) = 9 - 1 = 8</div>
            <div className="text-emerald-400 font-semibold">Run (x₂ - x₁) = 6 - 2 = 4</div>
          </div>
        </div>

        {/* Slope Options */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {options.map((opt) => {
            const isSelected = selectedSlope === opt.val;
            return (
              <motion.button
                key={opt.val}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleSelect(opt.val, opt.isCorrect)}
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
