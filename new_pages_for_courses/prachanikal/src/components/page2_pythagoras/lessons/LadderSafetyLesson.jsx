import React, { useState } from 'react';
import { Shield, Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';
import MathRenderer from '../../common/MathRenderer';
import { audioSynth } from '../../../utils/audioSynth';

export const LadderSafetyLesson = () => {
  const ladderLength = 10; // meters (hypotenuse c)
  const [baseDistance, setBaseDistance] = useState(3); // distance from wall (leg b)

  // Height reached on wall leg a = sqrt(c^2 - b^2)
  const heightOnWall = Math.sqrt(Math.max(0, ladderLength * ladderLength - baseDistance * baseDistance));
  
  // OSHA 4:1 safety rule specifies base distance should be 1/4 of working height (base ~ 2.4m for 10m ladder)
  const isSafe = baseDistance >= 2 && baseDistance <= 3.5;

  return (
    <div className="w-full space-y-4">
      {/* Visual Building & Sliding Ladder Simulator */}
      <div className="relative aspect-video w-full max-w-md mx-auto bg-slate-900 rounded-3xl p-4 overflow-hidden border border-slate-800 shadow-inner flex items-center justify-center">
        {/* Building Wall (Vertical) */}
        <div className="absolute left-16 top-6 bottom-8 w-24 bg-slate-800 border-r-4 border-slate-700 rounded-tl-xl flex flex-col justify-around p-2">
          <div className="w-8 h-8 bg-sky-400/20 border border-sky-400 rounded-md" />
          <div className="w-8 h-8 bg-sky-400/20 border border-sky-400 rounded-md" />
          <div className="w-8 h-8 bg-sky-400/20 border border-sky-400 rounded-md" />
        </div>

        {/* Ground Floor (Horizontal) */}
        <div className="absolute left-4 right-4 bottom-8 h-3 bg-slate-700 rounded-full" />

        {/* Sliding Ladder Line */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <line
            x1={120 + baseDistance * 25}
            y1={240}
            x2={120}
            y2={240 - heightOnWall * 20}
            stroke={isSafe ? '#10b981' : '#f43f5e'}
            strokeWidth="6"
            strokeDasharray="6 4"
          />
        </svg>

        <div className="absolute top-3 right-3 text-xs font-mono font-bold text-amber-300">
          Ladder length c = 10m
        </div>
      </div>

      {/* Base Slider */}
      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 max-w-xl mx-auto">
        <div className="flex justify-between text-xs font-extrabold text-slate-800">
          <span>Ladder Base Distance (b): {baseDistance} meters</span>
          <span>Wall Height (a): <span className="text-brand-600 font-mono">{heightOnWall.toFixed(2)} m</span></span>
        </div>
        <input
          type="range" min="1" max="8" value={baseDistance}
          onChange={(e) => { setBaseDistance(parseInt(e.target.value)); audioSynth.playClick(); }}
          className="w-full accent-brand-600"
        />

        {/* Live Safety Status Alert */}
        {isSafe ? (
          <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-900 rounded-xl text-xs font-extrabold flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>✓ SAFE LADDER ANGLE (75°): Base distance {baseDistance}m complies with OSHA 4:1 safety standard!</span>
          </div>
        ) : (
          <div className="p-3 bg-rose-100 border border-rose-300 text-rose-900 rounded-xl text-xs font-extrabold flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0" />
            <span>⚠ TIP HAZARD: Base distance {baseDistance}m is {baseDistance > 3.5 ? 'too far out (ladder slippage risk)' : 'too steep (backwards tipping risk)'}!</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default LadderSafetyLesson;
