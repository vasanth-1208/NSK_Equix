import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Dices, Play, CheckCircle2 } from 'lucide-react';

export const Q2_AnimatedDiceSimulator = ({ onStateChange }) => {
  const [die1, setDie1] = useState(3);
  const [die2, setDie2] = useState(4);
  const [isRolling, setIsRolling] = useState(false);
  const [selectedPrediction, setSelectedPrediction] = useState('');

  const rollDice = () => {
    setIsRolling(true);
    let count = 0;
    const interval = setInterval(() => {
      setDie1(Math.floor(Math.random() * 6) + 1);
      setDie2(Math.floor(Math.random() * 6) + 1);
      count++;
      if (count > 10) {
        clearInterval(interval);
        setIsRolling(false);
      }
    }, 60);
  };

  const handleSelectPrediction = (pred) => {
    setSelectedPrediction(pred);
    const isCorr = pred === '6/36 (1/6)';
    if (onStateChange) {
      onStateChange(pred, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <Dices className="w-5 h-5 text-amber-400" />
            <span>3D Animated Dice Rolling Simulator</span>
          </h4>
          <span className="text-xs font-mono font-bold text-amber-300 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/30">
            Total Outcomes = 36
          </span>
        </div>

        {/* Dice Arena */}
        <div className="h-44 bg-slate-950 rounded-2xl border border-slate-800 p-4 flex items-center justify-center gap-8 relative overflow-hidden">
          <motion.div
            animate={isRolling ? { rotate: [0, 90, 180, 270, 360], scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.6 }}
            className="w-20 h-20 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl shadow-glow-amber flex items-center justify-center text-4xl font-extrabold text-slate-950 border-2 border-white/40"
          >
            {die1}
          </motion.div>

          <span className="text-2xl font-extrabold text-slate-500">+</span>

          <motion.div
            animate={isRolling ? { rotate: [360, 270, 180, 90, 0], scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.6 }}
            className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl shadow-glow-blue flex items-center justify-center text-4xl font-extrabold text-slate-950 border-2 border-white/40"
          >
            {die2}
          </motion.div>

          <div className="absolute bottom-3 right-4 text-xs font-mono font-bold text-emerald-400">
            Current Sum = {die1 + die2}
          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={rollDice}
            disabled={isRolling}
            className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-xs shadow-glow-amber transition-all flex items-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{isRolling ? 'Rolling Dice…' : 'Roll Animated Dice!'}</span>
          </button>
        </div>

        {/* Prediction Choices */}
        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            What is the theoretical probability P(Sum = 7)?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['1/36', '6/36 (1/6)', '12/36', '18/36'].map((choice) => (
              <button
                key={choice}
                onClick={() => handleSelectPrediction(choice)}
                className={`p-3 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                  selectedPrediction === choice
                    ? 'bg-amber-500/30 text-white border-amber-500 shadow-glow-amber'
                    : 'bg-slate-950 text-slate-200 border-slate-800 hover:border-slate-700'
                }`}
              >
                {choice}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
