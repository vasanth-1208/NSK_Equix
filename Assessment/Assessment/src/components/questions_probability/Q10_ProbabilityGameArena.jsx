import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Star, Trophy, Sparkles, CheckCircle2 } from 'lucide-react';

export const Q10_ProbabilityGameArena = ({ onStateChange }) => {
  const [completedStages, setCompletedStages] = useState({
    stage1: true,
    stage2: true,
    stage3: false
  });
  const [selectedFinalAns, setSelectedFinalAns] = useState('');

  const handleCompleteStage3 = (ans) => {
    setSelectedFinalAns(ans);
    const isCorr = ans === '200 XP Mastered! (All Probabilities Verified)';
    if (onStateChange) {
      onStateChange(ans, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <span>Mega Probability Game Arena</span>
          </h4>
          <span className="text-xs font-mono font-bold text-amber-300 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/30">
            +200 XP • 5 Stars
          </span>
        </div>

        {/* Multi-Stage Game Track */}
        <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center">
          <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 space-y-1">
            <span className="text-xs font-extrabold block">Stage 1: Dice Roll ✔</span>
            <span className="text-[10px] text-emerald-400">P(Sum = 7) = 1/6</span>
          </div>

          <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 space-y-1">
            <span className="text-xs font-extrabold block">Stage 2: Coin Flip ✔</span>
            <span className="text-[10px] text-emerald-400">P(Heads) = 50%</span>
          </div>

          <div className="p-3 rounded-xl bg-amber-950/60 border border-amber-500/40 text-amber-300 space-y-1">
            <span className="text-xs font-extrabold block">Stage 3: Final Arena</span>
            <span className="text-[10px] text-amber-400">Verify All Results</span>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            Claim your Mega Arena Trophy! Confirm your probability mastery verification:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              '200 XP Mastered! (All Probabilities Verified)',
              'Incomplete Arena Challenge'
            ].map((ans) => (
              <button
                key={ans}
                onClick={() => handleCompleteStage3(ans)}
                className={`p-4 rounded-2xl border text-xs font-extrabold text-left transition-all cursor-pointer ${
                  selectedFinalAns === ans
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
