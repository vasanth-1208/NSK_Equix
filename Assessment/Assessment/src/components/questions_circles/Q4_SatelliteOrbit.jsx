import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { Globe, RefreshCw } from 'lucide-react';

export function Q4_SatelliteOrbit({ onStateChange, state, soundEnabled = false }) {
  const [orbitRadius, setOrbitRadius] = useState(state?.orbitRadius || 6);
  const [inputCirc, setInputCirc] = useState(state?.inputCirc || '');

  const targetRadius = 10;
  const expectedCirc = 62.8;

  const handleRadiusChange = (val) => {
    if (soundEnabled) soundEffects.playSnap();
    setOrbitRadius(val);
    checkCorrectness(val, inputCirc);
  };

  const handleCircChange = (val) => {
    setInputCirc(val);
    checkCorrectness(orbitRadius, val);
  };

  const checkCorrectness = (r, circVal) => {
    const isCorrect = r === targetRadius && Math.abs(Number(circVal) - expectedCirc) <= 0.5;
    onStateChange({ orbitRadius: r, inputCirc: circVal }, isCorrect);
  };

  const handleReset = () => {
    setOrbitRadius(6);
    setInputCirc('');
    onStateChange({ orbitRadius: 6, inputCirc: '' }, false);
  };

  const svgR = orbitRadius * 10 + 20;

  return (
    <div className="flex flex-col items-center gap-6 py-2">
      <div className="text-center font-mono text-sm font-bold text-slate-800 bg-white px-5 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2">
        <Globe className="w-4 h-4 text-blue-600 animate-spin" />
        <span>Target: Drag Satellite to Orbital Radius <span className="text-blue-600">r = 10</span> & Calculate Circumference C = 2πr</span>
      </div>

      <div className="w-full max-w-xl grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Animated Earth Space Canvas */}
        <div className="w-full h-64 bg-slate-900 rounded-2xl border border-slate-800 shadow-xl flex items-center justify-center relative overflow-hidden select-none">
          <svg width="260" height="260" className="overflow-visible">
            {/* Orbital Path Line */}
            <circle cx="130" cy="130" r={svgR} fill="none" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="2" strokeDasharray="4 3" />

            {/* Earth Sphere Center */}
            <circle cx="130" cy="130" r="30" fill="#2563eb" />
            <circle cx="120" cy="120" r="10" fill="#10b981" />
            <circle cx="140" cy="140" r="8" fill="#10b981" />

            {/* Orbiting Satellite Marker */}
            <g>
              <animateTransform
                attributeName="transform"
                type="rotate"
                from={`0 130 130`}
                to={`360 130 130`}
                dur="8s"
                repeatCount="indefinite"
              />
              <circle cx={130 + svgR} cy="130" r="6" fill="#06b6d4" stroke="#ffffff" strokeWidth="2" />
              <text x={130 + svgR} y="118" fontSize="12" fill="#38bdf8" textAnchor="middle">
                🛰️
              </text>
            </g>
          </svg>
        </div>

        {/* Orbit Specs & Formula Controls */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Orbital Mechanics</h4>

          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Orbital Radius (r):</span>
              <span className="font-mono text-blue-600">{orbitRadius} units</span>
            </div>
            <input
              type="range"
              min={4}
              max={11}
              value={orbitRadius}
              onChange={(e) => handleRadiusChange(Number(e.target.value))}
              className="h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div className="text-xs font-mono text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-1">
            <div>Diameter D = 2r = {orbitRadius * 2} units</div>
            <div>Formula: <span className="font-bold text-slate-900">C = 2 × π × r</span></div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700">Orbit Length C (units):</label>
            <input
              type="number"
              step="0.1"
              placeholder="e.g. 62.8"
              value={inputCirc}
              onChange={(e) => handleCircChange(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono text-sm font-bold focus:border-blue-500 focus:outline-none"
            />
          </div>

          <button onClick={handleReset} className="btn-outline text-xs mt-1 text-slate-500">
            <RefreshCw className="w-3.5 h-3.5" /> Reset Satellite
          </button>
        </div>
      </div>
    </div>
  );
}

