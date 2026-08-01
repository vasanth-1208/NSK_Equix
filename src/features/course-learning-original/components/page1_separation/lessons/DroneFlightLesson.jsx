import React, { useState } from 'react';
import { Navigation, CloudRain, CheckCircle2 } from 'lucide-react';
import MicroNoteCard from '../../layout/MicroNoteCard';
import { audioSynth } from '../../../utils/audioSynth';
import { LessonProceedButton } from '../../common/LessonProceedButton';

export const DroneFlightLesson = ({ onComplete }) => {
  const [altitude, setAltitude] = useState(100); // feet above ground
  const groundDistance = 400; // feet
  const hasAdjusted = altitude !== 100;

  // 3D Airspace Distance d_3D = √(groundDistance² + altitude²)
  const airspaceDist = Math.sqrt(groundDistance * groundDistance + altitude * altitude);

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-6">
      
      <div>
        <div className="inline-flex items-center space-x-2 bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-xs font-bold mb-2">
          <span>Lesson 4 of 12 • Airspace Navigation</span>
        </div>
        <h3 className="font-extrabold text-xl text-slate-900">Drone Airspace Flight Path</h3>
        <p className="text-xs text-slate-500">
          A delivery drone flies to a balcony. Adjust the drone altitude to see total 3D airspace vector length update!
        </p>
      </div>

      {/* Airspace Viewport Graphic */}
      <div className="relative aspect-video w-full max-w-md mx-auto bg-slate-950 rounded-3xl p-4 overflow-hidden border border-slate-800 shadow-inner flex items-center justify-center">
        <div className="absolute top-4 left-4 text-xs font-bold text-sky-400">🛸 Drone Base (0,0)</div>
        <div className="absolute top-4 right-4 text-xs font-bold text-emerald-400">🏢 Balcony Target</div>

        {/* Floating Storm Cloud Obstacle */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-slate-800/80 px-3 py-1 rounded-xl text-xs font-bold text-amber-400 flex items-center space-x-1 border border-slate-700">
          <CloudRain className="w-4 h-4 text-amber-400" />
          <span>Storm Cloud Obstacle</span>
        </div>

        {/* Laser Flight Path Line */}
        <div className="absolute inset-x-8 bottom-8 top-12 border-b-2 border-sky-400 border-dashed" />
      </div>

      {/* Altitude Slider */}
      <div className="p-4 bg-slate-900 text-white rounded-2xl space-y-2">
        <div className="flex justify-between text-xs font-bold text-sky-300">
          <span>Drone Altitude: {altitude} feet</span>
          <span>Ground Distance: {groundDistance} feet</span>
        </div>
        <input
          type="range"
          min="50"
          max="300"
          step="10"
          value={altitude}
          onChange={(e) => { setAltitude(parseInt(e.target.value)); audioSynth.playClick(); }}
          className="w-full accent-sky-400"
        />
        <div className="p-3 bg-slate-800 rounded-xl font-mono text-xs text-center font-bold text-emerald-400">
          Total Airspace Distance = √({groundDistance}² + {altitude}²) = {airspaceDist.toFixed(1)} feet
        </div>
      </div>

      <MicroNoteCard
        type="aitip"
        text="3D airspace vector distance combines both horizontal ground flight and vertical climbing altitude!"
      />

      <LessonProceedButton
        canProceed={hasAdjusted}
        onProceed={() => {
          audioSynth.playSuccess();
          onComplete();
        }}
        label="Complete Lesson 4 & Proceed →"
        disabledLabel="Adjust the altitude to continue"
      />

    </div>
  );
};

export default DroneFlightLesson;
