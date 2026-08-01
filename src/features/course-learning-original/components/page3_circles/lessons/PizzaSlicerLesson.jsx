import React, { useState } from 'react';
import { PieChart, CheckCircle2 } from 'lucide-react';
import MicroNoteCard from '../../layout/MicroNoteCard';
import { audioSynth } from '../../../utils/audioSynth';
import { LessonProceedButton } from '../../common/LessonProceedButton';

export const PizzaSlicerLesson = ({ onComplete }) => {
  const [slices, setSlices] = useState(8);
  const pizzaRadius = 16; // cm

  const anglePerSlice = 360 / slices;
  const sectorArea = (Math.PI * pizzaRadius * pizzaRadius) / slices;
  const crustArcLength = (2 * Math.PI * pizzaRadius) / slices;
  const hasAdjusted = slices !== 8;

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-6">
      
      <div>
        <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold mb-2">
          <span>Lesson 4 of 15 • Pizza Sector & Arc Geometry</span>
        </div>
        <h3 className="font-extrabold text-xl text-slate-900">Pizza Sector & Crust Arc Slicer</h3>
        <p className="text-xs text-slate-500">
          Slicing a pizza cuts the circle into sectors! Calculate the crust arc length and surface area of each slice.
        </p>
      </div>

      {/* Pizza Slicer Graphic */}
      <div className="relative aspect-square w-full max-w-xs mx-auto bg-amber-900/10 rounded-full p-4 border-4 border-amber-600 shadow-xl flex items-center justify-center">
        <div className="w-48 h-48 rounded-full bg-amber-400 border-8 border-amber-700 flex items-center justify-center text-4xl shadow-inner">
          🍕
        </div>
      </div>

      {/* Slice Slider */}
      <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-3">
        <div className="flex justify-between text-xs font-bold text-amber-900">
          <span>Number of Pizza Slices: {slices}</span>
          <span>Central Angle: {anglePerSlice.toFixed(1)}°</span>
        </div>
        <input
          type="range"
          min="4"
          max="16"
          step="2"
          value={slices}
          onChange={(e) => { setSlices(parseInt(e.target.value)); audioSynth.playClick(); }}
          className="w-full accent-amber-600"
        />

        <div className="grid grid-cols-2 gap-3 font-mono text-xs text-center font-bold">
          <div className="p-3 bg-white rounded-xl border border-amber-300">
            Crust Arc Length = {crustArcLength.toFixed(1)} cm
          </div>
          <div className="p-3 bg-white rounded-xl border border-amber-300">
            Slice Area = {sectorArea.toFixed(1)} cm²
          </div>
        </div>
      </div>

      <MicroNoteCard
        type="quick"
        text="A circular sector's area is proportional to its central angle fraction (θ / 360°) × πr²!"
      />

      <LessonProceedButton
        canProceed={hasAdjusted}
        onProceed={() => {
          audioSynth.playSuccess();
          onComplete();
        }}
        label="Complete Lesson 4 & Proceed →"
        disabledLabel="Adjust the slice count to continue"
      />

    </div>
  );
};

export default PizzaSlicerLesson;
