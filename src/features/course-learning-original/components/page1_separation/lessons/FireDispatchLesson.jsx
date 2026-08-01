import React, { useState } from 'react';
import { Building2, ShieldAlert, CheckCircle2 } from 'lucide-react';
import MicroNoteCard from '../../layout/MicroNoteCard';
import { audioSynth } from '../../../utils/audioSynth';
import { LessonProceedButton } from '../../common/LessonProceedButton';

export const FireDispatchLesson = ({ onComplete }) => {
  const [callPos, setCallPos] = useState({ x: 4, y: 5 });

  const stations = [
    { name: 'Station 1 (North)', x: 2, y: 9, icon: '🚒' },
    { name: 'Station 2 (East)', x: 9, y: 4, icon: '🚒' },
    { name: 'Station 3 (Southwest)', x: -3, y: -2, icon: '🚒' }
  ];

  const distances = stations.map(s => ({
    ...s,
    dist: Math.hypot(s.x - callPos.x, s.y - callPos.y)
  }));

  const nearestStation = distances.reduce((min, s) => s.dist < min.dist ? s : min, distances[0]);
  const hasAdjusted = callPos.x !== 4 || callPos.y !== 5;

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-6">
      
      <div>
        <div className="inline-flex items-center space-x-2 bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-xs font-bold mb-2">
          <span>Lesson 5 of 12 • Emergency Dispatch</span>
        </div>
        <h3 className="font-extrabold text-xl text-slate-900">Fire Station Emergency Dispatch</h3>
        <p className="text-xs text-slate-500">
          When an 911 emergency call comes in, 911 dispatchers automatically calculate straight-line distances to send the closest fire engine!
        </p>
      </div>

      {/* City Emergency Grid Viewport */}
      <div className="relative aspect-video w-full max-w-md mx-auto bg-slate-900 rounded-3xl p-4 overflow-hidden border border-slate-800 shadow-inner flex items-center justify-center">
        <div className="absolute top-3 left-3 text-xs font-bold text-rose-400 flex items-center space-x-1">
          <ShieldAlert className="w-4 h-4 text-rose-500 animate-bounce" />
          <span>911 Emergency Dispatch Map</span>
        </div>

        {/* Emergency Call Pin */}
        <div 
          className="absolute w-8 h-8 -ml-4 -mt-4 bg-rose-600 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow-glow animate-ping"
          style={{ left: `${((callPos.x + 5) / 15) * 100}%`, top: `${((10 - callPos.y) / 15) * 100}%` }}
        />
      </div>

      {/* Sliders for Incident Position */}
      <div className="p-4 bg-rose-50 rounded-2xl border border-rose-200 space-y-3">
        <div className="flex justify-between text-xs font-bold text-rose-900">
          <span>Incident Location X: {callPos.x}</span>
          <span>Incident Location Y: {callPos.y}</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input type="range" min="-2" max="8" value={callPos.x} onChange={(e) => { setCallPos({ ...callPos, x: parseInt(e.target.value) }); audioSynth.playClick(); }} className="accent-rose-600" />
          <input type="range" min="0" max="9" value={callPos.y} onChange={(e) => { setCallPos({ ...callPos, y: parseInt(e.target.value) }); audioSynth.playClick(); }} className="accent-rose-600" />
        </div>
      </div>

      {/* Station Distance Cards */}
      <div className="grid grid-cols-3 gap-3 text-center">
        {distances.map(s => {
          const isNearest = s.name === nearestStation.name;
          return (
            <div
              key={s.name}
              className={`p-3 rounded-2xl border ${
                isNearest ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-500' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="text-xl">{s.icon}</span>
              <div className="font-bold text-[11px] text-slate-900 mt-1">{s.name}</div>
              <div className="font-mono text-sm font-black text-rose-600 mt-0.5">{s.dist.toFixed(1)} miles</div>
              {isNearest && <span className="text-[9px] bg-rose-600 text-white font-bold px-2 py-0.5 rounded-full mt-1 inline-block">DISPATCH 🚨</span>}
            </div>
          );
        })}
      </div>

      <MicroNoteCard
        type="remember"
        text="Selecting the closest fire station saves critical response time during emergency dispatches!"
      />

      <LessonProceedButton
        canProceed={hasAdjusted}
        onProceed={() => {
          audioSynth.playSuccess();
          onComplete();
        }}
        label="Complete Lesson 5 & Proceed →"
        disabledLabel="Move the incident location to continue"
      />

    </div>
  );
};

export default FireDispatchLesson;
