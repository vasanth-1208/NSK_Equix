import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { Link2, RefreshCw } from 'lucide-react';

export function Q2_SeparationMatching({ onStateChange, state, soundEnabled = false }) {
  const [connections, setConnections] = useState(state?.connections || {});
  const [selectedLeft, setSelectedLeft] = useState(null);

  const leftItems = [
    { id: 'm1', label: 'd = |x₂ - x₁|' },
    { id: 'm2', label: 'd = √((x₂-x₁)² + (y₂-y₁)²)' },
    { id: 'm3', label: 'V = length × width × height' },
    { id: 'm4', label: 'A = length × width' }
  ];

  const rightItems = [
    { id: 'r2', label: '2D Euclidean Plane (Kilometers / Miles)' },
    { id: 'r1', label: '1D Linear Distance (Meters / cm)' },
    { id: 'r4', label: '2D Surface Area (Square Meters m²)' },
    { id: 'r3', label: '3D Volumetric Capacity (Litres / cm³)' }
  ];

  const expectedPairs = {
    m1: 'r1',
    m2: 'r2',
    m3: 'r3',
    m4: 'r4'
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
        Click a formula on the left, then click its corresponding measurement domain on the right.
      </div>

      <div className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Formulas */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider mb-1">Formula</h3>
          {leftItems.map((item) => {
            const isSelected = selectedLeft === item.id;
            const isConnected = !!connections[item.id];
            return (
              <button
                key={item.id}
                onClick={() => handleLeftClick(item.id)}
                className={`p-4 rounded-xl font-mono text-xs md:text-sm font-bold text-left transition-all border flex items-center justify-between shadow-sm ${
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

        {/* Right Measurement Domains */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider mb-1">Measurement Domain</h3>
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

