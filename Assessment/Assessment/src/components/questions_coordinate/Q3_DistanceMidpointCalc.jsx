import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Ruler, MapPin, CheckCircle2 } from 'lucide-react';

export const Q3_DistanceMidpointCalc = ({ onStateChange }) => {
  const [posA, setPosA] = useState({ x: 1, y: 2 });
  const [posB, setPosB] = useState({ x: 7, y: 10 });
  const [userDistInput, setUserDistInput] = useState('');

  const targetA = { x: 1, y: 2 };
  const targetB = { x: 7, y: 10 };

  const dx = posB.x - posA.x;
  const dy = posB.y - posA.y;
  const calculatedDist = Math.round(Math.sqrt(dx * dx + dy * dy));
  const midpoint = { x: (posA.x + posB.x) / 2, y: (posA.y + posB.y) / 2 };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setUserDistInput(val);
    const isCorr = parseInt(val, 10) === 10 && posA.x === 1 && posA.y === 2 && posB.x === 7 && posB.y === 10;
    if (onStateChange) {
      onStateChange({ dist: val, posA, posB }, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <Ruler className="w-5 h-5 text-accent-cyan" />
            <span>Distance &amp; Midpoint Calculator</span>
          </h4>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
            <span className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700">A(1, 2)</span>
            <span>→</span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700">B(7, 10)</span>
          </div>
        </div>

        {/* 2D Line & Distance Visual Canvas */}
        <div className="relative h-48 bg-slate-950 rounded-2xl border border-slate-800 p-4 flex items-center justify-center overflow-hidden">
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {/* Right Triangle Guidelines */}
            <line x1="20%" y1="75%" x2="80%" y2="75%" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="80%" y1="75%" x2="80%" y2="25%" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />
            {/* Diagonal Hypotenuse Line */}
            <line x1="20%" y1="75%" x2="80%" y2="25%" stroke="#06b6d4" strokeWidth="3" />
          </svg>

          {/* Point A */}
          <div className="absolute left-[20%] top-[75%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-6 h-6 rounded-full bg-brand-500 border-2 border-white flex items-center justify-center shadow-glow-blue text-xs font-bold text-white">A</div>
            <span className="text-[10px] font-mono text-slate-400 mt-1">A(1,2)</span>
          </div>

          {/* Point B */}
          <div className="absolute left-[80%] top-[25%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-6 h-6 rounded-full bg-accent-cyan border-2 border-white flex items-center justify-center shadow-glow-cyan text-xs font-bold text-slate-900">B</div>
            <span className="text-[10px] font-mono text-slate-400 mt-1">B(7,10)</span>
          </div>

          {/* Midpoint M Indicator */}
          <div className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 bg-slate-900/90 border border-accent-purple px-2.5 py-1 rounded-xl shadow-lg flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-accent-purple" />
            <span className="text-xs font-bold text-white">M(4, 6)</span>
          </div>

          {/* Side Length Labels */}
          <span className="absolute bottom-[20%] left-[50%] -translate-x-1/2 text-xs font-mono text-slate-400">Δx = 6</span>
          <span className="absolute right-[15%] top-[50%] -translate-y-1/2 text-xs font-mono text-slate-400">Δy = 8</span>
        </div>

        {/* Interactive Answer Input */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <label className="text-xs font-semibold text-slate-300">
            Shortest Distance d = √((6)² + (8)²) =
          </label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder="Enter distance..."
              value={userDistInput}
              onChange={handleInputChange}
              className="w-36 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-center font-bold text-white focus:outline-none focus:ring-2 focus:ring-accent-cyan"
            />
            <span className="text-xs font-bold text-slate-400">units</span>
          </div>
        </div>
      </div>
    </div>
  );
};
