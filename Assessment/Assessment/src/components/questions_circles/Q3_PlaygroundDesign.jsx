import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { Maximize2, RefreshCw, Sparkles } from 'lucide-react';

export function Q3_PlaygroundDesign({ onStateChange, state, soundEnabled = false }) {
  const [radius, setRadius] = useState(state?.radius || 5);
  const [placedItems, setPlacedItems] = useState(state?.placedItems || []);

  const targetRadius = 8;
  const targetDiameter = 16;

  const availableEquipment = [
    { id: 'eq_swing', name: 'Swing 🎡' },
    { id: 'eq_fountain', name: 'Fountain ⛲' },
    { id: 'eq_bench', name: 'Bench 🪑' },
    { id: 'eq_tree', name: 'Tree 🌳' }
  ];

  const handleRadiusChange = (val) => {
    if (soundEnabled) soundEffects.playSnap();
    setRadius(val);
    checkCorrectness(val, placedItems);
  };

  const handleToggleItem = (item) => {
    if (soundEnabled) soundEffects.playSnap();
    let newItems = [...placedItems];
    if (newItems.some(i => i.id === item.id)) {
      newItems = newItems.filter(i => i.id !== item.id);
    } else {
      newItems.push(item);
    }
    setPlacedItems(newItems);
    checkCorrectness(radius, newItems);
  };

  const checkCorrectness = (r, items) => {
    const isCorrect = r === targetRadius && items.length >= 3;
    onStateChange({ radius: r, placedItems: items }, isCorrect);
  };

  const handleReset = () => {
    setRadius(5);
    setPlacedItems([]);
    onStateChange({ radius: 5, placedItems: [] }, false);
  };

  const svgR = radius * 12;

  return (
    <div className="flex flex-col items-center gap-6 py-2">
      <div className="text-center font-mono text-sm font-bold text-slate-800 bg-white px-5 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2">
        <Maximize2 className="w-4 h-4 text-blue-600" />
        <span>Target: Set <span className="text-blue-600">Radius r = 8m</span> (Diameter D = 16m) & Add 3 Equipment Items</span>
      </div>

      <div className="w-full max-w-xl grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Park Canvas */}
        <div className="w-full h-64 bg-slate-50 rounded-2xl border border-slate-200 shadow-md flex items-center justify-center relative overflow-hidden p-4 select-none">
          <svg width="240" height="240" className="overflow-visible">
            {/* Circular Park Boundary */}
            <circle cx="120" cy="120" r={svgR} fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth={3} />

            {/* Center Fountain/Point */}
            <circle cx="120" cy="120" r="5" fill="#047857" />

            {/* Radius Line */}
            <line x1="120" y1="120" x2={120 + svgR} y2="120" stroke="#059669" strokeWidth={2} strokeDasharray="3 2" />
            <text x={120 + svgR / 2} y="112" fontSize="10" fill="#047857" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              r = {radius}m
            </text>

            {/* Placed Equipment Items */}
            {placedItems.map((item, idx) => {
              const angles = [45, 135, 225, 315];
              const rad = (angles[idx % 4] * Math.PI) / 180;
              const px = 120 + (svgR * 0.5) * Math.cos(rad);
              const py = 120 + (svgR * 0.5) * Math.sin(rad);
              return (
                <text key={item.id} x={px} y={py + 5} fontSize="18" textAnchor="middle" className="animate-bounce-short">
                  {item.name.split(' ')[1]}
                </text>
              );
            })}
          </svg>
        </div>

        {/* Controls */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Park Specifications</h4>

          {/* Radius Slider */}
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Radius (r):</span>
              <span className="font-mono text-blue-600">{radius} m</span>
            </div>
            <input
              type="range"
              min={3}
              max={10}
              value={radius}
              onChange={(e) => handleRadiusChange(Number(e.target.value))}
              className="h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div className="text-xs font-mono text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            Calculated Diameter: <span className="font-bold text-slate-900 font-mono">D = 2r = {radius * 2} m</span>
          </div>

          {/* Equipment Toggle Buttons */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-slate-500">Add Equipment ({placedItems.length}/3+):</span>
            <div className="grid grid-cols-2 gap-2">
              {availableEquipment.map((eq) => {
                const isAdded = placedItems.some(i => i.id === eq.id);
                return (
                  <button
                    key={eq.id}
                    onClick={() => handleToggleItem(eq)}
                    className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition-all ${
                      isAdded
                        ? 'bg-emerald-600 text-white border-emerald-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400'
                    }`}
                  >
                    {eq.name}
                  </button>
                );
              })}
            </div>
          </div>

          <button onClick={handleReset} className="btn-outline text-xs mt-1 text-slate-500">
            <RefreshCw className="w-3.5 h-3.5" /> Reset Playground
          </button>
        </div>
      </div>
    </div>
  );
}

