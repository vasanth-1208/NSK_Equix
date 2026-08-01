import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sliders, CheckCircle2 } from 'lucide-react';

export const Q6_LineEquationPlotter = ({ onStateChange }) => {
  const [slope, setSlope] = useState(1);
  const [intercept, setIntercept] = useState(0);

  const targetSlope = 1.5;
  const targetIntercept = 2;

  const handleSlopeChange = (val) => {
    const s = parseFloat(val);
    setSlope(s);
    checkCorr(s, intercept);
  };

  const handleInterceptChange = (val) => {
    const b = parseFloat(val);
    setIntercept(b);
    checkCorr(slope, b);
  };

  const checkCorr = (s, b) => {
    const isCorr = Math.abs(s - targetSlope) < 0.1 && Math.abs(b - targetIntercept) < 0.1;
    if (onStateChange) {
      onStateChange({ slope: s, intercept: b }, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <Sliders className="w-5 h-5 text-brand-400" />
            <span>Interactive Linear Function Plotter</span>
          </h4>
          <div className="px-3 py-1 rounded-xl bg-brand-500/20 text-brand-300 font-mono text-xs border border-brand-500/30">
            Target: y = 1.5x + 2
          </div>
        </div>

        {/* Dynamic SVG Plotter */}
        <div className="h-44 bg-slate-950 rounded-2xl border border-slate-800 p-4 relative flex items-center justify-center overflow-hidden">
          <svg className="w-full h-full pointer-events-none">
            {/* Grid Lines */}
            <line x1="50%" y1="0%" x2="50%" y2="100%" stroke="#1e293b" strokeWidth="2" />
            <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="#1e293b" strokeWidth="2" />
            {/* Dynamic Plotted Line */}
            <line
              x1="10%"
              y1={`${50 + (slope * 40 - intercept * 15)}%`}
              x2="90%"
              y2={`${50 - (slope * 40 + intercept * 15)}%`}
              stroke="#38bdf8"
              strokeWidth="4"
            />
          </svg>
          <div className="absolute top-3 left-4 text-xs font-mono font-bold text-sky-400 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-800">
            y = {slope}x + {intercept}
          </div>
        </div>

        {/* Sliders */}
        <div className="space-y-4 pt-2">
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
              <span>Slope (m): {slope}</span>
              <span className="text-brand-400">Target: 1.5</span>
            </div>
            <input
              type="range"
              min="-3"
              max="3"
              step="0.5"
              value={slope}
              onChange={(e) => handleSlopeChange(e.target.value)}
              className="w-full accent-brand-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
              <span>Y-Intercept (b): {intercept}</span>
              <span className="text-brand-400">Target: 2</span>
            </div>
            <input
              type="range"
              min="-5"
              max="5"
              step="1"
              value={intercept}
              onChange={(e) => handleInterceptChange(e.target.value)}
              className="w-full accent-accent-cyan cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
