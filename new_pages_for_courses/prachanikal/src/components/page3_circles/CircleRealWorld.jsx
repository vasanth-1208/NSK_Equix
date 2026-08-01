import React, { useState, useEffect } from 'react';
import { Compass, RotateCw, Sparkles, Disc, PieChart } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

export const CircleRealWorld = () => {
  const [activeTab, setActiveTab] = useState('ferris');

  // Simulator 1: Ferris Wheel Angle Simulation
  const [wheelAngle, setWheelAngle] = useState(0);
  const [isRotating, setIsRotating] = useState(true);
  const ferrisRadius = 30; // meters
  const hubCenter = { x: 0, y: 35 };

  useEffect(() => {
    let animId;
    if (isRotating) {
      const loop = () => {
        setWheelAngle(prev => (prev + 0.02) % (Math.PI * 2));
        animId = requestAnimationFrame(loop);
      };
      animId = requestAnimationFrame(loop);
    }
    return () => cancelAnimationFrame(animId);
  }, [isRotating]);

  // Cabin Seat Position
  const cabinX = hubCenter.x + ferrisRadius * Math.cos(wheelAngle);
  const cabinY = hubCenter.y + ferrisRadius * Math.sin(wheelAngle);

  // Simulator 2: Satellite Orbit
  const [orbitAltitude, setOrbitAltitude] = useState(400); // km above Earth
  const earthRadius = 6371; // km
  const totalOrbitRadius = earthRadius + orbitAltitude;
  const orbitCircumference = 2 * Math.PI * totalOrbitRadius;

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 my-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h3 className="font-extrabold text-lg text-slate-900 flex items-center space-x-2">
            <span>Real-World Circle Applications</span>
            <span className="text-xs bg-indigo-100 text-indigo-800 px-2.5 py-0.5 rounded-full font-bold">
              Parametric Physics & Engineering
            </span>
          </h3>
          <p className="text-xs text-slate-500">Ferris wheel seat trajectories, satellite orbits & circular arc geometry</p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-100 p-1.5 rounded-2xl">
          <button
            onClick={() => { setActiveTab('ferris'); audioSynth.playClick(); }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              activeTab === 'ferris' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-600 hover:text-brand-600'
            }`}
          >
            🎡 Ferris Wheel
          </button>

          <button
            onClick={() => { setActiveTab('orbit'); audioSynth.playClick(); }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              activeTab === 'orbit' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-600 hover:text-brand-600'
            }`}
          >
            🛰️ Satellite Orbit
          </button>
        </div>
      </div>

      {/* Tab 1: Ferris Wheel */}
      {activeTab === 'ferris' && (
        <div className="pt-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            
            {/* Ferris Wheel Graphic */}
            <div className="relative aspect-square w-full max-w-xs mx-auto bg-slate-900 rounded-3xl p-4 overflow-hidden border border-slate-800 shadow-inner flex items-center justify-center">
              
              {/* Outer wheel ring */}
              <div className="w-56 h-56 rounded-full border-4 border-brand-500/60 flex items-center justify-center relative">
                
                {/* Central hub */}
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-xs text-slate-900 z-10 shadow-glow">
                  🎯
                </div>

                {/* Rotating Cabin Seat */}
                <div
                  className="absolute w-8 h-8 rounded-xl bg-pink-500 text-white font-bold text-xs flex items-center justify-center shadow-lg transform -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${50 + 42 * Math.cos(wheelAngle)}%`,
                    top: `${50 + 42 * Math.sin(wheelAngle)}%`
                  }}
                >
                  🥨
                </div>
              </div>
            </div>

            {/* Calculations & Controls */}
            <div className="space-y-4">
              <div className="p-4 bg-brand-50 rounded-2xl border border-brand-200">
                <h4 className="font-bold text-sm text-brand-900">Parametric Seat Position</h4>
                <p className="text-xs text-brand-700 mt-1">
                  As the wheel rotates, seat coordinates follow:
                </p>
                <div className="font-mono text-xs font-bold text-slate-800 mt-2 space-y-1">
                  <div>x = h + r · cos(θ) = <span className="text-brand-600">{cabinX.toFixed(1)} m</span></div>
                  <div>y = k + r · sin(θ) = <span className="text-pink-600">{cabinY.toFixed(1)} m</span></div>
                </div>
              </div>

              <button
                onClick={() => { setIsRotating(!isRotating); audioSynth.playClick(); }}
                className="w-full py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs rounded-2xl shadow-md transition"
              >
                {isRotating ? 'Pause Ferris Wheel Rotation' : 'Resume Rotation 🎡'}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Tab 2: Satellite Orbit */}
      {activeTab === 'orbit' && (
        <div className="pt-4 space-y-4 text-center">
          <div className="p-6 bg-slate-900 text-white rounded-3xl max-w-xl mx-auto space-y-4 shadow-lg">
            <span className="text-4xl">🛰️</span>
            <h4 className="font-extrabold text-lg">ISS Satellite Orbit Path</h4>
            <p className="text-xs text-slate-300">
              The International Space Station orbits Earth in a circular trajectory at altitude <span className="font-bold text-sky-400">{orbitAltitude} km</span> above Earth's surface!
            </p>

            <div className="text-left bg-slate-800 p-4 rounded-2xl space-y-2">
              <label className="text-xs font-bold text-slate-400">Orbit Altitude (km): {orbitAltitude} km</label>
              <input
                type="range"
                min="200"
                max="2000"
                step="50"
                value={orbitAltitude}
                onChange={(e) => setOrbitAltitude(parseInt(e.target.value))}
                className="w-full accent-sky-400"
              />
            </div>

            <div className="p-4 bg-brand-600 rounded-2xl font-mono text-sm font-extrabold text-white shadow-glow space-y-1">
              <div>Total Orbit Radius r = {earthRadius} + {orbitAltitude} = {totalOrbitRadius} km</div>
              <div className="text-amber-300 text-base">Orbit Distance C = 2πr = {orbitCircumference.toLocaleString('en-US', { maximumFractionDigits: 0 })} km per lap!</div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default CircleRealWorld;
