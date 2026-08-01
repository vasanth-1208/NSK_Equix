import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { ArrowDown, RefreshCw } from 'lucide-react';

export function Q9_MissingStep({ onStateChange, state, soundEnabled = false }) {
  const [selectedStep, setSelectedStep] = useState(state?.selectedStep || null);

  const options = [
    { id: 's1', label: '2x = 6', isCorrect: true },
    { id: 's2', label: '2x = 18', isCorrect: false },
    { id: 's3', label: 'x + 6 = 6', isCorrect: false },
    { id: 's4', label: 'x = 6', isCorrect: false }
  ];

  const handleSelect = (option) => {
    if (soundEnabled) soundEffects.playSnap();
    setSelectedStep(option);
    onStateChange({ selectedStep: option }, option.isCorrect);
  };

  const handleReset = () => {
    setSelectedStep(null);
    onStateChange({ selectedStep: null }, false);
  };

  return (
    <div className="flex flex-col items-center gap-6 py-3">
      {/* Proof Derivation Flow */}
      <div className="w-full max-w-md bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col items-center gap-3">
        {/* Step 1 */}
        <div className="w-full bg-slate-100 py-3 rounded-xl text-center font-mono text-lg font-bold text-slate-800 border border-slate-200">
          Step 1: <span className="text-blue-700">2x + 6 = 12</span>
        </div>

        <ArrowDown className="w-5 h-5 text-blue-500 animate-bounce" />

        {/* Step 2 Missing Slot */}
        <div
          className={`w-full py-4 rounded-xl border-2 border-dashed flex items-center justify-center font-mono text-xl font-extrabold transition-all ${
            selectedStep
              ? 'bg-blue-50 border-blue-500 text-blue-800 shadow-sm'
              : 'bg-slate-50 border-slate-300 text-slate-400'
          }`}
        >
          {selectedStep ? (
            <span>Step 2: {selectedStep.label}</span>
          ) : (
            <span className="text-sm font-sans font-bold">? Drag or Select Missing Step</span>
          )}
        </div>

        <ArrowDown className="w-5 h-5 text-blue-500 animate-bounce" />

        {/* Step 3 */}
        <div className="w-full bg-slate-100 py-3 rounded-xl text-center font-mono text-lg font-bold text-slate-800 border border-slate-200">
          Step 3: <span className="text-emerald-700">x = 3</span>
        </div>
      </div>

      {/* Available Option Cards */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {options.map((opt) => {
          const isSelected = selectedStep?.id === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => handleSelect(opt)}
              className={`px-5 py-3 rounded-xl font-mono text-lg font-bold border shadow-sm transition-all ${
                isSelected
                  ? 'bg-blue-600 text-white border-blue-700 scale-105 shadow-md shadow-blue-500/20'
                  : 'bg-white hover:bg-blue-50 text-slate-800 border-slate-200 hover:border-blue-300'
              }`}
            >
              {opt.label}
            </button>
          );
        })}

        {selectedStep && (
          <button
            onClick={handleReset}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors ml-2"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

