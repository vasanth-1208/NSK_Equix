import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export const Q2_QuadrantIdentifier = ({ onStateChange }) => {
  const [selectedQuadrant, setSelectedQuadrant] = useState(null);

  const targetPoint = { x: -5, y: 4, name: 'Q(-5, 4)' };
  const correctQuadrant = 'Q2';

  const quadrants = [
    { id: 'Q2', name: 'Quadrant II', label: '(-X, +Y)', bg: 'from-purple-900/40 to-slate-900', border: 'border-purple-500/30' },
    { id: 'Q1', name: 'Quadrant I', label: '(+X, +Y)', bg: 'from-blue-900/40 to-slate-900', border: 'border-blue-500/30' },
    { id: 'Q3', name: 'Quadrant III', label: '(-X, -Y)', bg: 'from-amber-900/40 to-slate-900', border: 'border-amber-500/30' },
    { id: 'Q4', name: 'Quadrant IV', label: '(+X, -Y)', bg: 'from-emerald-900/40 to-slate-900', border: 'border-emerald-500/30' },
  ];

  const handleSelect = (qId) => {
    setSelectedQuadrant(qId);
    const isCorrect = qId === correctQuadrant;
    if (onStateChange) {
      onStateChange(qId, isCorrect);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-bold text-white">Select Quadrant for Point Q(-5, 4)</h4>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30">
            X &lt; 0, Y &gt; 0
          </span>
        </div>

        {/* 4 Quadrants Interactive Grid */}
        <div className="grid grid-cols-2 gap-3 aspect-square max-w-sm mx-auto p-2 bg-slate-950 rounded-2xl border border-slate-800 relative">
          {quadrants.map((q) => {
            const isSelected = selectedQuadrant === q.id;
            const isTargetPointHere = q.id === correctQuadrant;

            return (
              <motion.button
                key={q.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelect(q.id)}
                className={`rounded-xl p-4 flex flex-col items-center justify-center space-y-2 border transition-all cursor-pointer bg-gradient-to-br ${q.bg} ${
                  isSelected
                    ? isTargetPointHere
                      ? 'border-emerald-500 ring-2 ring-emerald-500/50 shadow-glow-green'
                      : 'border-rose-500 ring-2 ring-rose-500/50 shadow-glow-red'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <span className="text-sm font-extrabold text-white">{q.name}</span>
                <span className="text-[10px] font-mono text-slate-400">{q.label}</span>

                {isTargetPointHere && (
                  <div className="mt-2 px-2 py-0.5 rounded-full bg-brand-500 text-white text-[10px] font-bold shadow">
                    Q(-5, 4)
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
