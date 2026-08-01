import React, { useState } from 'react';
import { Compass, Sparkles, CheckCircle2 } from 'lucide-react';
import MicroNoteCard from '../../layout/MicroNoteCard';
import { audioSynth } from '../../../utils/audioSynth';
import confetti from 'canvas-confetti';

export const TreasureMapLesson = ({ onComplete }) => {
  // Hidden Treasure coordinate: (5, 5)
  const targetX = 5;
  const targetY = 5;

  const [digX, setDigX] = useState(2);
  const [digY, setDigY] = useState(2);
  const [hasDug, setHasDug] = useState(false);

  const currentDist = Math.hypot(targetX - digX, targetY - digY);
  const isFound = hasDug && currentDist === 0;
  const canProceed = isFound;

  const handleDig = () => {
    setHasDug(true);
    if (currentDist === 0) {
      audioSynth.playSuccess();
      confetti({ particleCount: 70, spread: 70 });
    } else {
      audioSynth.playError();
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-6">
      
      <div>
        <div className="inline-flex items-center space-x-2 bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-xs font-bold mb-2">
          <span>Lesson 3 of 12 • Pirate Island Map</span>
        </div>
        <h3 className="font-extrabold text-xl text-slate-900">Pirate Island Coordinate Treasure</h3>
        <p className="text-xs text-slate-500">
          The pirate captain's log reads: "The gold chest lies at coordinates (5, 5)." Use the shovel to dig at the exact spot!
        </p>
      </div>

      {/* Pirate Map Canvas */}
      <div className="relative aspect-square w-full max-w-md mx-auto bg-amber-100/80 rounded-3xl p-4 overflow-hidden border-4 border-amber-800 shadow-xl flex items-center justify-center">
        <div className="absolute top-3 left-3 text-xs font-black text-amber-900">🏴‍☠️ Skull Island Map</div>
        
        {/* Shovel Digging Cursor Marker */}
        <div
          className="absolute w-8 h-8 -ml-4 -mt-4 bg-brand-600 rounded-full border-2 border-white flex items-center justify-center text-white text-base shadow-glow transition-all duration-200"
          style={{ left: `${(digX / 8) * 100}%`, top: `${((8 - digY) / 8) * 100}%` }}
        >
          ⛏️
        </div>

        {hasDug && (
          <div
            className={`absolute px-3 py-1.5 rounded-xl font-bold text-xs shadow-lg transform -translate-x-1/2 -translate-y-1/2 ${
              isFound ? 'bg-amber-400 text-amber-950 ring-4 ring-amber-300' : 'bg-rose-500 text-white'
            }`}
            style={{ left: `${(digX / 8) * 100}%`, top: `${((8 - digY) / 8) * 100}%` }}
          >
            {isFound ? '🏆 TREASURE FOUND!' : `❌ ${currentDist.toFixed(1)} miles away!`}
          </div>
        )}
      </div>

      {/* Sliders for Dig Coordinates */}
      <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-3">
        <div className="flex justify-between text-xs font-bold text-amber-900">
          <span>Coordinate East (X): {digX}</span>
          <span>Coordinate North (Y): {digY}</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input type="range" min="0" max="8" value={digX} onChange={(e) => { setDigX(parseInt(e.target.value)); setHasDug(false); audioSynth.playClick(); }} className="accent-amber-600" />
          <input type="range" min="0" max="8" value={digY} onChange={(e) => { setDigY(parseInt(e.target.value)); setHasDug(false); audioSynth.playClick(); }} className="accent-amber-600" />
        </div>
        <button
          onClick={handleDig}
          className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-white font-extrabold text-xs rounded-xl shadow-md transition"
        >
          Dig Shovel at ({digX}, {digY}) ⛏️
        </button>
      </div>

      <MicroNoteCard
        type="didyouknow"
        text="Cartesian coordinates (X, Y) allow explorers to specify exact points anywhere on a 2D surface!"
      />

      <button
        type="button"
        disabled={!canProceed}
        onClick={() => {
          audioSynth.playSuccess();
          onComplete();
        }}
        className="w-full py-3.5 bg-brand-600 hover:bg-brand-500 text-white font-extrabold text-xs rounded-2xl shadow-md transition disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none"
      >
        {canProceed ? "Complete Lesson 3 & Proceed →" : "Find the treasure to continue"}
      </button>

    </div>
  );
};

export default TreasureMapLesson;
