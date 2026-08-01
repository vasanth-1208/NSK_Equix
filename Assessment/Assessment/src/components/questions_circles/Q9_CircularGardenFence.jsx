import React, { useState } from 'react';

export const Q9_CircularGardenFence = ({ onStateChange }) => {
  const [userInput, setUserInput] = useState('');

  const handleInputChange = (e) => {
    const val = e.target.value;
    setUserInput(val);
    const isCorr = Math.abs(parseFloat(val) - 31.4) < 0.5;
    if (onStateChange) {
      onStateChange(val, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-bold text-white">Circular Garden Fencing</h4>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
            Diameter D = 10 m
          </span>
        </div>

        <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-xs font-mono text-slate-300">
          Circumference C = π × D = 3.14159 × 10 ≈ 31.4 m
        </div>

        <div className="flex items-center gap-3 pt-2">
          <label className="text-xs font-semibold text-slate-300">
            Fencing Perimeter Length C =
          </label>
          <input
            type="number"
            step="0.1"
            placeholder="Fence length..."
            value={userInput}
            onChange={handleInputChange}
            className="w-36 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-center font-bold text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <span className="text-xs font-bold text-slate-400">m</span>
        </div>
      </div>
    </div>
  );
};
