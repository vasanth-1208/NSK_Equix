import React, { useState } from 'react';

export const Q7_3DRoomDiagonal = ({ onStateChange }) => {
  const [selectedOpt, setSelectedOpt] = useState('');

  const handleSelectOption = (opt) => {
    setSelectedOpt(opt);
    const isCorr = opt === '50 nm';
    if (onStateChange) {
      onStateChange(opt, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <span>🏴‍☠️ Pirate Treasure Map Distance Pathfinder</span>
          </h4>
          <span className="text-xs font-mono font-bold text-amber-300 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/30">
            c = √(a² + b²)
          </span>
        </div>

        {/* Pirate Map Scene */}
        <div className="h-56 bg-slate-950 rounded-2xl border border-slate-800 p-4 relative flex items-center justify-center overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 280 180">
            {/* Grid Map Overlay */}
            <defs>
              <pattern id="map-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#map-grid)" />

            {/* East Leg a = 30 nm */}
            <line x1="40" y1="140" x2="160" y2="140" stroke="#3b82f6" strokeWidth="4" />
            {/* North Leg b = 40 nm */}
            <line x1="160" y1="140" x2="160" y2="30" stroke="#f59e0b" strokeWidth="4" />
            {/* Glowing Direct Hypotenuse Route c */}
            <line x1="40" y1="140" x2="160" y2="30" stroke="#10b981" strokeWidth="4" strokeDasharray="6 4" />
          </svg>

          <span className="absolute left-[15%] bottom-[12%] text-xs font-mono font-extrabold text-blue-400 bg-slate-900 px-2 py-0.5 rounded border border-blue-500/30">
            East = 30 nm
          </span>
          <span className="absolute right-[20%] top-[45%] text-xs font-mono font-extrabold text-amber-400 bg-slate-900 px-2 py-0.5 rounded border border-amber-500/30">
            North = 40 nm
          </span>
          <span className="absolute top-[35%] left-[25%] text-xs font-mono font-extrabold text-emerald-400 bg-slate-900 px-2 py-0.5 rounded border border-emerald-500/30">
            Direct Path c = ?
          </span>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            A pirate ship sails East 30 nautical miles, then North 40 nautical miles. Calculate the direct hypotenuse return distance c = √(30² + 40²).
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['50 nm', '60 nm', '70 nm', '45 nm'].map((opt) => (
              <button
                key={opt}
                onClick={() => handleSelectOption(opt)}
                className={`p-3 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                  selectedOpt === opt
                    ? 'bg-emerald-500/30 text-white border-emerald-500 shadow-glow-green'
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
