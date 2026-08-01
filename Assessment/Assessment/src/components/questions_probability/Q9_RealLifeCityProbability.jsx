import React, { useState } from 'react';

export const Q9_RealLifeCityProbability = ({ onStateChange }) => {
  const [selectedOption, setSelectedOption] = useState('');

  const handleSelectAnswer = (opt) => {
    setSelectedOption(opt);
    const isCorr = opt === '4/10 (40%)';
    if (onStateChange) {
      onStateChange(opt, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <span>🚦 Real-Life City Traffic Light Forecast</span>
          </h4>
          <span className="text-xs font-mono font-bold text-rose-300 bg-rose-500/10 px-3 py-1 rounded-xl border border-rose-500/30">
            10 Morning Traffic Trips
          </span>
        </div>

        {/* Traffic Visual Scene */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
          <div className="flex items-center justify-around text-center">
            <div className="space-y-1">
              <span className="text-2xl block">🔴</span>
              <span className="text-xs font-bold text-rose-400">4 Red Lights</span>
            </div>
            <div className="space-y-1">
              <span className="text-2xl block">🟡</span>
              <span className="text-xs font-bold text-amber-400">1 Yellow Light</span>
            </div>
            <div className="space-y-1">
              <span className="text-2xl block">🟢</span>
              <span className="text-xs font-bold text-emerald-400">5 Green Lights</span>
            </div>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            Over 10 recorded trips, what is the probability P(Red) of meeting a Red light?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['1/10 (10%)', '4/10 (40%)', '5/10 (50%)', '6/10 (60%)'].map((opt) => (
              <button
                key={opt}
                onClick={() => handleSelectAnswer(opt)}
                className={`p-3 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                  selectedOption === opt
                    ? 'bg-rose-600/30 text-white border-rose-500 shadow-glow-red'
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
