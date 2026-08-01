import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { RefreshCw } from 'lucide-react';

export function Q5_BuildCircleAssembly({ onStateChange, state, soundEnabled = false }) {
  const [placed, setPlaced] = useState(state?.placed || {
    slot_center: false,
    slot_radius: false,
    slot_diameter: false,
    slot_tangent: false
  });

  const handleTogglePiece = (slotKey) => {
    if (soundEnabled) soundEffects.playSnap();
    const newPlaced = { ...placed, [slotKey]: !placed[slotKey] };
    setPlaced(newPlaced);

    const isAllPlaced = Object.values(newPlaced).every(v => v === true);
    onStateChange({ placed: newPlaced }, isAllPlaced);
  };

  const handleReset = () => {
    const empty = { slot_center: false, slot_radius: false, slot_diameter: false, slot_tangent: false };
    setPlaced(empty);
    onStateChange({ placed: empty }, false);
  };

  const pieces = [
    { key: 'slot_center', label: 'Center Dot (O)' },
    { key: 'slot_radius', label: 'Radius (r)' },
    { key: 'slot_diameter', label: 'Diameter (D)' },
    { key: 'slot_tangent', label: 'Tangent Line' }
  ];

  return (
    <div className="flex flex-col items-center gap-6 py-2">
      {/* Circle Assembly Canvas */}
      <div className="relative w-full max-w-md bg-white rounded-2xl p-4 border border-slate-200 shadow-md flex items-center justify-center select-none">
        <svg width="280" height="280" className="overflow-visible">
          {/* Outer Circle Rim */}
          <circle cx="140" cy="140" r="90" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />

          {/* Assembled Diameter */}
          {placed.slot_diameter && (
            <line x1="50" y1="140" x2="230" y2="140" stroke="#0284c7" strokeWidth="3" className="animate-fade-in" />
          )}

          {/* Assembled Radius */}
          {placed.slot_radius && (
            <line x1="140" y1="140" x2="140" y2="50" stroke="#10b981" strokeWidth="3.5" className="animate-fade-in" />
          )}

          {/* Assembled Tangent */}
          {placed.slot_tangent && (
            <line x1="50" y1="230" x2="230" y2="230" stroke="#f59e0b" strokeWidth="3.5" className="animate-fade-in" />
          )}

          {/* Assembled Center */}
          {placed.slot_center && (
            <circle cx="140" cy="140" r="7" fill="#1e3a8a" stroke="#ffffff" strokeWidth="2" className="animate-bounce-short" />
          )}
        </svg>
      </div>

      {/* Assembly Piece Bank */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">Assembly Pieces:</span>
        {pieces.map((p) => {
          const isPlaced = placed[p.key];
          return (
            <button
              key={p.key}
              onClick={() => handleTogglePiece(p.key)}
              className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold border shadow-sm transition-all ${
                isPlaced
                  ? 'bg-emerald-600 text-white border-emerald-700 scale-105'
                  : 'bg-white hover:bg-blue-50 text-blue-700 border-slate-200 hover:border-blue-300'
              }`}
            >
              {isPlaced ? `✔ ${p.label}` : `+ ${p.label}`}
            </button>
          );
        })}

        {Object.values(placed).some(v => v) && (
          <button onClick={handleReset} className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors ml-1">
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

