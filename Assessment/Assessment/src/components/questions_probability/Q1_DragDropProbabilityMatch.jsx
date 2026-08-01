import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, HelpCircle } from 'lucide-react';

export const Q1_DragDropProbabilityMatch = ({ onStateChange }) => {
  const [placements, setPlacements] = useState({
    'Impossible (0)': 'Snow in Sahara Desert',
    'Unlikely (< 0.5)': '',
    'Equally Likely (0.5)': 'Getting Head on a Coin Flip',
    'Likely (> 0.5)': 'Sun Rises Tomorrow',
    'Certain (1.0)': ''
  });

  const cards = [
    { id: 'c1', title: 'Snow in Sahara Desert', target: 'Impossible (0)' },
    { id: 'c2', title: 'Rolling a 6 on a single die', target: 'Unlikely (< 0.5)' },
    { id: 'c3', title: 'Getting Head on a Coin Flip', target: 'Equally Likely (0.5)' },
    { id: 'c4', title: 'Sun Rises Tomorrow', target: 'Likely (> 0.5)' },
    { id: 'c5', title: 'Rolling a number 1 to 6 on a die', target: 'Certain (1.0)' }
  ];

  const handleSelect = (category, cardTitle) => {
    const next = { ...placements, [category]: cardTitle };
    setPlacements(next);

    const isAllCorrect =
      next['Impossible (0)'] === 'Snow in Sahara Desert' &&
      next['Unlikely (< 0.5)'] === 'Rolling a 6 on a single die' &&
      next['Equally Likely (0.5)'] === 'Getting Head on a Coin Flip' &&
      next['Likely (> 0.5)'] === 'Sun Rises Tomorrow' &&
      next['Certain (1.0)'] === 'Rolling a number 1 to 6 on a die';

    if (onStateChange) {
      onStateChange(JSON.stringify(next), isAllCorrect);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span>Probability Spectrum Matcher</span>
          </h4>
          <span className="text-xs font-mono font-bold text-sky-300 bg-sky-500/10 px-3 py-1 rounded-xl border border-sky-500/30">
            0 ≤ P(E) ≤ 1
          </span>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {Object.keys(placements).map((cat) => {
            const currentVal = placements[cat];
            return (
              <div key={cat} className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 flex flex-col justify-between">
                <span className="text-[11px] font-extrabold text-brand-300 block text-center uppercase tracking-wider">
                  {cat}
                </span>

                <div className="min-h-16 p-2 rounded-xl bg-slate-900 border border-slate-800/80 flex items-center justify-center text-center text-xs font-bold text-white shadow-inner">
                  {currentVal ? (
                    <span className="text-emerald-300 font-extrabold">{currentVal}</span>
                  ) : (
                    <span className="text-slate-500 italic">Select card…</span>
                  )}
                </div>

                <select
                  value={currentVal}
                  onChange={(e) => handleSelect(cat, e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-2 py-1.5 text-[11px] font-bold text-slate-200 focus:ring-2 focus:ring-brand-500"
                >
                  <option value="">Assign Event…</option>
                  {cards.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
