import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { Scale, MinusCircle, PlusCircle, Divide, RefreshCw, CheckCircle2 } from 'lucide-react';

export function Q6_BalanceScale({ onStateChange, state, soundEnabled = false }) {
  // Left: xMultiplier * x + leftUnits. Right: rightUnits
  const [leftXCount, setLeftXCount] = useState(state?.leftXCount ?? 2);
  const [leftUnits, setLeftUnits] = useState(state?.leftUnits ?? 3);
  const [rightUnits, setRightUnits] = useState(state?.rightUnits ?? 9);
  const [dividedByTwo, setDividedByTwo] = useState(state?.dividedByTwo ?? false);

  // Assuming x = 3 for weight physics
  const actualXValue = 3;
  const leftTotalWeight = leftXCount * actualXValue + leftUnits;
  const rightTotalWeight = rightUnits;

  // Calculate tilt angle in degrees: negative = left heavier, positive = right heavier
  const diff = rightTotalWeight - leftTotalWeight;
  const tiltAngle = Math.max(-14, Math.min(14, diff * 3));

  const updateParentState = (xCount, lUnits, rUnits, divTwo) => {
    // Solved condition: left has 1 x, 0 units, right has 3 units
    const isSolved = xCount === 1 && lUnits === 0 && rUnits === 3;
    onStateChange({
      leftXCount: xCount,
      leftUnits: lUnits,
      rightUnits: rUnits,
      dividedByTwo: divTwo
    }, isSolved);
  };

  const handleRemoveUnitBothSides = () => {
    if (leftUnits <= 0 || rightUnits <= 0) return;
    if (soundEnabled) soundEffects.playSnap();
    const newL = leftUnits - 1;
    const newR = rightUnits - 1;
    setLeftUnits(newL);
    setRightUnits(newR);
    updateParentState(leftXCount, newL, newR, dividedByTwo);
  };

  const handleAddUnitBothSides = () => {
    if (soundEnabled) soundEffects.playSnap();
    const newL = leftUnits + 1;
    const newR = rightUnits + 1;
    setLeftUnits(newL);
    setRightUnits(newR);
    updateParentState(leftXCount, newL, newR, dividedByTwo);
  };

  const handleDivideByTwo = () => {
    if (leftXCount % 2 !== 0 || leftUnits % 2 !== 0 || rightUnits % 2 !== 0) return;
    if (soundEnabled) soundEffects.playSnap();
    const newX = leftXCount / 2;
    const newL = leftUnits / 2;
    const newR = rightUnits / 2;
    setLeftXCount(newX);
    setLeftUnits(newL);
    setRightUnits(newR);
    setDividedByTwo(true);
    updateParentState(newX, newL, newR, true);
  };

  const handleReset = () => {
    setLeftXCount(2);
    setLeftUnits(3);
    setRightUnits(9);
    setDividedByTwo(false);
    updateParentState(2, 3, 9, false);
  };

  return (
    <div className="flex flex-col items-center gap-6 py-3">
      {/* Equation Status Bar */}
      <div className="text-center font-mono text-base md:text-lg font-bold text-slate-800 bg-white px-5 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
        <Scale className="w-5 h-5 text-blue-600" />
        <span>
          Scale Model: <span className="text-blue-600">{leftXCount > 0 ? `${leftXCount}x` : ''}{leftUnits > 0 ? ` + ${leftUnits}` : ''} = {rightUnits}</span>
        </span>
      </div>

      {/* Physics SVG Balance Scale */}
      <div className="w-full max-w-lg bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative flex flex-col items-center overflow-hidden">
        {/* Balance Fulcrum & Beam */}
        <div className="w-full flex flex-col items-center justify-center py-6">
          {/* Rotating Beam */}
          <div
            className="w-full max-w-sm h-3 bg-slate-700 rounded-full relative transition-transform duration-500 ease-out origin-center flex justify-between items-center px-4"
            style={{ transform: `rotate(${tiltAngle}deg)` }}
          >
            {/* Left Pan Hanger */}
            <div className="absolute left-4 top-3 flex flex-col items-center origin-top" style={{ transform: `rotate(${-tiltAngle}deg)` }}>
              <div className="w-0.5 h-16 bg-slate-400" />
              {/* Left Pan Container */}
              <div className="w-36 min-h-[70px] bg-blue-50 border-2 border-blue-400 rounded-b-2xl p-2 flex flex-wrap items-center justify-center gap-1.5 shadow-md">
                {/* X Blocks */}
                {Array.from({ length: leftXCount }).map((_, i) => (
                  <div key={`x-${i}`} className="w-9 h-9 bg-blue-600 text-white rounded-lg flex items-center justify-center font-mono font-extrabold text-sm shadow-sm animate-bounce-short">
                    x
                  </div>
                ))}
                {/* Unit Blocks */}
                {Array.from({ length: leftUnits }).map((_, i) => (
                  <div key={`lu-${i}`} className="w-6 h-6 bg-amber-400 text-amber-950 rounded-md flex items-center justify-center font-mono font-bold text-xs shadow-sm">
                    1
                  </div>
                ))}
              </div>
            </div>

            {/* Right Pan Hanger */}
            <div className="absolute right-4 top-3 flex flex-col items-center origin-top" style={{ transform: `rotate(${-tiltAngle}deg)` }}>
              <div className="w-0.5 h-16 bg-slate-400" />
              {/* Right Pan Container */}
              <div className="w-36 min-h-[70px] bg-emerald-50 border-2 border-emerald-400 rounded-b-2xl p-2 flex flex-wrap items-center justify-center gap-1.5 shadow-md">
                {Array.from({ length: rightUnits }).map((_, i) => (
                  <div key={`ru-${i}`} className="w-6 h-6 bg-amber-400 text-amber-950 rounded-md flex items-center justify-center font-mono font-bold text-xs shadow-sm">
                    1
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Central Fulcrum Stand */}
          <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[40px] border-b-slate-700 mt-2" />
        </div>

        {/* Equilibrium Indicator */}
        <div className={`mt-14 text-xs font-bold px-3 py-1 rounded-full border ${
          tiltAngle === 0
            ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
            : 'bg-amber-100 text-amber-800 border-amber-300'
        }`}>
          {tiltAngle === 0 ? '✔ Scale is Balanced (Equilibrium)' : 'Scale is Unbalanced'}
        </div>
      </div>

      {/* Interactive Control Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={handleRemoveUnitBothSides}
          disabled={leftUnits <= 0 || rightUnits <= 0}
          className="btn-secondary text-xs"
        >
          <MinusCircle className="w-4 h-4 text-rose-500" />
          <span>Remove 1 Block from Both Sides</span>
        </button>

        <button
          onClick={handleDivideByTwo}
          disabled={leftXCount % 2 !== 0 || leftUnits % 2 !== 0 || rightUnits % 2 !== 0}
          className="btn-secondary text-xs"
        >
          <Divide className="w-4 h-4 text-blue-600" />
          <span>Divide Both Sides by 2</span>
        </button>

        <button
          onClick={handleReset}
          className="btn-outline text-xs text-slate-500"
          title="Reset Scale"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}

