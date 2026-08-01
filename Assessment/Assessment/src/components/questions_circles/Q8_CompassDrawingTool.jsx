import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const Q8_CompassDrawingTool = ({ onStateChange }) => {
  const [radius, setRadius] = useState(1);
  const [isDrawn, setIsDrawn] = useState(false);

  const handleSlider = (e) => {
    const val = parseInt(e.target.value, 10);
    setRadius(val);
    if (isDrawn) {
      const isCorr = val === 4;
      if (onStateChange) onStateChange(val, isCorr);
    }
  };

  const handleDraw = () => {
    setIsDrawn(true);
    const isCorr = radius === 4;
    if (onStateChange) {
      onStateChange(radius, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-bold text-white">Virtual Compass Circle Construction</h4>
          <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/20">
            Target Radius r = 4 units
          </span>
        </div>

        {/* Compass Canvas */}
        <div className="h-44 bg-slate-950 rounded-2xl border border-slate-800 p-4 relative flex items-center justify-center">
          <div
            className={`rounded-full border-2 transition-all flex items-center justify-center ${
              isDrawn
                ? radius === 4
                  ? 'border-emerald-400 bg-emerald-500/10 shadow-glow-green'
                  : 'border-cyan-400 bg-cyan-500/10'
                : 'border-dashed border-slate-700'
            }`}
            style={{ width: `${radius * 32}px`, height: `${radius * 32}px` }}
          >
            <div className="w-3 h-3 rounded-full bg-cyan-400" />
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex justify-between text-xs font-semibold text-slate-300">
            <span>Expand Compass Arm Radius: {radius} units</span>
            <span className="text-cyan-400">Target: 4</span>
          </div>
          <input
            type="range"
            min="1"
            max="6"
            step="1"
            value={radius}
            onChange={handleSlider}
            className="w-full accent-cyan-500 cursor-pointer"
          />

          <button
            onClick={handleDraw}
            className="w-full py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-glow-cyan transition-all cursor-pointer"
          >
            Sweep Compass 360° to Draw Circle
          </button>
        </div>
      </div>
    </div>
  );
};
