import React, { useState } from 'react';
import { Globe, Sparkles, CheckCircle2 } from 'lucide-react';
import MicroNoteCard from '../../layout/MicroNoteCard';
import { audioSynth } from '../../../utils/audioSynth';
import { LessonProceedButton } from '../../common/LessonProceedButton';

export const SpaceSatelliteLesson = ({ onComplete }) => {
  const [satAltitude, setSatAltitude] = useState(500); // km above Earth
  const earthRadius = 6371; // km
  const orbitRadius = earthRadius + satAltitude;
  const hasAdjusted = satAltitude !== 500;

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-6">
      
      <div>
        <div className="inline-flex items-center space-x-2 bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-xs font-bold mb-2">
          <span>Lesson 7 of 12 • Orbital Mechanics</span>
        </div>
        <h3 className="font-extrabold text-xl text-slate-900">Space Satellite Orbital Separation</h3>
        <p className="text-xs text-slate-500">
          A satellite orbits Earth at altitude h. The total radial distance from Earth's core is Earth's radius plus altitude!
        </p>
      </div>

      {/* Space Viewport */}
      <div className="relative aspect-video w-full max-w-md mx-auto bg-slate-950 rounded-3xl p-4 overflow-hidden border border-slate-800 shadow-inner flex items-center justify-center">
        <div className="w-24 h-24 rounded-full bg-blue-600 border-2 border-sky-400 flex items-center justify-center font-bold text-white text-xs shadow-glow">
          🌍 Earth
        </div>

        {/* Orbit Ring */}
        <div className="absolute w-48 h-48 rounded-full border border-sky-400/40 border-dashed animate-spin duration-10000" />
      </div>

      {/* Slider */}
      <div className="p-4 bg-slate-900 text-white rounded-2xl space-y-2">
        <div className="flex justify-between text-xs font-bold text-sky-300">
          <span>Satellite Altitude (h): {satAltitude} km</span>
          <span>Earth Radius (R): {earthRadius} km</span>
        </div>
        <input
          type="range"
          min="200"
          max="2000"
          step="50"
          value={satAltitude}
          onChange={(e) => { setSatAltitude(parseInt(e.target.value)); audioSynth.playClick(); }}
          className="w-full accent-sky-400"
        />
        <div className="p-3 bg-slate-800 rounded-xl font-mono text-xs text-center font-bold text-emerald-400">
          Total Distance from Earth Core r = {earthRadius} + {satAltitude} = {orbitRadius.toLocaleString()} km
        </div>
      </div>

      <MicroNoteCard
        type="didyouknow"
        text="GPS satellites orbit at ~20,200 km distance to broadcast precise timing signals across Earth!"
      />

      <LessonProceedButton
        canProceed={hasAdjusted}
        onProceed={() => {
          audioSynth.playSuccess();
          onComplete();
        }}
        label="Complete Lesson 7 & Proceed →"
        disabledLabel="Adjust the satellite altitude to continue"
      />

    </div>
  );
};

export default SpaceSatelliteLesson;
