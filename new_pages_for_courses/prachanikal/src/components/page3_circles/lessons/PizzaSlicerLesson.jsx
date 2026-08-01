import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import MathRenderer from '../../common/MathRenderer';
import { audioSynth } from '../../../utils/audioSynth';

export const PizzaSlicerLesson = () => {
  const [slices, setSlices] = useState(8);
  const pizzaRadius = 15; // cm

  const sliceAngle = 360 / slices;
  const totalArea = Math.PI * pizzaRadius * pizzaRadius;
  const sliceArea = totalArea / slices;
  const arcLength = (sliceAngle / 360) * (2 * Math.PI * pizzaRadius);

  return (
    <div className="w-full space-y-4">
      {/* Pizza Graphic */}
      <div className="relative aspect-square w-full max-w-sm mx-auto bg-amber-950 rounded-3xl p-4 overflow-hidden border-4 border-amber-800 shadow-inner flex items-center justify-center">
        <div className="w-56 h-56 rounded-full bg-amber-500 border-8 border-amber-700 relative flex items-center justify-center shadow-lg">
          {/* Slice Lines */}
          {[...Array(slices)].map((_, i) => (
            <div
              key={i}
              className="absolute w-full h-0.5 bg-amber-900/60"
              style={{ transform: `rotate(${i * (180 / (slices / 2))}deg)` }}
            />
          ))}
          <div className="w-10 h-10 rounded-full bg-red-600 text-white font-bold text-xs flex items-center justify-center shadow-md">
            🍕
          </div>
        </div>
      </div>

      {/* Slice Controls & Sector Metrics */}
      <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-3 max-w-xl mx-auto">
        <div className="flex justify-between text-xs font-extrabold text-amber-950">
          <span>Number of Equal Slices: {slices} Slices</span>
          <span>Central Angle θ: <span className="text-brand-600 font-mono">{sliceAngle.toFixed(1)}°</span></span>
        </div>

        <input
          type="range" min="2" max="16" step="2" value={slices}
          onChange={(e) => { setSlices(parseInt(e.target.value)); audioSynth.playClick(); }}
          className="w-full accent-amber-600"
        />

        <div className="grid grid-cols-2 gap-3 font-mono text-xs text-center font-bold">
          <div className="p-3 bg-white rounded-xl border border-amber-300">
            Slice Surface Area = <span className="text-brand-600 font-extrabold">{sliceArea.toFixed(1)} cm²</span>
          </div>
          <div className="p-3 bg-white rounded-xl border border-amber-300">
            Crust Arc Length = <span className="text-emerald-600 font-extrabold">{arcLength.toFixed(1)} cm</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PizzaSlicerLesson;
