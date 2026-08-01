import React, { useState } from 'react';
import { User, Move, CheckCircle2, Sparkles, Bot } from 'lucide-react';
import { audioSynth } from '../../../utils/audioSynth';

export const PlaygroundFriendsLesson = () => {
  const [kidPos, setKidPos] = useState({ x: 3, y: 3 });
  
  const friends = [
    { id: 'Alex', x: 8, y: 7, avatar: '👦', name: 'Alex' },
    { id: 'Maya', x: 2, y: 8, avatar: '👧', name: 'Maya' },
    { id: 'Leo', x: 7, y: 2, avatar: '🧒', name: 'Leo' }
  ];

  const distances = friends.map(f => ({
    ...f,
    dist: Math.hypot(f.x - kidPos.x, f.y - kidPos.y)
  }));

  const closestFriend = distances.reduce((min, f) => f.dist < min.dist ? f : min, distances[0]);

  const alexDist = distances.find(d => d.id === 'Alex')?.dist || 0;
  const isAlexChallengeComplete = Math.abs(alexDist - 5.0) < 0.1;

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Section Header */}
      <div>
        <div className="inline-flex items-center space-x-2 bg-brand-100 text-brand-700 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
          <User className="w-4 h-4 text-brand-600" />
          <span>Children's Park Explorer</span>
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900">
          Playground Separation & Distance
        </h3>
        <p className="text-xs text-slate-500">
          Move your avatar around the school park. Watch how straight-line distance vectors to Alex (👦), Maya (👧), and Leo (🧒) update in real-time!
        </p>
      </div>

      {/* AI Tutor Challenge */}
      <div className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${
        isAlexChallengeComplete
          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
          : 'bg-indigo-50 border-indigo-200 text-indigo-950'
      }`}>
        <div className="flex items-center space-x-3">
          <Bot className="w-6 h-6 text-brand-600 animate-bounce" />
          <div>
            <span className="text-xs font-extrabold uppercase text-brand-700">EquiBot Challenge:</span>
            <p className="text-xs sm:text-sm font-bold">
              "Can you position your avatar so your distance to Alex (👦) is <span className="font-extrabold text-brand-600">exactly 5.0 meters</span>?"
            </p>
          </div>
        </div>

        {isAlexChallengeComplete && (
          <span className="bg-emerald-600 text-white font-extrabold text-xs px-3.5 py-1.5 rounded-xl flex items-center space-x-1 shadow-md">
            <CheckCircle2 className="w-4 h-4" />
            <span>Target Reached! +30 XP</span>
          </span>
        )}
      </div>

      {/* Illustrated Playground Scene (No Graph Grid) */}
      <div className="relative aspect-square w-full max-w-md mx-auto bg-emerald-100/90 rounded-3xl p-4 overflow-hidden border-4 border-emerald-700 shadow-xl flex items-center justify-center">
        
        {/* Playground Attractions */}
        <div className="absolute top-4 left-4 text-xs font-extrabold text-emerald-900 bg-emerald-200/80 px-2 py-1 rounded-lg">🎡 Swings</div>
        <div className="absolute top-4 right-4 text-xs font-extrabold text-emerald-900 bg-emerald-200/80 px-2 py-1 rounded-lg">🛝 Slide</div>
        <div className="absolute bottom-4 left-4 text-xs font-extrabold text-emerald-900 bg-emerald-200/80 px-2 py-1 rounded-lg">⚽ Soccer Field</div>

        {/* Student Avatar */}
        <div 
          className="absolute w-10 h-10 -ml-5 -mt-5 bg-brand-600 rounded-full border-2 border-white flex items-center justify-center text-white text-lg shadow-glow z-20 transition-all duration-200"
          style={{ left: `${(kidPos.x / 10) * 100}%`, top: `${((10 - kidPos.y) / 10) * 100}%` }}
        >
          🏃
        </div>

        {/* Friends */}
        {distances.map(f => {
          const isClosest = f.id === closestFriend.id;
          return (
            <div
              key={f.id}
              className={`absolute w-9 h-9 -ml-4.5 -mt-4.5 rounded-full border-2 flex items-center justify-center text-base shadow-md transition-all ${
                isClosest ? 'bg-emerald-500 border-white ring-4 ring-emerald-300 z-10 scale-110' : 'bg-slate-700 border-white'
              }`}
              style={{ left: `${(f.x / 10) * 100}%`, top: `${((10 - f.y) / 10) * 100}%` }}
            >
              {f.avatar}
            </div>
          );
        })}
      </div>

      {/* Position Sliders */}
      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 max-w-xl mx-auto">
        <div className="flex justify-between text-xs font-extrabold text-slate-700">
          <span>Move East/West (X): {kidPos.x}</span>
          <span>Move North/South (Y): {kidPos.y}</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input type="range" min="0" max="8" value={kidPos.x} onChange={(e) => { setKidPos({ ...kidPos, x: parseInt(e.target.value) }); audioSynth.playClick(); }} className="accent-brand-600" />
          <input type="range" min="0" max="8" value={kidPos.y} onChange={(e) => { setKidPos({ ...kidPos, y: parseInt(e.target.value) }); audioSynth.playClick(); }} className="accent-brand-600" />
        </div>
      </div>

      {/* Live Distance Cards */}
      <div className="grid grid-cols-3 gap-3 text-center max-w-xl mx-auto">
        {distances.map(f => {
          const isClosest = f.id === closestFriend.id;
          return (
            <div
              key={f.id}
              className={`p-3 rounded-2xl border ${
                isClosest ? 'bg-emerald-50 border-emerald-300 ring-2 ring-emerald-400' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="text-2xl">{f.avatar}</span>
              <div className="font-bold text-xs text-slate-900 mt-1">{f.name}</div>
              <div className="font-mono text-sm font-black text-brand-600 mt-0.5">{f.dist.toFixed(1)} m</div>
              {isClosest && <span className="text-[9px] bg-emerald-600 text-white font-extrabold px-2 py-0.5 rounded-full mt-1 inline-block">CLOSEST</span>}
            </div>
          );
        })}
      </div>

    </div>
  );
};

export default PlaygroundFriendsLesson;
