import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { Navigation, MapPin, RefreshCw } from 'lucide-react';

export function Q9_CityDistanceChallenge({ onStateChange, state, soundEnabled = false }) {
  const [selectedPath, setSelectedPath] = useState(state?.selectedPath || ['school']);

  const locations = [
    { id: 'school', name: 'School 🏫', cx: 60, cy: 60 },
    { id: 'park', name: 'Park 🌳', cx: 260, cy: 60 },
    { id: 'hospital', name: 'Hospital 🏥', cx: 60, cy: 220 },
    { id: 'library', name: 'Library 📚', cx: 260, cy: 220 }
  ];

  const distances = {
    'school-park': 3,
    'park-school': 3,
    'school-hospital': 4,
    'hospital-school': 4,
    'park-library': 4,
    'library-park': 4,
    'hospital-library': 3,
    'library-hospital': 3
  };

  const handleNodeClick = (id) => {
    if (soundEnabled) soundEffects.playSnap();
    if (selectedPath.includes(id)) return;

    const newPath = [...selectedPath, id];
    setSelectedPath(newPath);

    // Calculate total path distance
    let totalDist = 0;
    for (let i = 0; i < newPath.length - 1; i++) {
      const key = `${newPath[i]}-${newPath[i+1]}`;
      totalDist += distances[key] || 99;
    }

    const reachesLibrary = newPath[newPath.length - 1] === 'library';
    const isCorrect = reachesLibrary && totalDist === 7;

    onStateChange({ selectedPath: newPath, totalDist }, isCorrect);
  };

  const handleReset = () => {
    setSelectedPath(['school']);
    onStateChange({ selectedPath: ['school'], totalDist: 0 }, false);
  };

  let currentDist = 0;
  for (let i = 0; i < selectedPath.length - 1; i++) {
    const key = `${selectedPath[i]}-${selectedPath[i+1]}`;
    currentDist += distances[key] || 0;
  }

  return (
    <div className="flex flex-col items-center gap-5 py-2">
      <div className="text-center font-mono text-sm font-bold text-slate-800 bg-white px-5 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2">
        <Navigation className="w-4 h-4 text-blue-600" />
        <span>Find Shortest Route: <span className="text-blue-600">School ➔ Library</span></span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Animated City SVG Map */}
        <div className="relative w-80 h-72 bg-slate-50 rounded-2xl p-4 border border-slate-200 shadow-md select-none">
          <svg width="320" height="280" className="overflow-visible">
            {/* Road Paths */}
            <line x1="60" y1="60" x2="260" y2="60" stroke="#cbd5e1" strokeWidth={6} strokeLinecap="round" />
            <text x="160" y="52" fontSize="10" fill="#64748b" textAnchor="middle" fontWeight="bold">3 km</text>

            <line x1="60" y1="60" x2="60" y2="220" stroke="#cbd5e1" strokeWidth={6} strokeLinecap="round" />
            <text x="48" y="140" fontSize="10" fill="#64748b" textAnchor="middle" fontWeight="bold">4 km</text>

            <line x1="260" y1="60" x2="260" y2="220" stroke="#cbd5e1" strokeWidth={6} strokeLinecap="round" />
            <text x="275" y="140" fontSize="10" fill="#64748b" textAnchor="middle" fontWeight="bold">4 km</text>

            <line x1="60" y1="220" x2="260" y2="220" stroke="#cbd5e1" strokeWidth={6} strokeLinecap="round" />
            <text x="160" y="235" fontSize="10" fill="#64748b" textAnchor="middle" fontWeight="bold">3 km</text>

            {/* Selected Route Highlights */}
            {selectedPath.map((nodeId, idx) => {
              if (idx === selectedPath.length - 1) return null;
              const n1 = locations.find(l => l.id === nodeId);
              const n2 = locations.find(l => l.id === selectedPath[idx + 1]);
              if (!n1 || !n2) return null;
              return (
                <line
                  key={idx}
                  x1={n1.cx}
                  y1={n1.cy}
                  x2={n2.cx}
                  y2={n2.cy}
                  stroke="#2563eb"
                  strokeWidth={6}
                  strokeLinecap="round"
                  className="animate-fade-in"
                />
              );
            })}

            {/* City Nodes */}
            {locations.map((loc) => {
              const isVisited = selectedPath.includes(loc.id);
              const isCurrent = selectedPath[selectedPath.length - 1] === loc.id;
              return (
                <g key={loc.id} onClick={() => handleNodeClick(loc.id)} className="cursor-pointer">
                  <circle
                    cx={loc.cx}
                    cy={loc.cy}
                    r={22}
                    fill={isVisited ? '#2563eb' : '#ffffff'}
                    stroke={isCurrent ? '#3b82f6' : '#cbd5e1'}
                    strokeWidth={isCurrent ? 4 : 2}
                    className="transition-all hover:scale-110"
                  />
                  <text
                    x={loc.cx}
                    y={loc.cy + 4}
                    fontSize="11"
                    fill={isVisited ? '#ffffff' : '#0f172a'}
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    {loc.name.split(' ')[0]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Route Stats Card */}
        <div className="w-full md:w-52 bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-3">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Route Tracker</h4>

          <div className="text-xs font-medium text-slate-600">
            Path: <span className="font-bold text-slate-900">{selectedPath.join(' ➔ ')}</span>
          </div>

          <div className="text-sm font-semibold text-slate-700">
            Total Distance: <span className="font-mono text-blue-600 font-extrabold text-base">{currentDist} km</span>
          </div>

          <button onClick={handleReset} className="btn-outline text-xs mt-2 text-slate-500">
            <RefreshCw className="w-3.5 h-3.5" /> Reset Route
          </button>
        </div>
      </div>
    </div>
  );
}

