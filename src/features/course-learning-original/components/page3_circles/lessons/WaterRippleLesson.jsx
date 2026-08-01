import React, { useState } from 'react';
import { Droplets, Sparkles } from 'lucide-react';
import MicroNoteCard from '../../layout/MicroNoteCard';
import { audioSynth } from '../../../utils/audioSynth';
import { LessonProceedButton } from '../../common/LessonProceedButton';

export const WaterRippleLesson = ({ onComplete }) => {
  const [rippleRadius, setRippleRadius] = useState(3);

  const rippleArea = Math.PI * rippleRadius * rippleRadius;
  const rippleCircumference = 2 * Math.PI * rippleRadius;
  const hasAdjusted = rippleRadius !== 3;

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-6">
      
      <div>
        <div className="inline-flex items-center space-x-2 bg-sky-100 text-sky-800 px-3 py-1 rounded-full text-xs font-bold mb-2">
          <span>Lesson 6 of 15 • Water Ripple Waves</span>
        </div>
        <h3 className="font-extrabold text-xl text-slate-900">Expanding Water Ripple Wave</h3>
        <p className="text-xs text-slate-500">
          Dropping a pebble into a calm pond produces expanding concentric circular wave fronts. Radius grows continuously over time!
        </p>
      </div>

      {/* Water Pond Graphic */}
      <div className="relative aspect-video w-full max-w-md mx-auto bg-sky-950 rounded-3xl p-4 overflow-hidden border border-sky-800 shadow-inner flex items-center justify-center">
        {/* Concentric Ripple Rings */}
        <div 
          className="rounded-full border-2 border-sky-400/80 shadow-glow transition-all duration-300 flex items-center justify-center"
          style={{ width: `${rippleRadius * 35}px`, height: `${rippleRadius * 35}px` }}
        >
          <div className="w-3 h-3 rounded-full bg-sky-300 animate-ping" />
        </div>
      </div>

      {/* Ripple Radius Slider */}
      <div className="p-4 bg-sky-50 rounded-2xl border border-sky-200 space-y-3">
        <div className="flex justify-between text-xs font-bold text-sky-900">
          <span>Ripple Radius (r): {rippleRadius} meters</span>
          <span>Wave Front Speed: Constant</span>
        </div>
        <input
          type="range"
          min="1"
          max="7"
          value={rippleRadius}
          onChange={(e) => { setRippleRadius(parseInt(e.target.value)); audioSynth.playClick(); }}
          className="w-full accent-sky-600"
        />

        <div className="grid grid-cols-2 gap-3 font-mono text-xs text-center font-bold">
          <div className="p-3 bg-white rounded-xl border border-sky-300">
            Outer Wavefront = {rippleCircumference.toFixed(1)} m
          </div>
          <div className="p-3 bg-white rounded-xl border border-sky-300">
            Disturbed Water Area = {rippleArea.toFixed(1)} m²
          </div>
        </div>
      </div>

      <MicroNoteCard
        type="didyouknow"
        text="Light waves, sound waves, and water ripples all naturally expand outward in perfect circular wavefronts!"
      />

      <LessonProceedButton
        canProceed={hasAdjusted}
        onProceed={() => {
          audioSynth.playSuccess();
          onComplete();
        }}
        label="Complete Lesson 6 & Proceed →"
        disabledLabel="Adjust the ripple radius to continue"
      />

    </div>
  );
};

export default WaterRippleLesson;
