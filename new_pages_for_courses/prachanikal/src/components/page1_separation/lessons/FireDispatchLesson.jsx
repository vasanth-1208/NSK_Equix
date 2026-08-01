import React, { useState } from 'react';
import { Building2, ShieldAlert, CheckCircle2, AlertTriangle } from 'lucide-react';
import { audioSynth } from '../../../utils/audioSynth';

export const FireDispatchLesson = () => {
  const [callPos, setCallPos] = useState({ x: 4, y: 5 });
  const [selectedStation, setSelectedStation] = useState(null);

  const stations = [
    { id: 1, name: 'Station 1 (North)', x: 2, y: 8, color: '#2563eb', icon: '🚒' },
    { id: 2, name: 'Station 2 (East)', x: 8, y: 4, color: '#10b981', icon: '🚒' },
    { id: 3, name: 'Station 3 (South)', x: -2, y: -2, color: '#8b5cf6', icon: '🚒' }
  ];

  const distances = stations.map(s => ({
    ...s,
    dist: Math.hypot(s.x - callPos.x, s.y - callPos.y)
  }));

  const nearestStation = distances.reduce((min, s) => s.dist < min.dist ? s : min, distances[0]);

  const handleDispatch = (station) => {
    setSelectedStation(station);
    if (station.id === nearestStation.id) {
      audioSynth.playSuccess();
    } else {
      audioSynth.playError();
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Section Header */}
      <div>
        <div className="inline-flex items-center space-x-2 bg-rose-100 text-rose-900 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
          <ShieldAlert className="w-4 h-4 text-rose-600 animate-pulse" />
          <span>City Emergency Map</span>
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900">
          Fire Station Emergency Dispatch
        </h3>
        <p className="text-xs text-slate-500">
          A 911 emergency call comes in at location ({callPos.x}, {callPos.y}). Dispatchers automatically compute vector distances to dispatch the nearest fire engine!
        </p>
      </div>

      {/* Illustrated City Scene (No Graph Grid) */}
      <div className="relative aspect-video w-full max-w-md mx-auto bg-slate-900 rounded-3xl p-4 overflow-hidden border-4 border-slate-800 shadow-xl flex items-center justify-center">
        {/* City Road Network Background */}
        <div className="absolute inset-x-0 top-1/2 h-8 bg-slate-700 -translate-y-1/2" />
        <div className="absolute inset-y-0 left-1/2 w-8 bg-slate-700 -translate-x-1/2" />

        {/* City Buildings & Trees */}
        <div className="absolute top-4 left-6 text-2xl">🏢</div>
        <div className="absolute top-4 right-6 text-2xl">🏬</div>
        <div className="absolute bottom-4 left-6 text-2xl">🌳</div>
        <div className="absolute bottom-4 right-6 text-2xl">🏠</div>

        {/* Fire Stations */}
        {stations.map(s => (
          <div
            key={s.id}
            className="absolute -ml-4 -mt-4 flex flex-col items-center"
            style={{ left: `${((s.x + 4) / 12) * 100}%`, top: `${((10 - s.y) / 12) * 100}%` }}
          >
            <div className="w-8 h-8 rounded-full bg-rose-600 text-white font-bold text-xs flex items-center justify-center shadow-lg border-2 border-white">
              🚒
            </div>
            <span className="text-[9px] font-extrabold bg-slate-900 text-white px-1.5 py-0.5 rounded mt-0.5">
              {s.name}
            </span>
          </div>
        ))}

        {/* 911 Call Pin */}
        <div
          className="absolute w-8 h-8 -ml-4 -mt-4 bg-rose-600 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow-glow animate-ping"
          style={{ left: `${((callPos.x + 4) / 12) * 100}%`, top: `${((10 - callPos.y) / 12) * 100}%` }}
        />
        <div
          className="absolute text-[11px] font-extrabold bg-rose-600 text-white px-2 py-0.5 rounded-md shadow-md pointer-events-none transform -translate-x-1/2 -translate-y-8"
          style={{ left: `${((callPos.x + 4) / 12) * 100}%`, top: `${((10 - callPos.y) / 12) * 100}%` }}
        >
          🚨 911 Call
        </div>
      </div>

      {/* Incident Sliders */}
      <div className="p-4 bg-rose-50 rounded-2xl border border-rose-200 space-y-3 max-w-xl mx-auto">
        <div className="flex justify-between text-xs font-extrabold text-rose-950">
          <span>Incident Location X: {callPos.x}</span>
          <span>Incident Location Y: {callPos.y}</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input type="range" min="-2" max="7" value={callPos.x} onChange={(e) => { setCallPos({ ...callPos, x: parseInt(e.target.value) }); setSelectedStation(null); audioSynth.playClick(); }} className="accent-rose-600" />
          <input type="range" min="-2" max="7" value={callPos.y} onChange={(e) => { setCallPos({ ...callPos, y: parseInt(e.target.value) }); setSelectedStation(null); audioSynth.playClick(); }} className="accent-rose-600" />
        </div>
      </div>

      {/* Station Selection Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto">
        {distances.map(s => {
          const isNearest = s.id === nearestStation.id;
          const isSelected = selectedStation?.id === s.id;

          return (
            <button
              key={s.id}
              onClick={() => handleDispatch(s)}
              className={`p-4 rounded-2xl border-2 text-left transition ${
                isSelected
                  ? isNearest
                    ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-300'
                    : 'bg-rose-50 border-rose-500 ring-2 ring-rose-300'
                  : 'bg-slate-50 border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xl">🚒</span>
                {isNearest && <span className="text-[9px] bg-emerald-600 text-white font-extrabold px-2 py-0.5 rounded-full">NEAREST</span>}
              </div>
              <div className="font-bold text-xs text-slate-900 mt-2">{s.name}</div>
              <div className="font-mono text-sm font-black text-rose-600 mt-0.5">{s.dist.toFixed(1)} miles</div>
              <div className="text-[10px] text-slate-500 font-bold mt-1">
                Est Response: {(s.dist * 1.5).toFixed(1)} mins
              </div>
            </button>
          );
        })}
      </div>

    </div>
  );
};

export default FireDispatchLesson;
