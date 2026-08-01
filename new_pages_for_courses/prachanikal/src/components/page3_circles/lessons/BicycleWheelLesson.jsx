import React, { useState } from 'react';
import { Compass, Sparkles, RefreshCw } from 'lucide-react';
import { audioSynth } from '../../../utils/audioSynth';

export const BicycleWheelLesson = () => {
  const [rotations, setRotations] = useState(1);
  const tireRadius = 35; // cm (standard 70cm bicycle wheel)

  const tireCircumference = 2 * Math.PI * tireRadius; // ~219.9 cm
  const totalGroundDistance = (rotations * tireCircumference) / 100; // meters

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 bg-brand-100 text-brand-700 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
          <Compass className="w-4 h-4 text-brand-600" />
          <span>Rolling Bicycle Tire Simulator</span>
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900">
          Bicycle Tire Rotation & Distance (C = 2πr)
        </h3>
        <p className="text-xs text-slate-500">
          Adjust the number of wheel rotations N to see how unrolling tire circumference 2πr calculates total ground distance!
        </p>
      </div>

      {/* Wheel Graphic */}
      <div className="relative aspect-video w-full max-w-md mx-auto bg-slate-900 rounded-3xl p-4 overflow-hidden border-4 border-slate-800 shadow-xl flex items-center justify-center">
        {/* Ground Line */}
        <div className="absolute left-4 right-4 bottom-8 h-2 bg-amber-500 rounded-full" />

        {/* Bicycle Wheel Tire */}
        <div
          className="w-36 h-36 rounded-full border-8 border-slate-400 relative flex items-center justify-center transition-all duration-700 shadow-lg"
          style={{ transform: `rotate(${rotations * 360}deg)` }}
        >
          {/* Spokes */}
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-full h-0.5 bg-slate-500"
              style={{ transform: `rotate(${i * 30}deg)` }}
            />
          ))}
          {/* Valve Stem Marker */}
          <div className="absolute top-1 w-3 h-3 bg-red-500 rounded-full z-10" />
          <div className="w-6 h-6 rounded-full bg-white border-2 border-slate-900 z-10" />
        </div>
      </div>

      {/* Sliders & Calculation */}
      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 max-w-xl mx-auto">
        <div className="flex justify-between text-xs font-extrabold text-slate-800">
          <span>Wheel Rotations (N): {rotations} full turns</span>
          <span>Tire Radius r = 35 cm</span>
        </div>

        <input
          type="range" min="1" max="10" value={rotations}
          onChange={(e) => { setRotations(parseInt(e.target.value)); audioSynth.playClick(); }}
          className="w-full accent-brand-600"
        />

        <div className="p-3 bg-white rounded-xl border border-slate-200 font-mono text-xs text-center font-bold text-slate-800 space-y-1">
          <div>Single Turn Circumference C = 2π(35) ≈ <span className="text-brand-600 font-extrabold">2.20 meters</span></div>
          <div>Total Distance d = N × C = {rotations} × 2.20m = <span className="text-emerald-600 text-sm font-extrabold">{totalGroundDistance.toFixed(2)} meters</span></div>
        </div>
      </div>

    </div>
  );
};

export default BicycleWheelLesson;
