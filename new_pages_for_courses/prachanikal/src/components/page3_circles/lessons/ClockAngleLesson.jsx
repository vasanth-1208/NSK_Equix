import React, { useState } from 'react';
import { Clock, Sparkles } from 'lucide-react';
import MathRenderer from '../../common/MathRenderer';
import { audioSynth } from '../../../utils/audioSynth';

export const ClockAngleLesson = () => {
  const [hour, setHour] = useState(3); // 3 o'clock
  const clockRadius = 12; // cm hand length

  const angle = hour * 30; // 360 / 12 = 30 degrees per hour
  const arcLength = (angle / 360) * (2 * Math.PI * clockRadius);

  return (
    <div className="w-full space-y-4">
      {/* Clock Graphic */}
      <div className="relative aspect-square w-full max-w-sm mx-auto bg-slate-950 rounded-3xl p-4 overflow-hidden border-4 border-slate-800 shadow-inner flex items-center justify-center">
        <div className="w-56 h-56 rounded-full bg-slate-900 border-4 border-slate-700 relative flex items-center justify-center shadow-lg">
          {/* Hour tick marks */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-3 bg-slate-400"
              style={{ transform: `rotate(${i * 30}deg) translateY(-95px)` }}
            />
          ))}

          {/* Hour hand */}
          <div
            className="absolute w-2 h-16 bg-amber-400 rounded-full origin-bottom shadow-md"
            style={{ transform: `rotate(${angle}deg) translateY(-32px)` }}
          />

          <div className="w-5 h-5 rounded-full bg-white border-2 border-slate-900 z-10" />
        </div>
      </div>

      {/* Clock Controls */}
      <div className="p-4 bg-slate-900 text-white rounded-2xl space-y-3 max-w-xl mx-auto shadow-lg">
        <div className="flex justify-between text-xs font-extrabold text-amber-300">
          <span>Clock Hour Position: {hour}:00</span>
          <span>Central Angle θ: {angle}°</span>
        </div>

        <input
          type="range" min="1" max="12" value={hour}
          onChange={(e) => { setHour(parseInt(e.target.value)); audioSynth.playClick(); }}
          className="w-full accent-amber-400"
        />

        <div className="p-3 bg-slate-800 rounded-xl font-mono text-xs text-center font-bold text-emerald-400">
          Hand Tip Arc Length s = (θ/360) × 2πr = ({angle}/360) × 2π(12) = <span className="text-amber-300 text-sm font-extrabold">{arcLength.toFixed(1)} cm</span>
        </div>
      </div>
    </div>
  );
};

export default ClockAngleLesson;
