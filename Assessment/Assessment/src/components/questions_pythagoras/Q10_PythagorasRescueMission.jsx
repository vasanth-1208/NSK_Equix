import React, { useState } from 'react';
import { Trophy, Star, Award } from 'lucide-react';

export const Q10_PythagorasRescueMission = ({ onStateChange }) => {
  const [selectedOpt, setSelectedOpt] = useState('');

  const handleSelectOption = (opt) => {
    setSelectedOpt(opt);
    const isCorr = opt === '25 m (Stadium Certified ✔)';
    if (onStateChange) {
      onStateChange(opt, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <span>Mega Real-World Stadium Engineering Mission</span>
          </h4>
          <span className="text-xs font-mono font-bold text-amber-300 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/30">
            +200 XP • 5 Stars
          </span>
        </div>

        {/* Stadium Engineering Track */}
        <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center">
          <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 space-y-1">
            <span className="text-xs font-extrabold block">Task 1: Floodlights ✔</span>
            <span className="text-[10px] font-mono text-emerald-400">c = √(9²+12²) = 15 m</span>
          </div>

          <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 space-y-1">
            <span className="text-xs font-extrabold block">Task 2: Ramp Slope ✔</span>
            <span className="text-[10px] font-mono text-emerald-400">c = √(5²+12²) = 13 m</span>
          </div>

          <div className="p-3 rounded-xl bg-amber-950/60 border border-amber-500/40 text-amber-300 space-y-1">
            <span className="text-xs font-extrabold block">Task 3: Roof Cable</span>
            <span className="text-[10px] font-mono text-amber-400">Height=15, Base=20</span>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            Design Sports Stadium Roof Support Cable (Height 15 m, Base 20 m). Calculate cable length c = √(15² + 20²) and certify the stadium:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              '25 m (Stadium Certified ✔)',
              '30 m (Recalculate Cable)'
            ].map((opt) => (
              <button
                key={opt}
                onClick={() => handleSelectOption(opt)}
                className={`p-4 rounded-2xl border text-xs font-extrabold text-left transition-all cursor-pointer ${
                  selectedOpt === opt
                    ? 'bg-amber-500/30 text-white border-amber-500 shadow-glow-amber'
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
