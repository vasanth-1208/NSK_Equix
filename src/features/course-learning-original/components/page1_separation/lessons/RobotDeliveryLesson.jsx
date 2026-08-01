import React, { useState } from 'react';
import { Bot, Navigation, CheckCircle2 } from 'lucide-react';
import MicroNoteCard from '../../layout/MicroNoteCard';
import { audioSynth } from '../../../utils/audioSynth';
import { LessonProceedButton } from '../../common/LessonProceedButton';

export const RobotDeliveryLesson = ({ onComplete }) => {
  const [selectedRoute, setSelectedRoute] = useState(null);

  // Delivery target coordinates: House at (6, 8) from Restaurant at (0, 0)
  const dx = 6;
  const dy = 8;
  const directDist = Math.hypot(dx, dy); // 10 units
  const manhattanDist = dx + dy; // 14 units
  const canProceed = selectedRoute === 'direct';

  const handleSelectRoute = (route) => {
    setSelectedRoute(route);
    if (route === 'direct') audioSynth.playSuccess();
    else audioSynth.playError();
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-6">
      
      <div>
        <div className="inline-flex items-center space-x-2 bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-xs font-bold mb-2">
          <span>Lesson 2 of 12 • City Grid Pathfinder</span>
        </div>
        <h3 className="font-extrabold text-xl text-slate-900">Food Delivery Robot Route</h3>
        <p className="text-xs text-slate-500">
          A delivery robot needs to transport hot pizza from Restaurant (0,0) to Customer (6,8). Compare direct flight vs street turns!
        </p>
      </div>

      {/* City Map Visualizer */}
      <div className="relative aspect-video w-full max-w-md mx-auto bg-slate-900 rounded-3xl p-4 overflow-hidden border border-slate-800 shadow-inner flex items-center justify-center">
        <div className="absolute inset-0 bg-math-grid opacity-20" />

        {/* Restaurant Pin */}
        <div className="absolute left-8 bottom-8 p-2 bg-amber-500 text-white rounded-xl font-bold text-xs shadow-md">
          🍕 Restaurant (0,0)
        </div>

        {/* Customer House Pin */}
        <div className="absolute right-8 top-8 p-2 bg-emerald-500 text-white rounded-xl font-bold text-xs shadow-md">
          🏠 Customer (6,8)
        </div>

        {/* Robot Vector Lines */}
        {selectedRoute === 'direct' && (
          <div className="absolute inset-0 border-t-2 border-brand-400 border-dashed transform -rotate-25 origin-bottom-left" />
        )}
      </div>

      {/* Route Selector Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => handleSelectRoute('direct')}
          className={`p-4 rounded-2xl border text-left transition ${
            selectedRoute === 'direct' ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-400' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="font-bold text-xs text-emerald-900">⚡ Direct Vector Route</div>
          <div className="text-lg font-black text-slate-900 mt-1">{directDist.toFixed(1)} km</div>
          <span className="text-[10px] text-slate-500">√((6-0)² + (8-0)²) = √100 = 10 km</span>
        </button>

        <button
          onClick={() => handleSelectRoute('grid')}
          className={`p-4 rounded-2xl border text-left transition ${
            selectedRoute === 'grid' ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-400' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="font-bold text-xs text-amber-900">🚗 Street Grid Turn Route</div>
          <div className="text-lg font-black text-slate-900 mt-1">{manhattanDist} km</div>
          <span className="text-[10px] text-slate-500">|6| + |8| = 14 km</span>
        </button>
      </div>

      {selectedRoute && (
        <MicroNoteCard
          type={selectedRoute === 'direct' ? 'remember' : 'mistake'}
          text={
            selectedRoute === 'direct'
              ? 'Great choice! Direct Euclidean distance is always shorter than following grid turns.'
              : 'Street grid routes force turns along axes, making total walking distance longer!'
          }
        />
      )}

      <LessonProceedButton
        canProceed={canProceed}
        onProceed={() => {
          audioSynth.playSuccess();
          onComplete();
        }}
        label="Complete Lesson 2 & Proceed →"
        disabledLabel="Choose the direct route to continue"
      />

    </div>
  );
};

export default RobotDeliveryLesson;
