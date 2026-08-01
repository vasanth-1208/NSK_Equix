import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { Droplet, AlertTriangle, RefreshCw } from 'lucide-react';

export function Q8_WaterTankSimulation({ onStateChange, state, soundEnabled = false }) {
  const [currentVolume, setCurrentVolume] = useState(state?.currentVolume || 0);

  const targetVolume = 30;
  const maxCapacity = 40;

  const handleAddVolume = (val) => {
    if (soundEnabled) soundEffects.playSnap();
    const newVol = currentVolume + val;
    setCurrentVolume(newVol);

    const isCorrect = newVol === targetVolume;
    onStateChange({ currentVolume: newVol }, isCorrect);
  };

  const handleReset = () => {
    setCurrentVolume(0);
    onStateChange({ currentVolume: 0 }, false);
  };

  const fillPct = Math.min(100, Math.round((currentVolume / maxCapacity) * 100));
  const isOverflow = currentVolume > maxCapacity;

  return (
    <div className="flex flex-col items-center gap-6 py-2">
      {/* Target Volume Prompt */}
      <div className="text-center font-mono text-sm font-bold text-slate-800 bg-white px-5 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2">
        <Droplet className="w-4 h-4 text-cyan-500" />
        <span>Target Volume: <span className="text-cyan-700 font-extrabold text-base">30 Litres</span></span>
      </div>

      <div className="w-full max-w-xl grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Animated Physics Water Tank */}
        <div className="relative w-48 h-64 bg-slate-100 rounded-b-3xl border-4 border-slate-300 shadow-inner flex flex-col justify-end overflow-hidden mx-auto">
          {/* Capacity Markings */}
          <div className="absolute right-2 top-0 h-full flex flex-col justify-between py-2 text-[9px] font-mono font-bold text-slate-400 z-10 pointer-events-none">
            <span>40L</span>
            <span>30L (Target)</span>
            <span>20L</span>
            <span>10L</span>
            <span>0L</span>
          </div>

          {/* Target Line at 30L (75% height) */}
          <div className="absolute top-[25%] left-0 w-full border-t-2 border-dashed border-cyan-500 z-10 pointer-events-none" />

          {/* Animated Water Fill Body */}
          <div
            className={`w-full transition-all duration-500 relative flex items-center justify-center ${
              isOverflow
                ? 'bg-rose-500/80'
                : currentVolume === targetVolume
                ? 'bg-cyan-500 shadow-lg shadow-cyan-400/50'
                : 'bg-cyan-400/70'
            }`}
            style={{ height: `${fillPct}%` }}
          >
            {/* Water Wave Animation Top */}
            <div className="absolute -top-2 left-0 w-full h-4 bg-cyan-300/40 rounded-full animate-pulse" />
            <span className="font-mono text-base font-extrabold text-white z-10 drop-shadow">
              {currentVolume} L
            </span>
          </div>
        </div>

        {/* Containers & Controls */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Fill Controls</h4>

          <div className="flex flex-col gap-2.5">
            <button
              onClick={() => handleAddVolume(10)}
              className="btn-secondary justify-between text-xs font-mono font-bold"
            >
              <span>+ 10L Bucket</span>
              <Droplet className="w-4 h-4 text-cyan-600" />
            </button>

            <button
              onClick={() => handleAddVolume(5)}
              className="btn-secondary justify-between text-xs font-mono font-bold"
            >
              <span>+ 5L Pitcher</span>
              <Droplet className="w-4 h-4 text-cyan-500" />
            </button>

            <button
              onClick={() => handleAddVolume(1)}
              className="btn-secondary justify-between text-xs font-mono font-bold"
            >
              <span>+ 1L Cup</span>
              <Droplet className="w-4 h-4 text-cyan-400" />
            </button>
          </div>

          {isOverflow && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>Tank Overflowed! Click reset.</span>
            </div>
          )}

          <button onClick={handleReset} className="btn-outline text-xs mt-1 text-slate-500">
            <RefreshCw className="w-3.5 h-3.5" /> Empty Tank
          </button>
        </div>
      </div>
    </div>
  );
}

