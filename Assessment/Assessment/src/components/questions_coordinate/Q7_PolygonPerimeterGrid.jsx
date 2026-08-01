import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Square, CheckCircle2 } from 'lucide-react';

export const Q7_PolygonPerimeterGrid = ({ onStateChange }) => {
  const [userInput, setUserInput] = useState('');

  const handleInputChange = (e) => {
    const val = e.target.value;
    setUserInput(val);
    const isCorr = parseInt(val, 10) === 16;
    if (onStateChange) {
      onStateChange(val, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <Square className="w-5 h-5 text-emerald-400" />
            <span>Grid Polygon Perimeter</span>
          </h4>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
            Vertices: (1,1), (6,1), (6,4), (1,4)
          </span>
        </div>

        {/* Rectangle Canvas */}
        <div className="h-44 bg-slate-950 rounded-2xl border border-slate-800 p-4 relative flex items-center justify-center">
          <div className="w-48 h-28 border-2 border-emerald-400 bg-emerald-500/10 rounded-xl relative flex items-center justify-center shadow-glow-green">
            <span className="absolute -top-6 text-xs font-mono text-emerald-300 font-bold">Width = 5 units</span>
            <span className="absolute -right-14 text-xs font-mono text-emerald-300 font-bold">Height = 3 units</span>
            <span className="text-xs font-extrabold text-white">Rectangle</span>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <label className="text-xs font-semibold text-slate-300">
            Calculate Total Perimeter = 2 × (5 + 3) =
          </label>
          <input
            type="number"
            placeholder="Perimeter..."
            value={userInput}
            onChange={handleInputChange}
            className="w-32 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-center font-bold text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <span className="text-xs font-bold text-slate-400">units</span>
        </div>
      </div>
    </div>
  );
};
