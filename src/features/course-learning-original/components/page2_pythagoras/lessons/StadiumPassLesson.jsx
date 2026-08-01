import React, { useState } from 'react';
import { Shield, Sparkles } from 'lucide-react';
import MicroNoteCard from '../../layout/MicroNoteCard';
import { audioSynth } from '../../../utils/audioSynth';
import { LessonProceedButton } from '../../common/LessonProceedButton';

export const StadiumPassLesson = ({ onComplete }) => {
  const [pitchWidth, setPitchWidth] = useState(60); // meters
  const [pitchLength, setPitchLength] = useState(80); // meters
  const passDistance = Math.sqrt(pitchWidth * pitchWidth + pitchLength * pitchLength);
  const hasAdjusted = pitchWidth !== 60 || pitchLength !== 80;

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-6">
      
      <div>
        <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold mb-2">
          <span>Lesson 9 of 14 • Football Stadium Pass</span>
        </div>
        <h3 className="font-extrabold text-xl text-slate-900">Diagonal Corner-to-Corner Pass</h3>
        <p className="text-xs text-slate-500">
          A goalkeeper kicks a diagonal pass straight across the stadium pitch. Calculate the exact pass distance!
        </p>
      </div>

      {/* Stadium Pitch Graphic */}
      <div className="relative aspect-video w-full max-w-md mx-auto bg-emerald-800 rounded-3xl p-4 overflow-hidden border-4 border-emerald-600 shadow-inner flex items-center justify-center">
        {/* Pitch Lines */}
        <div className="absolute inset-4 border-2 border-white/60 rounded-xl" />
        <div className="absolute inset-y-4 left-1/2 border-r-2 border-white/60" />
        <div className="w-20 h-20 rounded-full border-2 border-white/60 flex items-center justify-center text-white text-2xl font-bold">
          ⚽
        </div>
      </div>

      {/* Sliders */}
      <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-3">
        <div className="flex justify-between text-xs font-bold text-emerald-900">
          <span>Pitch Width (a): {pitchWidth} m</span>
          <span>Pitch Length (b): {pitchLength} m</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input type="range" min="40" max="90" value={pitchWidth} onChange={(e) => { setPitchWidth(parseInt(e.target.value)); audioSynth.playClick(); }} className="accent-emerald-600" />
          <input type="range" min="60" max="120" value={pitchLength} onChange={(e) => { setPitchLength(parseInt(e.target.value)); audioSynth.playClick(); }} className="accent-emerald-600" />
        </div>
        <div className="p-3 bg-slate-900 text-white rounded-xl font-mono text-xs text-center font-bold">
          Diagonal Pass Distance = √({pitchWidth}² + {pitchLength}²) = {passDistance.toFixed(1)} meters
        </div>
      </div>

      <MicroNoteCard
        type="quick"
        text="Long diagonal passes in sports rely directly on hypotenuse distance calculations!"
      />

      <LessonProceedButton
        canProceed={hasAdjusted}
        onProceed={() => {
          audioSynth.playSuccess();
          onComplete();
        }}
        label="Complete Lesson 9 & Proceed →"
        disabledLabel="Adjust the pitch dimensions to continue"
      />

    </div>
  );
};

export default StadiumPassLesson;
