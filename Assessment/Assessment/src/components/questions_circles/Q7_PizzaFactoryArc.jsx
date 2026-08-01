import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const Q7_PizzaFactoryArc = ({ onStateChange }) => {
  const [userInput, setUserInput] = useState('');

  const handleInputChange = (e) => {
    const val = e.target.value;
    setUserInput(val);
    const isCorr = Math.abs(parseFloat(val) - 12.57) < 0.2;
    if (onStateChange) {
      onStateChange(val, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-bold text-white">Pizza Slice Arc Length</h4>
          <span className="text-xs font-mono text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20">
            Radius r = 12 cm, Angle θ = 60°
          </span>
        </div>

        <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-xs font-mono text-slate-300">
          Arc Length S = (60° / 360°) × 2 × π × 12 = (1/6) × 75.39 ≈ 12.57 cm
        </div>

        <div className="flex items-center gap-3 pt-2">
          <label className="text-xs font-semibold text-slate-300">
            Slice Arc Length S =
          </label>
          <input
            type="number"
            step="0.01"
            placeholder="Arc length..."
            value={userInput}
            onChange={handleInputChange}
            className="w-36 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-center font-bold text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <span className="text-xs font-bold text-slate-400">cm</span>
        </div>
      </div>
    </div>
  );
};
