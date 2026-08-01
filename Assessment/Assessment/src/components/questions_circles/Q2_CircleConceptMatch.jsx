import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { Link2, RefreshCw } from 'lucide-react';

export function Q2_CircleConceptMatch({ onStateChange, state, soundEnabled = false }) {
  const [connections, setConnections] = useState(state?.connections || {});
  const [selectedLeft, setSelectedLeft] = useState(null);

  const leftItems = [
    { id: 'cp1', label: 'Radius (Centre to Edge)' },
    { id: 'cp2', label: 'Diameter (Full Width)' },
    { id: 'cp3', label: 'Arc (Curved Edge Portion)' },
    { id: 'cp4', label: 'Sector (Pie Slice)' },
    { id: 'cp5', label: 'Tangent (Touches 1 Point)' }
  ];

  const rightItems = [
    { id: 'ro2', label: 'Full Pizza Width 🍕' },
    { id: 'ro1', label: 'Bicycle Wheel Spoke 🚲' },
    { id: 'ro4', label: 'Slice of Pizza 🍕' },
    { id: 'ro3', label: 'Rainbow Curve 🌈' },
    { id: 'ro5', label: 'Car Tyre touching Road 🚗' }
  ];

  const expectedPairs = {
    cp1: 'ro1',
    cp2: 'ro2',
    cp3: 'ro3',
    cp4: 'ro4',
    cp5: 'ro5'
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
        Click a concept on the left, then click its matching real-world object on the right.
      </div>

      <div className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Circle Concepts */}
        <div className="flex flex-col gap-2.5">
          <h3 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider mb-1">Circle Concept</h3>
          {leftItems.map((item) => {
            const isSelected = selectedLeft === item.id;
            const isConnected = !!connections[item.id];
            return (
              <button
                key={item.id}
                onClick={() => handleLeftClick(item.id)}
                className={`p-3.5 rounded-xl font-mono text-xs md:text-sm font-bold text-left transition-all border flex items-center justify-between shadow-sm ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-700 ring-4 ring-blue-500/20 scale-[1.02]'
                    : isConnected
                    ? 'bg-blue-50 text-blue-800 border-blue-300'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-blue-400'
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

        {/* Right Real-World Objects */}
        <div className="flex flex-col gap-2.5">
          <h3 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider mb-1">Real-World Object</h3>
          {rightItems.map((item) => {
            const connectedLeftId = Object.keys(connections).find(k => connections[k] === item.id);
            const isConnected = !!connectedLeftId;
            return (
              <button
                key={item.id}
                onClick={() => handleRightClick(item.id)}
                className={`p-3.5 rounded-xl text-xs md:text-sm font-semibold text-left transition-all border flex items-center justify-between shadow-sm ${
                  isConnected
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                    : selectedLeft
                    ? 'bg-white text-slate-800 border-blue-300 hover:bg-blue-50 animate-pulse-subtle'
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
        <button onClick={handleReset} className="btn-outline text-xs text-slate-500">
          <RefreshCw className="w-3.5 h-3.5" /> Reset Connections
        </button>
      )}
    </div>
  );
}

