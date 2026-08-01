import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Navigation, CheckCircle2, Award } from 'lucide-react';

export const Q10_CoordinateCityMission = ({ onStateChange }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setIsCompleted(true);
      if (onStateChange) {
        onStateChange('Completed Mission', true);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <Navigation className="w-5 h-5 text-accent-cyan" />
            <span>Mega Coordinate City Navigation Mission</span>
          </h4>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30">
            Step {currentStep} of 3
          </span>
        </div>

        {/* Mission Stepper Display */}
        <div className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800">
          <div className={`p-3 rounded-xl border transition-all ${currentStep === 1 ? 'border-brand-500 bg-brand-500/10' : 'border-slate-800 opacity-60'}`}>
            <span className="text-xs font-bold text-brand-300">1. Start Taxi Position:</span>
            <p className="text-xs text-slate-300">Plot starting point at (1, 1) on City Grid Radar.</p>
          </div>

          <div className={`p-3 rounded-xl border transition-all ${currentStep === 2 ? 'border-accent-cyan bg-cyan-500/10' : 'border-slate-800 opacity-60'}`}>
            <span className="text-xs font-bold text-accent-cyan">2. Station Midpoint Calculation:</span>
            <p className="text-xs text-slate-300">Midpoint M between (1, 1) and (9, 7) = ((1+9)/2, (1+7)/2) = (5, 4).</p>
          </div>

          <div className={`p-3 rounded-xl border transition-all ${currentStep === 3 ? 'border-emerald-500 bg-emerald-500/10' : 'border-slate-800 opacity-60'}`}>
            <span className="text-xs font-bold text-emerald-400">3. Direct Distance Journey:</span>
            <p className="text-xs text-slate-300">Distance d = √((9-1)² + (7-1)²) = √(8² + 6²) = 10 km.</p>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          {!isCompleted ? (
            <button
              onClick={handleNextStep}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-accent-cyan text-white text-xs font-bold shadow-glow-blue hover:from-brand-500 hover:to-cyan-400 transition-all cursor-pointer"
            >
              {currentStep === 3 ? 'Execute Final Route' : 'Advance Mission Step'}
            </button>
          ) : (
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm bg-emerald-500/10 px-4 py-2 rounded-xl border border-emerald-500/30">
              <Award className="w-4 h-4" />
              <span>City Navigation Mission Accomplished!</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
