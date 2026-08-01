import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { Target, MapPin, RefreshCw } from 'lucide-react';

export function Q7_CoordinatePlacement({ onStateChange, state, soundEnabled = false }) {
  const targetX = 4;
  const targetY = 2;

  const minVal = -6;
  const maxVal = 6;
  const gridSize = 320;

  const [currentPos, setCurrentPos] = useState(state?.currentPos || { x: 0, y: 0 });

  const mathToSvg = (x, y) => {
    const cx = ((x - minVal) / (maxVal - minVal)) * gridSize;
    const cy = gridSize - ((y - minVal) / (maxVal - minVal)) * gridSize;
    return { cx, cy };
  };

  const handleGridClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const mathX = Math.round(minVal + (clickX / gridSize) * (maxVal - minVal));
    const mathY = Math.round(maxVal - (clickY / gridSize) * (maxVal - minVal));

    if (mathX < minVal || mathX > maxVal || mathY < minVal || mathY > maxVal) return;

    if (soundEnabled) soundEffects.playSnap();

    const newPos = { x: mathX, y: mathY };
    setCurrentPos(newPos);

    const isCorrect = mathX === targetX && mathY === targetY;
    onStateChange({ currentPos: newPos }, isCorrect);
  };

  const handleReset = () => {
    setCurrentPos({ x: 0, y: 0 });
    onStateChange({ currentPos: { x: 0, y: 0 } }, false);
  };

  const { cx, cy } = mathToSvg(currentPos.x, currentPos.y);

  return (
    <div className="flex flex-col items-center gap-5 py-2">
      {/* Target Prompt Banner */}
      <div className="text-center font-mono text-base font-bold text-slate-800 bg-white px-5 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2">
        <Target className="w-5 h-5 text-rose-500" />
        <span>Target Coordinates: <span className="text-rose-600 font-extrabold">(4, 2)</span></span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* SVG Grid */}
        <div className="relative bg-white rounded-2xl p-4 border border-slate-200 shadow-md select-none">
          <svg
            width={gridSize}
            height={gridSize}
            onClick={handleGridClick}
            className="cursor-pointer overflow-visible"
          >
            {/* Grid lines */}
            {Array.from({ length: maxVal - minVal + 1 }).map((_, i) => {
              const val = minVal + i;
              const { cx: gridCx, cy: gridCy } = mathToSvg(val, val);
              return (
                <React.Fragment key={val}>
                  <line x1={gridCx} y1={0} x2={gridCx} y2={gridSize} stroke={val === 0 ? '#0f172a' : '#e2e8f0'} strokeWidth={val === 0 ? 2 : 1} />
                  <line x1={0} y1={gridCy} x2={gridSize} y2={gridCy} stroke={val === 0 ? '#0f172a' : '#e2e8f0'} strokeWidth={val === 0 ? 2 : 1} />
                  
                  {/* Axis tick labels */}
                  {val !== 0 && (
                    <>
                      <text x={gridCx} y={mathToSvg(0, 0).cy + 14} fontSize="9" fill="#64748b" textAnchor="middle">{val}</text>
                      <text x={mathToSvg(0, 0).cx - 10} y={gridCy + 3} fontSize="9" fill="#64748b" textAnchor="end">{val}</text>
                    </>
                  )}
                </React.Fragment>
              );
            })}

            {/* Target Hint Glow circle at (4,2) */}
            <circle
              cx={mathToSvg(targetX, targetY).cx}
              cy={mathToSvg(targetX, targetY).cy}
              r={12}
              fill="rgba(244, 63, 94, 0.15)"
              stroke="#f43f5e"
              strokeDasharray="3 3"
              className="animate-pulse"
            />

            {/* Current Position Marker */}
            <g className="transition-all duration-200">
              <circle cx={cx} cy={cy} r={8} fill="#2563eb" stroke="#ffffff" strokeWidth={2} className="shadow-lg" />
              <text x={cx + 12} y={cy - 10} fill="#1e3a8a" fontSize="12" fontWeight="extrabold" fontFamily="monospace">
                ({currentPos.x}, {currentPos.y})
              </text>
            </g>
          </svg>
        </div>

        {/* Live Coordinate Status Card */}
        <div className="w-full md:w-52 bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-3">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Position Feedback</h4>

          <div className="text-sm font-semibold text-slate-700">
            Current: <span className="font-mono text-blue-600 font-bold">({currentPos.x}, {currentPos.y})</span>
          </div>

          <div className="text-xs font-medium text-slate-500 space-y-1">
            <div>X Distance: <span className="font-mono">{currentPos.x - targetX}</span></div>
            <div>Y Distance: <span className="font-mono">{currentPos.y - targetY}</span></div>
          </div>

          <button
            onClick={handleReset}
            className="btn-outline text-xs mt-2 text-slate-500"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset Marker
          </button>
        </div>
      </div>
    </div>
  );
}

