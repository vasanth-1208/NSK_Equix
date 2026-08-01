import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const Q8_TreasureChestProbability = ({ onStateChange }) => {
  const [openedChest, setOpenedChest] = useState(null);
  const [selectedAns, setSelectedAns] = useState('');

  const chests = [
    { id: 'A', prob: '75%', label: 'Chest A (P = 0.75)' },
    { id: 'B', prob: '40%', label: 'Chest B (P = 0.40)' },
    { id: 'C', prob: '10%', label: 'Chest C (P = 0.10)' },
  ];

  const handleOpen = (id) => {
    setOpenedChest(id);
  };

  const handleSelectAnswer = (ans) => {
    setSelectedAns(ans);
    const isCorr = ans === 'Chest A (75% = 0.75)';
    if (onStateChange) {
      onStateChange(ans, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <span>🏴‍☠️ Treasure Chest Gold Probability Clues</span>
          </h4>
          <span className="text-xs font-mono font-bold text-amber-300 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/30">
            Compare Probabilities
          </span>
        </div>

        {/* Chest Arena */}
        <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center">
          {chests.map((c) => (
            <motion.button
              key={c.id}
              whileHover={{ scale: 1.05 }}
              onClick={() => handleOpen(c.id)}
              className="p-4 rounded-2xl bg-slate-900 border border-slate-700 hover:border-amber-400 space-y-2 flex flex-col items-center cursor-pointer shadow-lg"
            >
              <span className="text-3xl">{openedChest === c.id ? '👑 Gold!' : '📦'}</span>
              <span className="text-xs font-extrabold text-amber-300 block">{c.label}</span>
            </motion.button>
          ))}
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            Which chest gives the pirate crew the highest probability of finding gold?
          </label>
          <div className="grid grid-cols-3 gap-3">
            {['Chest A (75% = 0.75)', 'Chest B (40% = 0.40)', 'Chest C (10% = 0.10)'].map((ans) => (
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
