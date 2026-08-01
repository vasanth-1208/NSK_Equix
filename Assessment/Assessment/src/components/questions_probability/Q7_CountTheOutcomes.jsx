import React, { useState } from 'react';

export const Q7_CountTheOutcomes = ({ onStateChange }) => {
  const [coneCount, setConeCount] = useState(2);
  const [flavorCount, setFlavorCount] = useState(3);
  const [toppingCount, setToppingCount] = useState(2);
  const [selectedAns, setSelectedAns] = useState('');

  const totalOutcomes = coneCount * flavorCount * toppingCount;

  const handleSelectAnswer = (ans) => {
    setSelectedAns(ans);
    const isCorr = ans === '12 Total Combinations';
    if (onStateChange) {
      onStateChange(ans, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <span>🍦 Sample Space Combination Counter</span>
          </h4>
          <span className="text-xs font-mono font-bold text-amber-300 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/30">
            N = n₁ × n₂ × n₃
          </span>
        </div>

        {/* Combination Controls */}
        <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center">
          <div className="space-y-1">
            <span className="text-xs font-bold text-amber-400 block">2 Cones</span>
            <span className="text-[11px] text-slate-400">Waffle, Sugar</span>
          </div>
          <div className="space-y-1">
            <span className="text-xs font-bold text-blue-400 block">3 Flavors</span>
            <span className="text-[11px] text-slate-400">Vanilla, Choc, Strawberry</span>
          </div>
          <div className="space-y-1">
            <span className="text-xs font-bold text-emerald-400 block">2 Toppings</span>
            <span className="text-[11px] text-slate-400">Sprinkles, Nuts</span>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            Using the Fundamental Counting Principle, how many total ice cream combinations exist?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['7 Combinations', '9 Combinations', '12 Total Combinations', '15 Combinations'].map((ans) => (
              <button
                key={ans}
                onClick={() => handleSelectAnswer(ans)}
                className={`p-3 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                  selectedAns === ans
                    ? 'bg-amber-500/30 text-white border-amber-500 shadow-glow-amber'
                    : 'bg-slate-950 text-slate-200 border-slate-800 hover:border-slate-700'
                }`}
              >
                {ans}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
