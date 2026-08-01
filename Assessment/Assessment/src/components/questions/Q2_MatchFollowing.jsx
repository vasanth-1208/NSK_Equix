import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { Link2, RefreshCw } from 'lucide-react';

export function Q2_MatchFollowing({ onStateChange, state, questionData, soundEnabled = false }) {
  // Connections map: { leftId: rightId }
  const [connections, setConnections] = useState(state?.connections || {});
  const [selectedLeft, setSelectedLeft] = useState(null);

  const leftItems = [
    { id: 'eq1', label: 'y = 2x + 1' },
    { id: 'eq2', label: 'y = -x + 3' },
    { id: 'eq3', label: 'y = 0.5x - 2' },
    { id: 'eq4', label: 'y = 4' }
  ];

  const rightItems = [
    { id: 'prop2', label: 'Negative slope m = -1, Intercept (0, 3)' },
    { id: 'prop1', label: 'Slope m = 2, Y-Intercept (0, 1)' },
    { id: 'prop4', label: 'Horizontal Line with zero slope m = 0' },
    { id: 'prop3', label: 'Shallow positive slope m = 0.5, Intercept (0, -2)' }
  ];

  const expectedPairs = {
    eq1: 'prop1',
    eq2: 'prop2',
    eq3: 'prop3',
    eq4: 'prop4'
  };

  const handleLeftClick = (id) => {
    if (soundEnabled) soundEffects.playSnap();
    setSelectedLeft(id);
  };

  const handleRightClick = (rightId) => {
    if (!selectedLeft) return;
    if (soundEnabled) soundEffects.playSnap();

    const newConns = { ...connections, [selectedLeft]: rightId };
    setConnections(newConns);
    setSelectedLeft(null);

    // Check correctness
    let correctCount = 0;
    Object.keys(expectedPairs).forEach((lId) => {
      if (newConns[lId] === expectedPairs[lId]) correctCount++;
    });

    const isAllCorrect = Object.keys(expectedPairs).length === correctCount;
    onStateChange({ connections: newConns }, isAllCorrect);
  };

  const handleReset = () => {
    setConnections({});
    setSelectedLeft(null);
    onStateChange({ connections: {} }, false);
  };

  return (
    <div className="flex flex-col items-center gap-5 py-3">
      <div className="text-xs font-bold text-slate-500 bg-blue-50 px-3 py-1 rounded-full border border-blue-100 flex items-center gap-1.5">
        <Link2 className="w-3.5 h-3.5 text-blue-600" />
        Click an equation on the left, then click its matching property on the right.
      </div>

      <div className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-6 relative">
        {/* Left Side: Equations */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider mb-1">Equations</h3>
          {leftItems.map((item) => {
            const isSelected = selectedLeft === item.id;
            const isConnected = !!connections[item.id];

            return (
              <button
                key={item.id}
                onClick={() => handleLeftClick(item.id)}
                className={`p-4 rounded-xl font-mono text-base font-bold text-left transition-all border flex items-center justify-between shadow-sm ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-700 ring-4 ring-blue-500/20 scale-[1.02]'
                    : isConnected
                    ? 'bg-blue-50 text-blue-800 border-blue-300'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-blue-400 hover:bg-slate-50'
                }`}
              >
                <span>{item.label}</span>
                <span className={`w-3.5 h-3.5 rounded-full border-2 ${
                  isConnected ? 'bg-blue-600 border-white' : 'border-slate-300'
                }`} />
              </button>
            );
          })}
        </div>

        {/* Right Side: Properties */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider mb-1">Graph Properties</h3>
          {rightItems.map((item) => {
            const connectedLeftId = Object.keys(connections).find(k => connections[k] === item.id);
            const isConnected = !!connectedLeftId;

            return (
              <button
                key={item.id}
                onClick={() => handleRightClick(item.id)}
                className={`p-4 rounded-xl text-xs md:text-sm font-semibold text-left transition-all border flex items-center justify-between shadow-sm ${
                  isConnected
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                    : selectedLeft
                    ? 'bg-white text-slate-800 border-blue-300 hover:bg-blue-50/50 animate-pulse-subtle'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                <span className={`w-3.5 h-3.5 rounded-full border-2 mr-2 shrink-0 ${
                  isConnected ? 'bg-emerald-600 border-white' : 'border-slate-300'
                }`} />
                <span className="leading-snug">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {Object.keys(connections).length > 0 && (
        <button
          onClick={handleReset}
          className="btn-outline text-xs text-slate-500 mt-2"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Connections</span>
        </button>
      )}
    </div>
  );
}

