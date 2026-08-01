import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Play } from 'lucide-react';

export const Q5_MarbleBagSimulation = ({ onStateChange }) => {
  const [pulledColor, setPulledColor] = useState(null);
  const [selectedAns, setSelectedAns] = useState('');

  const marbles = [
    { color: '#ef4444', name: 'Red' },
    { color: '#ef4444', name: 'Red' },
    { color: '#ef4444', name: 'Red' },
    { color: '#ef4444', name: 'Red' },
    { color: '#3b82f6', name: 'Blue' },
    { color: '#3b82f6', name: 'Blue' },
    { color: '#3b82f6', name: 'Blue' },
    { color: '#10b981', name: 'Green' },
    { color: '#10b981', name: 'Green' },
    { color: '#f59e0b', name: 'Yellow' },
  ];

  const drawMarble = () => {
    const randomItem = marbles[Math.floor(Math.random() * marbles.length)];
    setPulledColor(randomItem);
  };

  const handleSelectOption = (opt) => {
    setSelectedAns(opt);
    const isCorr = opt === '3/10 (30%)';
    if (onStateChange) {
      onStateChange(opt, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-400" />
            <span>Transparent Marble Jar Simulation</span>
          </h4>
          <span className="text-xs font-mono font-bold text-blue-300 bg-blue-500/10 px-3 py-1 rounded-xl border border-blue-500/30">
            10 Total Marbles
          </span>
        </div>

        {/* Jar Arena */}
        <div className="h-52 bg-slate-950 rounded-2xl border border-slate-800 p-4 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="w-32 h-36 rounded-b-3xl border-4 border-slate-700 bg-slate-900/60 p-3 flex flex-wrap content-end justify-center gap-2 shadow-inner">
            {marbles.map((m, i) => (
              <span key={i} className="w-5 h-5 rounded-full shadow-md transition-transform hover:scale-125" style={{ backgroundColor: m.color }} />
            ))}
          </div>

          {pulledColor && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-4 right-6 flex items-center gap-2 p-2 rounded-xl bg-slate-900 border border-slate-700">
              <span className="w-4 h-4 rounded-full" style={{ backgroundColor: pulledColor.color }} />
              <span className="text-xs font-bold text-white">Pulled: {pulledColor.name}</span>
            </motion.div>
          )}
        </div>

        <div className="flex justify-center">
          <button
            onClick={drawMarble}
            className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs shadow-glow-blue transition-all flex items-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Draw Random Marble from Jar!</span>
          </button>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            Jar Contents: 4 Red, 3 Blue, 2 Green, 1 Yellow. What is P(Blue)?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['1/10 (10%)', '2/10 (20%)', '3/10 (30%)', '4/10 (40%)'].map((opt) => (
              <button
                key={opt}
                onClick={() => handleSelectOption(opt)}
                className={`p-3 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                  selectedAns === opt
                    ? 'bg-blue-600/30 text-white border-blue-500 shadow-glow-blue'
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
