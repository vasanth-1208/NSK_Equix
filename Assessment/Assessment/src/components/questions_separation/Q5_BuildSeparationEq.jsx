import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { RefreshCw } from 'lucide-react';

export function Q5_BuildSeparationEq({ onStateChange, state, soundEnabled = false }) {
  const availableTiles = [
    { id: 'st1', val: '=' },
    { id: 'st2', val: 'x₁' },
    { id: 'st3', val: 'd' },
    { id: 'st4', val: 'x₂' },
    { id: 'st5', val: '−' }
  ];

  const [slots, setSlots] = useState(state?.slots || [null, null, null, null, null]);
  const targetOrder = ['d', '=', 'x₂', '−', 'x₁'];

  const handleSelectTile = (tile) => {
    const emptyIndex = slots.findIndex(s => s === null);
    if (emptyIndex === -1) return;

    if (soundEnabled) soundEffects.playSnap();

    const newSlots = [...slots];
    newSlots[emptyIndex] = tile;
    setSlots(newSlots);

    const isFull = newSlots.every(s => s !== null);
    const isCorrect = isFull && newSlots.every((s, idx) => s.val === targetOrder[idx]);

    onStateChange({ slots: newSlots }, isCorrect);
  };

  const handleRemoveSlot = (index) => {
    if (!slots[index]) return;
    if (soundEnabled) soundEffects.playSnap();

    const newSlots = [...slots];
    newSlots[index] = null;
    setSlots(newSlots);
    onStateChange({ slots: newSlots }, false);
  };

  const handleReset = () => {
    const empty = [null, null, null, null, null];
    setSlots(empty);
    onStateChange({ slots: empty }, false);
  };

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <div className="w-full max-w-xl bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center gap-4">
        <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">1D Distance Formula Builder</h4>

        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 my-2">
          {slots.map((tile, idx) => (
            <div
              key={idx}
              onClick={() => handleRemoveSlot(idx)}
              className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl border-2 flex items-center justify-center font-mono text-2xl font-extrabold transition-all cursor-pointer shadow-sm ${
                tile
                  ? 'bg-blue-600 text-white border-blue-700 hover:bg-blue-700 shadow-blue-500/20 scale-105'
                  : 'bg-slate-50 border-dashed border-slate-300 text-slate-300 hover:border-blue-400'
              }`}
            >
              {tile ? tile.val : idx + 1}
            </div>
          ))}
        </div>
      </div>

      {/* Available Tile Bank */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {availableTiles.map((tile) => {
          const isUsed = slots.some(s => s && s.id === tile.id);
          return (
            <button
              key={tile.id}
              disabled={isUsed}
              onClick={() => handleSelectTile(tile)}
              className={`px-5 py-3.5 rounded-2xl font-mono text-xl font-extrabold shadow-md transition-all border ${
                isUsed
                  ? 'opacity-30 bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed shadow-none'
                  : 'bg-white hover:bg-blue-50 border-slate-200 hover:border-blue-400 text-blue-700 hover:scale-105'
              }`}
            >
              {tile.val}
            </button>
          );
        })}

        {slots.some(s => s !== null) && (
          <button onClick={handleReset} className="p-2.5 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors ml-2">
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

