import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { RefreshCw, Play, RotateCcw } from 'lucide-react';

export function Q6_FerrisWheel({ onStateChange, state, soundEnabled = false }) {
  const [rotationDeg, setRotationDeg] = useState(state?.rotationDeg || 0);
  const [inputDist, setInputDist] = useState(state?.inputDist || '');

  const wheelRadius = 15; // meters
  const expectedDistance = 94.2;

  const handleRotate = () => {
    if (soundEnabled) soundEffects.playSnap();
    const newDeg = rotationDeg + 360;
    setRotationDeg(newDeg);
    checkCorrectness(newDeg, inputDist);
  };

  const handleInputChange = (val) => {
    setInputDist(val);
    checkCorrectness(rotationDeg, val);
  };

  const checkCorrectness = (deg, distVal) => {
    const isCorrect = deg >= 360 && Math.abs(Number(distVal) - expectedDistance) <= 0.5;
    onStateChange({ rotationDeg: deg, inputDist: distVal }, isCorrect);
  };

  const handleReset = () => {
    setRotationDeg(0);
    setInputDist('');
    onStateChange({ rotationDeg: 0, inputDist: '' }, false);
  };

  return (
    <div className="flex flex-col items-center gap-6 py-2">
      <div className="text-center font-mono text-sm font-bold text-slate-800 bg-white px-5 py-2 rounded-xl border border-slate-200 shadow-sm">
        Ferris Wheel Specifications: <span className="text-blue-600 font-bold">Radius r = 15 m</span>. Rotate 360° & Calculate 1 Rotation Distance (C = 2πr).
      </div>

      <div className="w-full max-w-xl grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Animated Ferris Wheel Canvas */}
        <div className="w-full h-64 bg-slate-900 rounded-2xl border border-slate-800 shadow-xl flex items-center justify-center relative overflow-hidden select-none">
          <svg width="240" height="240" className="overflow-visible">
            {/* Rotating Wheel Group */}
            <g style={{ transform: `rotate(${rotationDeg}deg)`, transformOrigin: '120px 120px' }} className="transition-transform duration-1000 ease-in-out">
              {/* Outer Rim */}
              <circle cx="120" cy="120" r="80" fill="none" stroke="#3b82f6" strokeWidth="4" />

              {/* Spokes */}
              {Array.from({ length: 6 }).map((_, i) => {
                const a = i * 60 * (Math.PI / 180);
                return (
                  <line
                    key={i}
                    x1="120"
                    y1="120"
                    x2={120 + 80 * Math.cos(a)}
                    y2={120 + 80 * Math.sin(a)}
                    stroke="#60a5fa"
                    strokeWidth="2"
                  />
                );
              })}

              {/* Cabins */}
              {Array.from({ length: 6 }).map((_, i) => {
                const a = i * 60 * (Math.PI / 180);
                const cx = 120 + 80 * Math.cos(a);
                const cy = 120 + 80 * Math.sin(a);
                return (
                  <circle key={i} cx={cx} cy={cy} r="10" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
                );
              })}
            </g>

            {/* Central Hub Stand */}
            <circle cx="120" cy="120" r="12" fill="#1e3a8a" stroke="#ffffff" strokeWidth="2" />
            <line x1="120" y1="120" x2="80" y2="220" stroke="#475569" strokeWidth="5" />
            <line x1="120" y1="120" x2="160" y2="220" stroke="#475569" strokeWidth="5" />
          </svg>
        </div>

        {/* Controls & Math Calculation */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Rotation & Distance</h4>

          <button onClick={handleRotate} className="btn-primary justify-center text-xs">
            <RotateCcw className="w-4 h-4" />
            <span>Rotate 1 Full Turn (360°)</span>
          </button>

          <div className="text-xs font-mono text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-1">
            <div>Rotated: <span className="font-bold text-blue-600">{rotationDeg}°</span> ({Math.floor(rotationDeg / 360)} turns)</div>
            <div>Formula: <span className="font-bold text-slate-900">C = 2 × π × 15</span></div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700">Distance per Rotation (m):</label>
            <input
              type="number"
              step="0.1"
              placeholder="e.g. 94.2"
              value={inputDist}
              onChange={(e) => handleInputChange(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono text-sm font-bold focus:border-blue-500 focus:outline-none"
            />
          </div>

          <button onClick={handleReset} className="btn-outline text-xs mt-1 text-slate-500">
            <RefreshCw className="w-3.5 h-3.5" /> Reset Wheel
          </button>
        </div>
      </div>
    </div>
  );
}

