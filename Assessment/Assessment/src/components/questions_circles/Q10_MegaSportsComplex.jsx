import React, { useState } from 'react';
import { Award, Trophy } from 'lucide-react';

export const Q10_MegaSportsComplex = ({ onStateChange }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setIsCompleted(true);
      if (onStateChange) {
        onStateChange('Sports Complex Completed', true);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <span>Mega Sports Complex Circle Design Mission</span>
          </h4>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30">
            Step {currentStep} of 4
          </span>
        </div>

        <div className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800">
          <div className={`p-2.5 rounded-xl border transition-all ${currentStep === 1 ? 'border-brand-500 bg-brand-500/10' : 'border-slate-800 opacity-60'}`}>
            <span className="text-xs font-bold text-brand-300">1. Center Dot:</span>
            <p className="text-xs text-slate-300">Plot track central origin at (0, 0).</p>
          </div>

          <div className={`p-2.5 rounded-xl border transition-all ${currentStep === 2 ? 'border-cyan-500 bg-cyan-500/10' : 'border-slate-800 opacity-60'}`}>
            <span className="text-xs font-bold text-cyan-400">2. Track Radius:</span>
            <p className="text-xs text-slate-300">Set running track radius r = 50 m (Diameter D = 100 m).</p>
          </div>

          <div className={`p-2.5 rounded-xl border transition-all ${currentStep === 3 ? 'border-emerald-500 bg-emerald-500/10' : 'border-slate-800 opacity-60'}`}>
            <span className="text-xs font-bold text-emerald-400">3. Perimeter Calculation:</span>
            <p className="text-xs text-slate-300">Track perimeter C = 2 × π × 50 ≈ 314 m.</p>
          </div>

          <div className={`p-2.5 rounded-xl border transition-all ${currentStep === 4 ? 'border-purple-500 bg-purple-500/10' : 'border-slate-800 opacity-60'}`}>
            <span className="text-xs font-bold text-purple-300">4. Tangent Road Alignment:</span>
            <p className="text-xs text-slate-300">Align tangent access road at edge point (50, 0).</p>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          {!isCompleted ? (
            <button
              onClick={handleNextStep}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-amber-500 text-white text-xs font-bold shadow-glow-blue hover:from-brand-500 hover:to-amber-400 transition-all cursor-pointer"
            >
              {currentStep === 4 ? 'Complete Complex Design' : 'Advance Design Step'}
            </button>
          ) : (
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm bg-amber-500/10 px-4 py-2 rounded-xl border border-amber-500/30">
              <Award className="w-4 h-4" />
              <span>Sports Complex Circle Mission Completed!</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
