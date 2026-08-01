import React, { useState } from 'react';
import { Globe, AlertTriangle, ShieldCheck, RefreshCw } from 'lucide-react';
import { audioSynth } from '../../../utils/audioSynth';

export const SpaceSatelliteLesson = () => {
  const earthRadius = 6371; // km
  const [altitude, setAltitude] = useState(20200); // km (GPS Orbit)

  const totalRadialDistance = earthRadius + altitude;
  const isCollisionRisk = altitude < 300; // Low Earth Orbit collision risk zone

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 bg-indigo-100 text-indigo-900 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
          <Globe className="w-4 h-4 text-indigo-700 animate-pulse" />
          <span>Space Satellite Orbital Simulator</span>
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900">
          Satellite Orbit & Core Separation Radius
        </h3>
        <p className="text-xs text-slate-500">
          A GPS satellite orbiting Earth at altitude h has total radial distance from Earth's core equal to Earth's radius R (6,371 km) plus altitude h!
        </p>
      </div>

      {/* Orbit Graphic */}
      <div className="relative aspect-square w-full max-w-sm mx-auto bg-slate-950 rounded-3xl p-4 overflow-hidden border-4 border-slate-800 shadow-inner flex items-center justify-center">
        {/* Starry Space Background */}
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

        {/* Earth */}
        <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-blue-700 via-sky-500 to-emerald-400 border-2 border-white/40 relative flex items-center justify-center shadow-glow z-10">
          <span className="text-2xl">🌍</span>
          <span className="absolute text-[9px] font-extrabold text-white bg-slate-900/80 px-1.5 py-0.5 rounded">R=6,371km</span>
        </div>

        {/* Orbital Path Ring */}
        <div
          className={`absolute rounded-full border-2 border-dashed transition-all duration-300 ${
            isCollisionRisk ? 'border-rose-500 bg-rose-500/10' : 'border-amber-400/70'
          }`}
          style={{ width: `${Math.min(95, 35 + (altitude / 25000) * 55)}%`, height: `${Math.min(95, 35 + (altitude / 25000) * 55)}%` }}
        >
          {/* Satellite */}
          <div className="absolute -top-3 left-1/2 -ml-3 text-lg animate-spin" style={{ animationDuration: '12s' }}>
            🛰️
          </div>
        </div>
      </div>

      {/* Altitude Slider */}
      <div className="p-4 bg-slate-900 text-white rounded-2xl space-y-4 max-w-xl mx-auto shadow-xl border border-slate-800">
        <div className="flex justify-between text-xs font-extrabold text-amber-300">
          <span>Satellite Altitude (h): {altitude.toLocaleString()} km</span>
          <span>Earth Radius (R): 6,371 km</span>
        </div>

        <input
          type="range" min="200" max="36000" step="500" value={altitude}
          onChange={(e) => { setAltitude(parseInt(e.target.value)); audioSynth.playClick(); }}
          className="w-full accent-amber-400"
        />

        <div className="p-3.5 bg-slate-950 rounded-xl font-mono text-xs text-center font-bold border border-slate-800 space-y-1">
          <div className="text-slate-400">Total Radial Separation from Core = Earth Radius (R) + Altitude (h)</div>
          <div className="text-sm font-extrabold text-amber-300">
            6,371 km + {altitude.toLocaleString()} km = <span className="text-emerald-400 text-base">{totalRadialDistance.toLocaleString()} km</span>
          </div>
        </div>

        {/* Live Safety Status Alert */}
        {isCollisionRisk ? (
          <div className="p-3 bg-rose-500/20 border border-rose-500/50 text-rose-300 rounded-xl text-xs font-extrabold flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 flex-shrink-0" />
            <span>⚠ COLLISION HAZARD: Altitude {altitude}km is too low! Risk of atmospheric reentry decay.</span>
          </div>
        ) : (
          <div className="p-3 bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 rounded-xl text-xs font-extrabold flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>✓ SAFE ORBITAL ALTITUDE: Satellite maintains stable trajectory at {totalRadialDistance.toLocaleString()} km core separation!</span>
          </div>
        )}
      </div>

    </div>
  );
};

export default SpaceSatelliteLesson;
