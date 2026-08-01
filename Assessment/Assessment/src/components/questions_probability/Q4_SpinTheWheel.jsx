import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export const Q4_SpinTheWheel = ({ onStateChange }) => {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState('');

  const spinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    const extraRot = 1440 + Math.floor(Math.random() * 360);
    setRotation(rotation + extraRot);
    setTimeout(() => setIsSpinning(false), 2500);
  };

  const handleSelectAnswer = (ans) => {
    setSelectedAnswer(ans);
    const isCorr = ans === 'Blue (3/8 = 37.5%)';
    if (onStateChange) {
      onStateChange(ans, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <span>🎡 Spin the Color Wheel Simulator</span>
          </h4>
          <span className="text-xs font-mono font-bold text-sky-300 bg-sky-500/10 px-3 py-1 rounded-xl border border-sky-500/30">
            8 Equal Sectors
          </span>
        </div>

        {/* Spinner Wheel Arena */}
        <div className="h-56 bg-slate-950 rounded-2xl border border-slate-800 p-4 flex flex-col items-center justify-center relative overflow-hidden">
          {/* Top Arrow Pointer */}
          <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-amber-400 z-10 -mb-3 shadow-lg" />

          <motion.div
            animate={{ rotate: rotation }}
            transition={{ duration: 2.5, ease: 'easeOut' }}
            className="w-40 h-40 rounded-full border-4 border-white/40 shadow-2xl relative flex items-center justify-center overflow-hidden"
            style={{
              background: 'conic-gradient(#3b82f6 0deg 135deg, #ef4444 135deg 225deg, #10b981 225deg 315deg, #f59e0b 315deg 360deg)'
            }}
          >
            <div className="w-8 h-8 rounded-full bg-slate-900 border-2 border-white shadow-inner" />
          </motion.div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={spinWheel}
            disabled={isSpinning}
            className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-brand-600 via-brand-500 to-accent-cyan hover:from-brand-500 hover:to-cyan-400 text-white font-extrabold text-xs shadow-glow-blue transition-all flex items-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{isSpinning ? 'Wheel Spinning…' : 'Spin the Wheel!'}</span>
          </button>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            Wheel Breakdown: 3 Blue, 2 Red, 2 Green, 1 Yellow. Which color has the HIGHEST probability of landing?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['Blue (3/8 = 37.5%)', 'Red (2/8 = 25%)', 'Green (2/8 = 25%)', 'Yellow (1/8 = 12.5%)'].map((ans) => (
              <button
                key={ans}
                onClick={() => handleSelectAnswer(ans)}
                className={`p-3 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                  selectedAnswer === ans
                    ? 'bg-brand-600/30 text-white border-brand-500 shadow-glow-blue'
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
