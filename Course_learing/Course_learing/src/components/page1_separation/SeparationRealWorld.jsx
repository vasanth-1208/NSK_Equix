import React, { useState } from 'react';
import { MapPin, Navigation, Compass, ShieldAlert, Award, School, Building2, Anchor } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

export const SeparationRealWorld = () => {
  const [activeTab, setActiveTab] = useState('map');

  // Simulator 1: Google Maps Finder State
  const [userPos, setUserPos] = useState({ x: 2, y: 3 });
  const schoolPos = { x: 7, y: 8, name: "City High School" };
  const hospitalPos = { x: -5, y: -4, name: "Central Emergency Care" };

  const distToSchool = Math.hypot(schoolPos.x - userPos.x, schoolPos.y - userPos.y);
  const distToHospital = Math.hypot(hospitalPos.x - userPos.x, hospitalPos.y - userPos.y);

  // Simulator 2: Drone Flight Path
  const [droneTarget, setDroneTarget] = useState({ x: 6, y: 4 });
  const droneHome = { x: -6, y: -4 };
  const droneDist = Math.hypot(droneTarget.x - droneHome.x, droneTarget.y - droneHome.y);

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 my-6">
      
      {/* Header & Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h3 className="font-extrabold text-lg text-slate-900 flex items-center space-x-2">
            <span>Real-World Distance Applications</span>
            <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">
              Interactive Simulators
            </span>
          </h3>
          <p className="text-xs text-slate-500">See how GPS, drones, and navigation algorithms measure separation</p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center space-x-2 bg-slate-100 p-1.5 rounded-2xl">
          <button
            onClick={() => { setActiveTab('map'); audioSynth.playClick(); }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              activeTab === 'map' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-600 hover:text-brand-600'
            }`}
          >
            🗺️ City GPS Map
          </button>
          <button
            onClick={() => { setActiveTab('drone'); audioSynth.playClick(); }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              activeTab === 'drone' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-600 hover:text-brand-600'
            }`}
          >
            🛸 Drone Pathfinder
          </button>
          <button
            onClick={() => { setActiveTab('treasure'); audioSynth.playClick(); }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              activeTab === 'treasure' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-600 hover:text-brand-600'
            }`}
          >
            🏴‍☠️ Treasure Hunt
          </button>
        </div>
      </div>

      {/* Tab 1: City GPS Map Simulator */}
      {activeTab === 'map' && (
        <div className="space-y-4 pt-4">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            
            {/* Map Canvas Visualizer */}
            <div className="relative w-full max-w-md aspect-square bg-slate-900 rounded-3xl p-4 overflow-hidden border border-slate-800 shadow-inner flex items-center justify-center">
              
              {/* Map grid lines */}
              <div className="absolute inset-0 bg-dot-grid opacity-30" />

              {/* User Position Pin */}
              <div 
                className="absolute w-8 h-8 -ml-4 -mt-4 bg-brand-600 rounded-full border-2 border-white flex items-center justify-center text-white font-bold text-xs shadow-glow transition-all duration-300 animate-pulse"
                style={{
                  left: `${((userPos.x + 10) / 20) * 100}%`,
                  top: `${((10 - userPos.y) / 20) * 100}%`
                }}
              >
                📍
              </div>

              {/* School Building Pin */}
              <div 
                className="absolute w-9 h-9 -ml-4.5 -mt-4.5 bg-emerald-600 rounded-2xl border-2 border-white flex items-center justify-center text-white font-bold text-xs shadow-md"
                style={{
                  left: `${((schoolPos.x + 10) / 20) * 100}%`,
                  top: `${((10 - schoolPos.y) / 20) * 100}%`
                }}
              >
                🏫
              </div>

              {/* Hospital Building Pin */}
              <div 
                className="absolute w-9 h-9 -ml-4.5 -mt-4.5 bg-rose-600 rounded-2xl border-2 border-white flex items-center justify-center text-white font-bold text-xs shadow-md"
                style={{
                  left: `${((hospitalPos.x + 10) / 20) * 100}%`,
                  top: `${((10 - hospitalPos.y) / 20) * 100}%`
                }}
              >
                🏥
              </div>

            </div>

            {/* Controls & Metrics */}
            <div className="flex-1 space-y-4">
              <div className="p-4 bg-brand-50 rounded-2xl border border-brand-200">
                <h4 className="font-bold text-sm text-brand-900">Adjust Your Location</h4>
                <p className="text-xs text-brand-700 mb-3">Move slider to simulate GPS location updates in the city grid.</p>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700">GPS East/West (X): {userPos.x}</label>
                    <input
                      type="range"
                      min="-8"
                      max="8"
                      value={userPos.x}
                      onChange={(e) => { setUserPos({ ...userPos, x: parseInt(e.target.value) }); audioSynth.playClick(); }}
                      className="w-full accent-brand-600"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700">GPS North/South (Y): {userPos.y}</label>
                    <input
                      type="range"
                      min="-8"
                      max="8"
                      value={userPos.y}
                      onChange={(e) => { setUserPos({ ...userPos, y: parseInt(e.target.value) }); audioSynth.playClick(); }}
                      className="w-full accent-brand-600"
                    />
                  </div>
                </div>
              </div>

              {/* Distance Comparison */}
              <div className="grid grid-cols-2 gap-3">
                <div className={`p-4 rounded-2xl border ${
                  distToSchool < distToHospital ? 'bg-emerald-50 border-emerald-300 ring-2 ring-emerald-500' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center space-x-2 text-emerald-800 font-bold text-xs">
                    <School className="w-4 h-4 text-emerald-600" />
                    <span>Nearest School</span>
                  </div>
                  <div className="mt-2 text-lg font-black text-slate-900">
                    {distToSchool.toFixed(2)} km
                  </div>
                  {distToSchool < distToHospital && (
                    <span className="text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-full mt-1 inline-block">
                      CLOSEST FACILITY
                    </span>
                  )}
                </div>

                <div className={`p-4 rounded-2xl border ${
                  distToHospital < distToSchool ? 'bg-rose-50 border-rose-300 ring-2 ring-rose-500' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center space-x-2 text-rose-800 font-bold text-xs">
                    <Building2 className="w-4 h-4 text-rose-600" />
                    <span>Nearest Hospital</span>
                  </div>
                  <div className="mt-2 text-lg font-black text-slate-900">
                    {distToHospital.toFixed(2)} km
                  </div>
                  {distToHospital < distToSchool && (
                    <span className="text-[10px] font-bold bg-rose-600 text-white px-2 py-0.5 rounded-full mt-1 inline-block">
                      CLOSEST FACILITY
                    </span>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Tab 2: Drone Pathfinder */}
      {activeTab === 'drone' && (
        <div className="space-y-4 pt-4">
          <div className="p-4 bg-slate-900 rounded-3xl text-white">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <span className="text-xl">🛸</span>
                <h4 className="font-extrabold text-base">Autonomous Drone Pathing</h4>
              </div>
              <span className="text-xs bg-sky-500/20 text-sky-300 font-mono px-3 py-1 rounded-full border border-sky-400/30">
                Direct Line Flight
              </span>
            </div>

            <p className="text-xs text-slate-300 mb-4">
              Drones fly in a direct Euclidean line straight through airspace: <span className="font-mono text-sky-400 font-bold">d = √((x₂-x₁)² + (y₂-y₁)²)</span>. Ground delivery vehicles must take the Manhattan street grid distance: <span className="font-mono text-pink-400 font-bold">d = |Δx| + |Δy|</span>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700">
                <span className="text-xs font-bold text-sky-400 block mb-1">🛸 Drone Direct Flight Distance</span>
                <span className="text-2xl font-black text-white">{droneDist.toFixed(2)} miles</span>
                <p className="text-[11px] text-slate-400 mt-1">Saves ~30% time flying over obstacles!</p>
              </div>

              <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700">
                <span className="text-xs font-bold text-pink-400 block mb-1">🚗 Ground Car Grid Distance</span>
                <span className="text-2xl font-black text-white">
                  {(Math.abs(droneTarget.x - droneHome.x) + Math.abs(droneTarget.y - droneHome.y)).toFixed(1)} miles
                </span>
                <p className="text-[11px] text-slate-400 mt-1">Bound to horizontal and vertical street turns.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Treasure Hunt */}
      {activeTab === 'treasure' && (
        <div className="space-y-4 pt-4 text-center">
          <div className="p-6 bg-amber-50 rounded-3xl border border-amber-200 max-w-lg mx-auto">
            <span className="text-4xl">🏴‍☠️</span>
            <h4 className="font-extrabold text-lg text-amber-900 mt-2">Pirate Island Treasure Radar</h4>
            <p className="text-xs text-amber-800 my-2">
              The pirate map reveals: "The chest lies exactly 5.0 nautical miles from Dead Man's Rock at (0,0)."
            </p>
            <div className="p-3 bg-white rounded-2xl border border-amber-300 font-mono text-xs font-bold text-slate-800">
              Satisfying Equation: x² + y² = 5² = 25
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default SeparationRealWorld;
