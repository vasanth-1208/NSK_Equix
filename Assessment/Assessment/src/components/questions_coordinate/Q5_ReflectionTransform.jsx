import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FlipHorizontal, CheckCircle2 } from 'lucide-react';

export const Q5_ReflectionTransform = ({ onStateChange }) => {
  const [selectedPoint, setSelectedPoint] = useState(null);

  const original = { x: 3, y: 5 };
  const target = { x: -3, y: 5 };

  const candidates = [
    { label: "A'(-3, 5)", x: -3, y: 5, isCorrect: true },
    { label: "A'(3, -5)", x: 3, y: -5, isCorrect: false },
    { label: "A'(-3, -5)", x: -3, y: -5, isCorrect: false },
    { label: "A'(5, 3)", x: 5, y: 3, isCorrect: false },
  ];

  const handleSelect = (cand) => {
    setSelectedPoint(cand.label);
    if (onStateChange) {
      onStateChange(cand.label, cand.isCorrect);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <FlipHorizontal className="w-5 h-5 text-accent-purple" />
            <span>Reflect Point A(3, 5) across Y-Axis</span>
          </h4>
          <span className="text-xs font-mono text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-lg border border-purple-500/20">
            Rule: (x, y) → (-x, y)
          </span>
        </div>

        {/* 2D Reflection Canvas */}
        <div className="h-44 bg-slate-950 rounded-2xl border border-slate-800 p-4 relative flex items-center justify-center overflow-hidden">
          {/* Y-Axis Line */}
          <div className="absolute top-2 bottom-2 left-1/2 w-0.5 bg-accent-purple/60 shadow-glow-purple" />
          <span className="absolute top-2 left-[52%] text-[10px] font-mono text-accent-purple">Y-Axis Mirror</span>

          {/* Original Point A(3,5) */}
          <div className="absolute left-[70%] top-[30%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-6 h-6 rounded-full bg-brand-500 border-2 border-white flex items-center justify-center text-xs font-bold text-white shadow-glow-blue">A</div>
            <span className="text-[10px] font-mono text-slate-300 mt-1">A(3, 5)</span>
          </div>

          {/* Reflected Point target indicator */}
          <div className="absolute left-[30%] top-[30%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-6 h-6 rounded-full border-2 border-dashed border-purple-400 animate-pulse flex items-center justify-center text-xs font-bold text-purple-300">A'</div>
            <span className="text-[10px] font-mono text-purple-400 mt-1">Target Position</span>
          </div>
        </div>

        {/* Answer Cards */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          {candidates.map((cand) => {
            const isSelected = selectedPoint === cand.label;
            return (
              <motion.button
                key={cand.label}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelect(cand)}
                className={`py-3 px-4 rounded-xl border text-sm font-bold transition-all cursor-pointer ${
                  isSelected
                    ? cand.isCorrect
                      ? 'bg-purple-500/20 text-purple-300 border-purple-500 shadow-glow-purple'
                      : 'bg-rose-500/20 text-rose-300 border-rose-500 shadow-glow-red'
                    : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-700'
                }`}
              >
                {cand.label}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
