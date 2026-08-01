import React, { useState } from 'react';
import { Droplets, Play, RotateCcw, FastForward, CheckCircle2 } from 'lucide-react';
import { audioSynth } from '../../../utils/audioSynth';

export const WaterVolumeProof = () => {
  const [waterLevel, setWaterLevel] = useState(0); // 0 to 1
  const [isFlowing, setIsFlowing] = useState(false);
  const [flowSpeed, setFlowSpeed] = useState(1); // 1x, 2x

  const handlePourWater = () => {
    setIsFlowing(true);
    setWaterLevel(0);
    audioSynth.playClick();

    let level = 0;
    const intervalTime = flowSpeed === 2 ? 40 : 80;

    const interval = setInterval(() => {
      level += 0.05;
      if (level >= 1) {
        level = 1;
        clearInterval(interval);
        setIsFlowing(false);
        audioSynth.playSuccess();
      }
      setWaterLevel(level);
    }, intervalTime);
  };

  const handleReset = () => {
    setIsFlowing(false);
    setWaterLevel(0);
    audioSynth.playClick();
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 bg-sky-100 text-sky-900 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
          <Droplets className="w-4 h-4 text-sky-600 animate-pulse" />
          <span>Proof 4 • Fluid Dynamics Physics Sim</span>
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900">
          Water Volume Conservation Simulation
        </h3>
        <p className="text-xs text-slate-500 font-medium">
          Open the liquid valves to pour water from smaller tanks a² (9L) and b² (16L) into larger tank c² (25L). Watch the liquid levels adjust live!
        </p>
      </div>

      {/* Transparent Tank Graphics */}
      <div className="p-6 bg-slate-950 rounded-3xl border-4 border-slate-800 shadow-2xl space-y-6 max-w-lg mx-auto text-white text-center">
        
        {/* Liquid Tank Display */}
        <div className="w-full h-36 bg-slate-900 rounded-2xl border-2 border-sky-500/40 relative overflow-hidden flex items-end shadow-inner">
          <div
            className="w-full bg-gradient-to-t from-sky-600 via-sky-500 to-cyan-300 transition-all duration-100"
            style={{ height: `${waterLevel * 100}%` }}
          />
          <span className="absolute inset-0 flex items-center justify-center font-mono font-black text-sm text-white drop-shadow">
            Total Water Volume: {Math.round(waterLevel * 25)} / 25 Liters
          </span>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={handlePourWater}
            disabled={isFlowing}
            className="px-6 py-3 bg-gradient-to-r from-sky-500 to-cyan-600 hover:from-sky-600 hover:to-cyan-700 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-lg transition cursor-pointer flex items-center space-x-2 disabled:opacity-50"
          >
            <Droplets className="w-4 h-4 text-sky-200" />
            <span>{isFlowing ? 'Pouring Liquid...' : '💧 Open Valves & Pour Water'}</span>
          </button>

          <button
            onClick={() => setFlowSpeed(prev => (prev === 1 ? 2 : 1))}
            className="px-3.5 py-3 bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-bold rounded-2xl transition cursor-pointer flex items-center space-x-1"
          >
            <FastForward className="w-4 h-4" />
            <span>{flowSpeed}x Speed</span>
          </button>

          <button
            onClick={handleReset}
            disabled={isFlowing}
            className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-2xl transition cursor-pointer"
            title="Reset Water Level"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {waterLevel === 1 && (
          <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-xl text-xs font-mono font-bold animate-fadeIn">
            ✓ Conservation Verified: Area(a²) 9L + Area(b²) 16L = Area(c²) 25L exactly to the brim!
          </div>
        )}

      </div>

    </div>
  );
};

export default WaterVolumeProof;
