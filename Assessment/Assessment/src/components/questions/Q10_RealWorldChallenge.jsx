import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { Navigation, DollarSign, RefreshCw } from 'lucide-react';

export function Q10_RealWorldChallenge({ onStateChange, state, soundEnabled = false }) {
  const [rateSlot, setRateSlot] = useState(state?.rateSlot || null); // expected 2
  const [baseSlot, setBaseSlot] = useState(state?.baseSlot || null); // expected 5
  const [distanceKm, setDistanceKm] = useState(10);

  const availableValues = [2, 5, 10, 3];

  const updateParentState = (rate, base) => {
    const isCorrect = rate === 2 && base === 5;
    onStateChange({ rateSlot: rate, baseSlot: base }, isCorrect);
  };

  const handleSelectValue = (val) => {
    if (soundEnabled) soundEffects.playSnap();

    if (rateSlot === null) {
      setRateSlot(val);
      updateParentState(val, baseSlot);
    } else if (baseSlot === null) {
      setBaseSlot(val);
      updateParentState(rateSlot, val);
    }
  };

  const handleClearSlot = (slotType) => {
    if (soundEnabled) soundEffects.playSnap();
    if (slotType === 'rate') {
      setRateSlot(null);
      updateParentState(null, baseSlot);
    } else {
      setBaseSlot(null);
      updateParentState(rateSlot, null);
    }
  };

  const handleReset = () => {
    setRateSlot(null);
    setBaseSlot(null);
    updateParentState(null, null);
  };

  // Real-time simulated cost
  const simulatedCost = (rateSlot !== null ? rateSlot : 0) * distanceKm + (baseSlot !== null ? baseSlot : 0);

  return (
    <div className="flex flex-col items-center gap-6 py-2">
      {/* Scenario Brief */}
      <div className="w-full max-w-xl bg-blue-50/80 p-4 rounded-2xl border border-blue-100 flex items-start gap-3">
        <Navigation className="w-6 h-6 text-blue-600 shrink-0 mt-1" />
        <div className="text-xs md:text-sm text-slate-700 leading-relaxed font-medium">
          <span className="font-bold text-slate-900 block mb-0.5">Drone Delivery Scenario:</span>
          A delivery drone service charges a <span className="font-bold text-blue-700">$5 Base Fare</span> plus a rate of <span className="font-bold text-blue-700">$2 per kilometer</span>. Formulate the total cost model <span className="font-mono font-bold text-slate-900">C(k)</span>.
        </div>
      </div>

      {/* Equation Formulation Workspace */}
      <div className="w-full max-w-xl bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center gap-4">
        <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Construct Equation C(k)</h4>

        <div className="flex items-center justify-center gap-2 md:gap-3 text-lg md:text-xl font-mono font-extrabold text-slate-800">
          <span>C(k) = (</span>

          {/* Rate Slot */}
          <button
            onClick={() => handleClearSlot('rate')}
            className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center text-xl transition-all shadow-sm ${
              rateSlot !== null
                ? 'bg-blue-600 text-white border-blue-700'
                : 'bg-slate-50 border-dashed border-slate-300 text-slate-400 hover:border-blue-400'
            }`}
          >
            {rateSlot !== null ? rateSlot : '?'}
          </button>

          <span>× k ) +</span>

          {/* Base Fare Slot */}
          <button
            onClick={() => handleClearSlot('base')}
            className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center text-xl transition-all shadow-sm ${
              baseSlot !== null
                ? 'bg-blue-600 text-white border-blue-700'
                : 'bg-slate-50 border-dashed border-slate-300 text-slate-400 hover:border-blue-400'
            }`}
          >
            {baseSlot !== null ? baseSlot : '?'}
          </button>
        </div>

        {/* Draggable/Selectable Value Bank */}
        <div className="flex items-center gap-3 mt-2">
          <span className="text-xs font-bold text-slate-400">Available Numbers:</span>
          {availableValues.map((val, idx) => {
            const isUsed = rateSlot === val || baseSlot === val;
            return (
              <button
                key={idx}
                disabled={isUsed}
                onClick={() => handleSelectValue(val)}
                className={`w-10 h-10 rounded-xl font-mono font-extrabold text-base border shadow-sm transition-all ${
                  isUsed
                    ? 'opacity-30 bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                    : 'bg-white hover:bg-blue-50 text-blue-700 border-slate-200 hover:border-blue-400 hover:scale-105'
                }`}
              >
                {val}
              </button>
            );
          })}

          {(rateSlot !== null || baseSlot !== null) && (
            <button
              onClick={handleReset}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors ml-1"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Interactive Delivery Distance Simulator */}
      <div className="w-full max-w-xl bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-3">
        <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-slate-500">
          <span>Live Distance Simulator</span>
          <span className="font-mono text-blue-600 font-bold">{distanceKm} km</span>
        </div>

        {/* Range Slider */}
        <input
          type="range"
          min={1}
          max={20}
          value={distanceKm}
          onChange={(e) => setDistanceKm(Number(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />

        {/* Simulation Output Box */}
        <div className="flex items-center justify-between bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-100 text-xs font-mono">
          <div className="text-slate-600">
            Calculated Delivery Cost:
          </div>
          <div className="text-base font-extrabold text-emerald-700 flex items-center gap-0.5">
            <DollarSign className="w-4 h-4 text-emerald-600" />
            <span>{simulatedCost}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

