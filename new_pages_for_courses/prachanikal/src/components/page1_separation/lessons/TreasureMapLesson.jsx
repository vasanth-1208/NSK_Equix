import React, { useState } from 'react';
import { Compass, Sparkles, CheckCircle2, AlertCircle, Pickaxe } from 'lucide-react';
import { audioSynth } from '../../../utils/audioSynth';
import confetti from 'canvas-confetti';

export const TreasureMapLesson = () => {
  const targetX = 5;
  const targetY = 5;

  const [digX, setDigX] = useState(2);
  const [digY, setDigY] = useState(2);
  const [dugHoles, setDugHoles] = useState([]);
  const [lastDigResult, setLastDigResult] = useState(null);

  const currentDist = Math.hypot(targetX - digX, targetY - digY);
  const isFound = lastDigResult === 'gold';

  const handleDig = () => {
    const dist = Math.hypot(targetX - digX, targetY - digY);
    const result = dist === 0 ? 'gold' : 'empty';

    setDugHoles(prev => [...prev, { x: digX, y: digY, result, dist }]);
    setLastDigResult(result);

    if (result === 'gold') {
      audioSynth.playSuccess();
      confetti({ particleCount: 80, spread: 80 });
    } else {
      audioSynth.playError();
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Section Header */}
      <div>
        <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-900 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
          <Compass className="w-4 h-4 text-amber-700" />
          <span>Pirate Island Treasure Scene</span>
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900">
          Pirate Island Treasure Dig Simulator
        </h3>
        <p className="text-xs text-slate-500">
          The pirate captain's log reads: <span className="font-bold text-amber-800 font-mono">"The gold chest lies at coordinates (5, 5)."</span> Use your shovel to choose coordinates on the island and dig!
        </p>
      </div>

      {/* Illustrated Treasure Island Scene (No Graph Grid) */}
      <div className="relative aspect-square w-full max-w-md mx-auto bg-gradient-to-b from-sky-300 via-amber-100 to-amber-200 rounded-3xl p-4 overflow-hidden border-4 border-amber-800 shadow-xl flex items-center justify-center">
        
        {/* Palm Trees & Beach Background */}
        <div className="absolute top-4 left-4 text-3xl">🌴</div>
        <div className="absolute top-4 right-4 text-3xl">🌴</div>
        <div className="absolute bottom-4 left-4 text-3xl">🌊</div>
        <div className="absolute bottom-4 right-4 text-3xl">🏴‍☠️</div>

        {/* Dug Holes */}
        {dugHoles.map((hole, idx) => (
          <div
            key={idx}
            className="absolute -ml-4 -mt-4 flex items-center justify-center text-xl transition-all"
            style={{ left: `${(hole.x / 8) * 100}%`, top: `${((8 - hole.y) / 8) * 100}%` }}
          >
            {hole.result === 'gold' ? '💎' : '🕳️'}
          </div>
        ))}

        {/* Current Shovel Marker */}
        <div
          className="absolute w-10 h-10 -ml-5 -mt-5 bg-brand-600 rounded-full border-2 border-white flex items-center justify-center text-white text-lg shadow-glow z-20 transition-all duration-200"
          style={{ left: `${(digX / 8) * 100}%`, top: `${((8 - digY) / 8) * 100}%` }}
        >
          ⛏️
        </div>

        {/* Shovel Coordinates Label */}
        <div
          className="absolute text-[11px] font-extrabold bg-slate-900 text-white px-2 py-0.5 rounded-md shadow-md pointer-events-none transform -translate-x-1/2 -translate-y-8"
          style={{ left: `${(digX / 8) * 100}%`, top: `${((8 - digY) / 8) * 100}%` }}
        >
          Shovel ({digX}, {digY})
        </div>

      </div>

      {/* Shovel Controls */}
      <div className="p-4 bg-amber-50 rounded-2xl border-2 border-amber-200 space-y-4 max-w-xl mx-auto">
        <div className="flex justify-between text-xs font-extrabold text-amber-950">
          <span>Coordinate East (X): {digX}</span>
          <span>Coordinate North (Y): {digY}</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input
            type="range" min="0" max="8" value={digX}
            onChange={(e) => { setDigX(parseInt(e.target.value)); audioSynth.playClick(); }}
            className="accent-amber-600"
          />
          <input
            type="range" min="0" max="8" value={digY}
            onChange={(e) => { setDigY(parseInt(e.target.value)); audioSynth.playClick(); }}
            className="accent-amber-600"
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="text-xs font-mono font-bold text-slate-700">
            Distance to Target: <span className="text-brand-600 font-extrabold text-sm">{currentDist.toFixed(2)} miles</span>
          </div>

          <button
            onClick={handleDig}
            className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white font-extrabold text-xs rounded-xl shadow-md transition flex items-center space-x-2"
          >
            <Pickaxe className="w-4 h-4" />
            <span>Dig Shovel at ({digX}, {digY})</span>
          </button>
        </div>

        {lastDigResult && (
          <div className={`p-4 rounded-xl text-xs sm:text-sm font-extrabold flex items-center space-x-2 ${
            isFound ? 'bg-amber-400 text-amber-950 ring-4 ring-amber-300' : 'bg-rose-100 text-rose-900 border border-rose-300'
          }`}>
            {isFound ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-amber-900 flex-shrink-0" />
                <span>🏆 TREASURE CHEST UNBURIED AT (5, 5)! +50 XP</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
                <span>🕳️ Empty hole dug at ({digX}, {digY})! You are {currentDist.toFixed(1)} miles away from target (5, 5).</span>
              </>
            )}
          </div>
        )}
      </div>

    </div>
  );
};

export default TreasureMapLesson;
