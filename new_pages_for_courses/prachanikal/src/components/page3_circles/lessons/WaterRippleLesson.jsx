import React, { useState } from 'react';
import { Waves, Sparkles } from 'lucide-react';
import { audioSynth } from '../../../utils/audioSynth';

export const WaterRippleLesson = () => {
  const [rippleRadius, setRippleRadius] = useState(4); // meters

  const rippleArea = Math.PI * rippleRadius * rippleRadius;
  const rippleCircumference = 2 * Math.PI * rippleRadius;

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 bg-sky-100 text-sky-900 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
          <Waves className="w-4 h-4 text-sky-600" />
          <span>Expanding Water Ripple Wavefronts</span>
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900">
          Water Ripple Circle Surface Area (A = πr²)
        </h3>
        <p className="text-xs text-slate-500">
          Drag the radius slider to see how concentric water ripples expand outwards with uniform velocity in all directions!
        </p>
      </div>

      {/* Ripple Graphic */}
      <div className="relative aspect-square w-full max-w-sm mx-auto bg-sky-950 rounded-3xl p-4 overflow-hidden border-4 border-sky-800 shadow-inner flex items-center justify-center">
        {/* Ripple Rings */}
        <div
          className="rounded-full border-4 border-sky-400/80 bg-sky-500/20 transition-all duration-300 flex items-center justify-center shadow-glow"
          style={{ width: `${(rippleRadius / 8) * 100}%`, height: `${(rippleRadius / 8) * 100}%` }}
        >
          <div className="w-4 h-4 bg-sky-300 rounded-full border-2 border-white animate-ping" />
        </div>
      </div>

      {/* Radius Controls */}
      <div className="p-4 bg-sky-50 rounded-2xl border border-sky-200 space-y-3 max-w-xl mx-auto">
        <div className="flex justify-between text-xs font-extrabold text-sky-950">
          <span>Ripple Wavefront Radius (r): {rippleRadius} meters</span>
          <span>Wave Speed: Uniform 360°</span>
        </div>

        <input
          type="range" min="1" max="8" value={rippleRadius}
          onChange={(e) => { setRippleRadius(parseInt(e.target.value)); audioSynth.playClick(); }}
          className="w-full accent-sky-600"
        />

        <div className="grid grid-cols-2 gap-3 font-mono text-xs text-center font-bold">
          <div className="p-3 bg-white rounded-xl border border-sky-300">
            Surface Area A = π({rippleRadius}²) = <span className="text-sky-600 font-extrabold">{rippleArea.toFixed(1)} m²</span>
          </div>
          <div className="p-3 bg-white rounded-xl border border-sky-300">
            Perimeter C = 2π({rippleRadius}) = <span className="text-emerald-600 font-extrabold">{rippleCircumference.toFixed(1)} m</span>
          </div>
        </div>
      </div>

    </div>
  );
};

export default WaterRippleLesson;
