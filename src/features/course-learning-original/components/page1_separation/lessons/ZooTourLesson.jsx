import React, { useState } from 'react';
import { Footprints, CheckCircle2 } from 'lucide-react';
import MicroNoteCard from '../../layout/MicroNoteCard';
import { audioSynth } from '../../../utils/audioSynth';
import { LessonProceedButton } from '../../common/LessonProceedButton';

export const ZooTourLesson = ({ onComplete }) => {
  const [visited, setVisited] = useState(['Lion']);

  const animals = [
    { name: 'Lion', x: 2, y: 3, icon: '🦁' },
    { name: 'Giraffe', x: 7, y: 8, icon: '🦒' },
    { name: 'Elephant', x: 1, y: 9, icon: '🐘' },
    { name: 'Penguin', x: 8, y: 2, icon: '🐧' }
  ];

  // Calculate total tour walking distance
  let totalWalk = 0;
  for (let i = 0; i < visited.length - 1; i++) {
    const a1 = animals.find(a => a.name === visited[i]);
    const a2 = animals.find(a => a.name === visited[i + 1]);
    if (a1 && a2) {
      totalWalk += Math.hypot(a2.x - a1.x, a2.y - a1.y);
    }
  }

  const toggleVisit = (name) => {
    audioSynth.playClick();
    if (visited.includes(name)) {
      if (visited.length > 1) setVisited(visited.filter(v => v !== name));
    } else {
      setVisited([...visited, name]);
    }
  };
  const hasVisitedMore = visited.length > 1;

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-6">
      
      <div>
        <div className="inline-flex items-center space-x-2 bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-xs font-bold mb-2">
          <span>Lesson 6 of 12 • Zoo Tour Navigation</span>
        </div>
        <h3 className="font-extrabold text-xl text-slate-900">Zoo Walking Distance Planner</h3>
        <p className="text-xs text-slate-500">
          Click animal enclosures to add them to your family tour sequence. Watch how cumulative walking distance sums up!
        </p>
      </div>

      {/* Animal Enclosure Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {animals.map(a => {
          const isSelected = visited.includes(a.name);
          return (
            <button
              key={a.name}
              onClick={() => toggleVisit(a.name)}
              className={`p-3.5 rounded-2xl border text-center transition ${
                isSelected ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-400' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="text-2xl">{a.icon}</span>
              <div className="font-bold text-xs text-slate-900 mt-1">{a.name}</div>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full mt-1 inline-block ${
                isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
              }`}>
                {isSelected ? `Stop ${visited.indexOf(a.name) + 1}` : 'Add Stop'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tour Metrics */}
      <div className="p-4 bg-slate-900 text-white rounded-2xl flex items-center justify-between shadow-md">
        <div className="flex items-center space-x-2 text-xs font-bold">
          <Footprints className="w-5 h-5 text-emerald-400" />
          <span>Total Tour Distance ({visited.length} Stops)</span>
        </div>
        <div className="font-mono text-lg font-black text-emerald-400">
          {totalWalk.toFixed(2)} km
        </div>
      </div>

      <MicroNoteCard
        type="quick"
        text="Total tour distance is the sum of straight-line distances between consecutive enclosure stops!"
      />

      <LessonProceedButton
        canProceed={hasVisitedMore}
        onProceed={() => {
          audioSynth.playSuccess();
          onComplete();
        }}
        label="Complete Lesson 6 & Proceed →"
        disabledLabel="Add another stop to continue"
      />

    </div>
  );
};

export default ZooTourLesson;
