import React, { useState } from 'react';
import { User, Move, CheckCircle2, Sparkles } from 'lucide-react';
import MicroNoteCard from '../../layout/MicroNoteCard';
import { audioSynth } from '../../../utils/audioSynth';
import { LessonProceedButton } from '../../common/LessonProceedButton';

export const PlaygroundFriendsLesson = ({ onComplete }) => {
  // Playground Kid positions on a playground map grid (0 to 10)
  const [kidPos, setKidPos] = useState({ x: 3, y: 3 }); // Student's kid avatar
  
  const friends = [
    { id: 'Alex', x: 8, y: 7, avatar: '👦', name: 'Alex' },
    { id: 'Maya', x: 2, y: 8, avatar: '👧', name: 'Maya' },
    { id: 'Leo', x: 9, y: 2, avatar: '🧒', name: 'Leo' }
  ];

  // Calculate distance from student's kid to each friend
  const distances = friends.map(f => ({
    ...f,
    dist: Math.hypot(f.x - kidPos.x, f.y - kidPos.y)
  }));

  const closestFriend = distances.reduce((min, f) => f.dist < min.dist ? f : min, distances[0]);
  const hasMoved = kidPos.x !== 3 || kidPos.y !== 3;

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-6">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-xs font-bold mb-2">
          <span>Lesson 1 of 12 • Playground Exploration</span>
        </div>
        <h3 className="font-extrabold text-xl text-slate-900">Finding Your Closest Friend</h3>
        <p className="text-xs text-slate-500">
          Drag yourself around the school playground. Watch how distance to each friend updates instantly!
        </p>
      </div>

      {/* Playground Map Graphic */}
      <div className="relative aspect-square w-full max-w-md mx-auto bg-amber-50/80 rounded-3xl p-4 overflow-hidden border-2 border-amber-200 shadow-inner">
        
        {/* Playground Background Elements */}
        <div className="absolute top-4 left-4 text-xs font-bold text-amber-800 bg-amber-200/60 px-2.5 py-1 rounded-lg">
          🎡 Swings
        </div>
        <div className="absolute top-4 right-4 text-xs font-bold text-emerald-800 bg-emerald-200/60 px-2.5 py-1 rounded-lg">
          🛝 Slide
        </div>
        <div className="absolute bottom-4 left-4 text-xs font-bold text-sky-800 bg-sky-200/60 px-2.5 py-1 rounded-lg">
          ⚽ Soccer Field
        </div>

        {/* Grid Dots */}
        <div className="absolute inset-0 bg-dot-grid opacity-30" />

        {/* Draggable Student Avatar */}
        <div 
          className="absolute w-10 h-10 -ml-5 -mt-5 bg-brand-600 rounded-full border-2 border-white flex items-center justify-center text-white text-lg shadow-glow z-20 animate-pulse"
          style={{ left: `${(kidPos.x / 10) * 100}%`, top: `${((10 - kidPos.y) / 10) * 100}%` }}
        >
          🏃
        </div>

        {/* Friend Avatars */}
        {distances.map(f => {
          const isClosest = f.id === closestFriend.id;
          return (
            <div
              key={f.id}
              className={`absolute w-9 h-9 -ml-4.5 -mt-4.5 rounded-full border-2 flex items-center justify-center text-base shadow-md transition-all ${
                isClosest ? 'bg-emerald-500 border-white ring-4 ring-emerald-300 z-10' : 'bg-slate-700 border-white'
              }`}
              style={{ left: `${(f.x / 10) * 100}%`, top: `${((10 - f.y) / 10) * 100}%` }}
            >
              {f.avatar}
            </div>
          );
        })}

      </div>

      {/* Position Sliders */}
      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
        <div className="flex justify-between text-xs font-bold text-slate-700">
          <span>Move East/West (X): {kidPos.x}</span>
          <span>Move North/South (Y): {kidPos.y}</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input type="range" min="1" max="9" value={kidPos.x} onChange={(e) => { setKidPos({ ...kidPos, x: parseInt(e.target.value) }); audioSynth.playClick(); }} className="accent-brand-600" />
          <input type="range" min="1" max="9" value={kidPos.y} onChange={(e) => { setKidPos({ ...kidPos, y: parseInt(e.target.value) }); audioSynth.playClick(); }} className="accent-brand-600" />
        </div>
      </div>

      {/* Friend Distances Live Cards */}
      <div className="grid grid-cols-3 gap-3 text-center">
        {distances.map(f => {
          const isClosest = f.id === closestFriend.id;
          return (
            <div
              key={f.id}
              className={`p-3 rounded-2xl border ${
                isClosest ? 'bg-emerald-50 border-emerald-300 ring-2 ring-emerald-400' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="text-xl">{f.avatar}</span>
              <div className="font-bold text-xs text-slate-900 mt-1">{f.name}</div>
              <div className="font-mono text-sm font-black text-brand-600 mt-0.5">{f.dist.toFixed(1)} m</div>
              {isClosest && <span className="text-[10px] bg-emerald-600 text-white font-bold px-2 py-0.5 rounded-full mt-1 inline-block">CLOSEST</span>}
            </div>
          );
        })}
      </div>

      <MicroNoteCard
        type="quick"
        text="Distance is the straight-line measurement between two points, regardless of direction!"
      />

      <LessonProceedButton
        canProceed={hasMoved}
        onProceed={() => {
          audioSynth.playSuccess();
          onComplete();
        }}
        label="Complete Lesson 1 & Proceed →"
        disabledLabel="Move to a new position to continue"
      />

    </div>
  );
};

export default PlaygroundFriendsLesson;
