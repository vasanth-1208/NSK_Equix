import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Triangle, Sparkles } from 'lucide-react';

export const Q1_TriangleHypotenuseCalc = ({ onStateChange }) => {
  const [labels, setLabels] = useState({
    hypotenuse: '',
    perpendicular: '',
    base: '',
    angle: ''
  });

  const handleSelect = (key, val) => {
    const next = { ...labels, [key]: val };
    setLabels(next);
    const isCorr =
      next.hypotenuse === 'Hypotenuse (c)' &&
      next.perpendicular === 'Perpendicular Leg (a)' &&
      next.base === 'Base Leg (b)' &&
      next.angle === 'Right Angle (90°)';

    if (onStateChange) {
      onStateChange(JSON.stringify(next), isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <Triangle className="w-5 h-5 text-amber-400" />
            <span>Right Triangle Anatomy Builder</span>
          </h4>
          <span className="text-xs font-mono font-bold text-amber-300 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/30">
            c² = a² + b²
          </span>
        </div>

        {/* Interactive Triangle Diagram */}
        <div className="h-56 bg-slate-950 rounded-2xl border border-slate-800 p-4 relative flex items-center justify-center">
          <svg className="w-64 h-40" viewBox="0 0 240 140">
            <line x1="30" y1="20" x2="30" y2="120" stroke="#f59e0b" strokeWidth="4" />
            <line x1="30" y1="120" x2="210" y2="120" stroke="#3b82f6" strokeWidth="4" />
            <line x1="30" y1="20" x2="210" y2="120" stroke="#10b981" strokeWidth="4" />
            <path d="M 30 105 L 45 105 L 45 120" fill="none" stroke="#94a3b8" strokeWidth="2" />
          </svg>

          {/* Target Label Drop Zones */}
          <div className="absolute top-[25%] right-[20%]">
            <select
              value={labels.hypotenuse}
              onChange={(e) => handleSelect('hypotenuse', e.target.value)}
              className="bg-slate-900 border border-emerald-500/50 rounded-xl px-2 py-1 text-xs font-bold text-emerald-300 focus:ring-2 focus:ring-emerald-400"
            >
              <option value="">Label Hypotenuse…</option>
              <option value="Hypotenuse (c)">Hypotenuse (c)</option>
              <option value="Base Leg (b)">Base Leg (b)</option>
            </select>
          </div>

          <div className="absolute left-[5%] top-[45%]">
            <select
              value={labels.perpendicular}
              onChange={(e) => handleSelect('perpendicular', e.target.value)}
              className="bg-slate-900 border border-amber-500/50 rounded-xl px-2 py-1 text-xs font-bold text-amber-300 focus:ring-2 focus:ring-amber-400"
            >
              <option value="">Label Leg A…</option>
              <option value="Perpendicular Leg (a)">Perpendicular Leg (a)</option>
              <option value="Right Angle (90°)">Right Angle (90°)</option>
            </select>
          </div>

          <div className="absolute bottom-[8%] left-[40%]">
            <select
              value={labels.base}
              onChange={(e) => handleSelect('base', e.target.value)}
              className="bg-slate-900 border border-blue-500/50 rounded-xl px-2 py-1 text-xs font-bold text-blue-300 focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Label Leg B…</option>
              <option value="Base Leg (b)">Base Leg (b)</option>
              <option value="Hypotenuse (c)">Hypotenuse (c)</option>
            </select>
          </div>

          <div className="absolute bottom-[22%] left-[18%]">
            <select
              value={labels.angle}
              onChange={(e) => handleSelect('angle', e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-xl px-2 py-1 text-xs font-bold text-slate-300 focus:ring-2 focus:ring-slate-400"
            >
              <option value="">Angle…</option>
              <option value="Right Angle (90°)">Right Angle (90°)</option>
              <option value="Acute Angle">Acute Angle</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
