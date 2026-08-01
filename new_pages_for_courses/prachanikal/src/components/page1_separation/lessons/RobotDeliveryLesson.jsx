import React, { useState } from 'react';
import { Bot, Navigation, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { audioSynth } from '../../../utils/audioSynth';

export const RobotDeliveryLesson = () => {
  const [deliveryMode, setDeliveryMode] = useState('direct'); // 'direct' or 'grid'

  const directDistance = 10; // km
  const gridDistance = 14; // 8km East + 6km North = 14km

  const handleToggleMode = (mode) => {
    setDeliveryMode(mode);
    audioSynth.playClick();
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 bg-indigo-100 text-indigo-900 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
          <Bot className="w-4 h-4 text-indigo-700" />
          <span>City Robot Delivery Pathfinder</span>
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900">
          Shortest Path: Direct Flight vs Street Grid
        </h3>
        <p className="text-xs text-slate-500">
          Compare aerial drone direct flight vector against ground robot street grid navigation across 8 km East and 6 km North!
        </p>
      </div>

      {/* Mode Selector */}
      <div className="flex items-center justify-center space-x-4">
        <button
          onClick={() => handleToggleMode('direct')}
          className={`px-5 py-2.5 rounded-xl text-xs font-black transition-all flex items-center space-x-2 ${
            deliveryMode === 'direct'
              ? 'bg-brand-600 text-white ring-4 ring-brand-200 shadow-md scale-105'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <span>🛸 Direct Aerial Flight Vector</span>
        </button>

        <button
          onClick={() => handleToggleMode('grid')}
          className={`px-5 py-2.5 rounded-xl text-xs font-black transition-all flex items-center space-x-2 ${
            deliveryMode === 'grid'
              ? 'bg-indigo-600 text-white ring-4 ring-indigo-200 shadow-md scale-105'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <span>🤖 Ground Robot Street Grid</span>
        </button>
      </div>

      {/* Illustrated City Scene */}
      <div className="relative aspect-video w-full max-w-md mx-auto bg-slate-900 rounded-3xl p-4 overflow-hidden border-4 border-slate-800 shadow-xl flex items-center justify-center">
        {/* Street Grid Lines */}
        <div className="absolute left-12 right-12 bottom-12 h-6 bg-slate-700 rounded" />
        <div className="absolute right-12 top-12 bottom-12 w-6 bg-slate-700 rounded" />

        {/* Buildings */}
        <div className="absolute top-8 left-16 text-3xl">🏢</div>
        <div className="absolute top-16 left-32 text-3xl">🏬</div>
        <div className="absolute bottom-20 right-28 text-3xl">🏠</div>

        {/* Start & Customer Target Pins */}
        <div className="absolute left-12 bottom-10 bg-emerald-500 text-white text-[10px] font-black px-2 py-0.5 rounded shadow">
          Depot (0,0)
        </div>

        <div className="absolute right-10 top-10 bg-amber-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded shadow">
          Customer (8,6)
        </div>

        {/* Path Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {deliveryMode === 'direct' ? (
            <line
              x1="60" y1="180" x2="320" y2="50"
              stroke="#10b981" strokeWidth="5" strokeDasharray="6 4"
            />
          ) : (
            <>
              <line x1="60" y1="180" x2="320" y2="180" stroke="#6366f1" strokeWidth="5" />
              <line x1="320" y1="180" x2="320" y2="50" stroke="#6366f1" strokeWidth="5" />
            </>
          )}
        </svg>

        {/* Robot / Drone Icon */}
        <div
          className={`absolute text-2xl transition-all duration-500 ${
            deliveryMode === 'direct' ? 'top-16 right-36 text-emerald-400 animate-pulse' : 'bottom-10 right-14 text-indigo-400'
          }`}
        >
          {deliveryMode === 'direct' ? '🛸' : '🤖'}
        </div>
      </div>

      {/* Path Calculation Card */}
      <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 max-w-xl mx-auto text-center font-mono">
        {deliveryMode === 'direct' ? (
          <div className="space-y-1">
            <span className="text-xs font-black uppercase text-emerald-700 block">✓ Direct Aerial Flight Vector</span>
            <div className="text-xl font-extrabold text-emerald-600">
              d = √(8² + 6²) = √(64 + 36) = √100 = <span className="text-2xl text-emerald-700">10.0 km</span>
            </div>
            <p className="text-xs text-slate-600 font-sans font-bold">
              Saves 4.0 km compared to ground street grid turns!
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            <span className="text-xs font-black uppercase text-indigo-700 block">🤖 Street Grid Turns (Manhattan Distance)</span>
            <div className="text-xl font-extrabold text-indigo-600">
              d = |8 - 0| + |6 - 0| = 8 + 6 = <span className="text-2xl text-indigo-700">14.0 km</span>
            </div>
            <p className="text-xs text-slate-600 font-sans font-bold">
              Requires driving 14.0 km along right-angle street turns.
            </p>
          </div>
        )}
      </div>

    </div>
  );
};

export default RobotDeliveryLesson;
