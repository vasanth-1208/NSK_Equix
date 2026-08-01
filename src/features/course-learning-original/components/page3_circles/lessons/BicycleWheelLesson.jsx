import React, { useState } from 'react';
import { RotateCcw, CheckCircle2 } from 'lucide-react';
import MicroNoteCard from '../../layout/MicroNoteCard';
import { audioSynth } from '../../../utils/audioSynth';
import { LessonProceedButton } from '../../common/LessonProceedButton';

export const BicycleWheelLesson = ({ onComplete }) => {
  const [rotations, setRotations] = useState(1);
  const wheelRadius = 0.35; // meters (approx 28 inch wheel)
  const wheelCircumference = 2 * Math.PI * wheelRadius;
  const distanceTraveled = wheelCircumference * rotations;
  const hasAdjusted = rotations !== 1;

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-6">
      
      <div>
        <div className="inline-flex items-center space-x-2 bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-xs font-bold mb-2">
          <span>Lesson 1 of 15 • Rolling Wheel Rotation</span>
        </div>
        <h3 className="font-extrabold text-xl text-slate-900">Bicycle Wheel Distance</h3>
        <p className="text-xs text-slate-500">
          When a bicycle wheel turns 1 full 360° rotation, the distance traveled along the ground equals its circumference: <span className="font-bold font-mono">C = 2πr</span>!
        </p>
      </div>

      {/* Bicycle Wheel Graphic */}
      <div className="relative aspect-video w-full max-w-md mx-auto bg-slate-900 rounded-3xl p-4 overflow-hidden border border-slate-800 shadow-inner flex items-center justify-center">
        {/* Ground line */}
        <div className="absolute left-4 right-4 bottom-8 h-2 bg-slate-700 rounded-full" />

        {/* Rotating Wheel */}
        <div className="w-40 h-40 rounded-full border-4 border-slate-300 relative flex items-center justify-center animate-spin duration-3000">
          <div className="w-full h-0.5 bg-slate-400 absolute" />
          <div className="h-full w-0.5 bg-slate-400 absolute" />
          <div className="w-6 h-6 rounded-full bg-brand-500 text-white font-bold text-[10px] flex items-center justify-center">
            🚲
          </div>
        </div>
      </div>

      {/* Slider for Rotations */}
      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
        <div className="flex justify-between text-xs font-bold text-slate-700">
          <span>Wheel Rotations: {rotations} Turn(s)</span>
          <span>Wheel Radius r: {wheelRadius} m</span>
        </div>
        <input
          type="range"
          min="1"
          max="10"
          value={rotations}
          onChange={(e) => { setRotations(parseInt(e.target.value)); audioSynth.playClick(); }}
          className="w-full accent-indigo-600"
        />
        <div className="p-3 bg-slate-900 text-white rounded-xl font-mono text-xs text-center font-bold">
          Ground Distance = {rotations} × (2 × π × {wheelRadius}) = <span className="text-emerald-400 text-sm font-extrabold">{distanceTraveled.toFixed(2)} meters</span>
        </div>
      </div>

      <MicroNoteCard
        type="didyouknow"
        text="Car speedometers measure tire rotation rate to calculate vehicle driving speed in real-time!"
      />

      <LessonProceedButton
        canProceed={hasAdjusted}
        onProceed={() => {
          audioSynth.playSuccess();
          onComplete();
        }}
        label="Complete Lesson 1 & Proceed →"
        disabledLabel="Change the wheel rotations to continue"
      />

    </div>
  );
};

export default BicycleWheelLesson;
