import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Coins, Play } from 'lucide-react';

export const Q6_CoinFlipLab = ({ onStateChange }) => {
  const [headsCount, setHeadsCount] = useState(25);
  const [totalFlips, setTotalFlips] = useState(50);
  const [selectedOpt, setSelectedOpt] = useState('');

  const runFlips = (count) => {
    let heads = 0;
    for (let i = 0; i < count; i++) {
      if (Math.random() < 0.5) heads++;
    }
    setHeadsCount(heads);
    setTotalFlips(count);
  };

  const expPercentage = Math.round((headsCount / totalFlips) * 100);

  const handleSelectOption = (opt) => {
    setSelectedOpt(opt);
    const isCorr = opt === 'Law of Large Numbers';
    if (onStateChange) {
      onStateChange(opt, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <Coins className="w-5 h-5 text-amber-400" />
            <span>High-Speed Coin Flip Lab (Law of Large Numbers)</span>
          </h4>
          <span className="text-xs font-mono font-bold text-amber-300 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/30">
            Theoretical P(Heads) = 50%
          </span>
        </div>

        {/* Flip Controls & Live Charts */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[10, 50, 100, 500].map((num) => (
              <button
                key={num}
                onClick={() => runFlips(num)}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 transition-all cursor-pointer"
              >
                Flip {num} Coins
              </button>
            ))}
          </div>

          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-xs font-extrabold">
              <span className="text-amber-400">Experimental Heads: {headsCount} / {totalFlips} ({expPercentage}%)</span>
              <span className="text-slate-400">Target Theoretical: 50%</span>
            </div>
            <div className="h-6 rounded-full bg-slate-900 border border-slate-800 overflow-hidden p-1 flex items-center">
              <div className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-lg transition-all shadow-glow-amber" style={{ width: `${expPercentage}%` }} />
            </div>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            What mathematical law states that as total flip count increases, experimental probability approaches theoretical 50%?
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {['Law of Large Numbers', 'Pythagorean Theorem', 'Central Limit Fallacy', 'Pascal Triangle Rule'].map((opt) => (
              <button
                key={opt}
                onClick={() => handleSelectOption(opt)}
                className={`p-3 rounded-xl border text-xs font-extrabold text-left transition-all cursor-pointer ${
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
