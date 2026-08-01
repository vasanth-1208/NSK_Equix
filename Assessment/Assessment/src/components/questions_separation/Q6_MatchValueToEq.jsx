import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { RefreshCw } from 'lucide-react';

export function Q6_MatchValueToEq({ onStateChange, state, soundEnabled = false }) {
  const [assigned, setAssigned] = useState(state?.assigned || { e1: null, e2: null, e3: null });
  const [selectedVal, setSelectedVal] = useState(null);

  const values = ["5", "6", "7", "8"];

  const handleAssign = (eqId) => {
    if (!selectedVal) return;
    if (soundEnabled) soundEffects.playSnap();

    const newAssigned = { ...assigned, [eqId]: selectedVal };
    setAssigned(newAssigned);

    const isCorrect =
      newAssigned.e1 === "5" &&
      newAssigned.e2 === "6" &&
      newAssigned.e3 === "5";

    onStateChange({ assigned: newAssigned }, isCorrect);
  };

  const handleReset = () => {
    setAssigned({ e1: null, e2: null, e3: null });
    setSelectedVal(null);
    onStateChange({ assigned: { e1: null, e2: null, e3: null } }, false);
  };

  const eqList = [
    { id: 'e1', eq: '2x = 10', expected: '5' },
    { id: 'e2', eq: '3x = 18', expected: '6' },
    { id: 'e3', eq: '4x = 20', expected: '5' }
  ];

  return (
    <div className="flex flex-col items-center gap-6 py-3">
      {/* Equations List */}
      <div className="w-full max-w-xl flex flex-col gap-4">
        {eqList.map((item) => {
          const val = assigned[item.id];
          return (
            <div
              key={item.id}
              className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between gap-4"
            >
              <div className="font-mono text-lg font-bold text-slate-800">
                {item.eq}
              </div>

              <div
                onClick={() => handleAssign(item.id)}
                className={`w-28 h-12 rounded-xl border-2 border-dashed flex items-center justify-center font-mono font-extrabold text-lg transition-all cursor-pointer ${
                  val
                    ? 'bg-blue-50 border-blue-500 text-blue-800 shadow-sm'
                    : 'bg-slate-50 border-slate-300 text-slate-400 hover:border-blue-400'
                }`}
              >
                {val || (selectedVal ? `Assign ${selectedVal}` : 'Drop x = ?')}
              </div>
            </div>
          );
        })}
      </div>

      {/* Available Values */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">Select Value Card:</span>
        {values.map((v, i) => {
          const isSelected = selectedVal === v;
          return (
            <button
              key={i}
              onClick={() => {
                if (soundEnabled) soundEffects.playSnap();
                setSelectedVal(isSelected ? null : v);
              }}
              className={`w-12 h-12 rounded-xl font-mono text-lg font-extrabold border shadow-sm transition-all ${
                isSelected
                  ? 'bg-blue-600 text-white border-blue-700 scale-105 shadow-blue-500/20'
                  : 'bg-white hover:bg-blue-50 text-blue-700 border-slate-200 hover:border-blue-300'
              }`}
            >
              {v}
            </button>
          );
        })}

        {Object.values(assigned).some(v => v !== null) && (
          <button onClick={handleReset} className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors ml-1">
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

