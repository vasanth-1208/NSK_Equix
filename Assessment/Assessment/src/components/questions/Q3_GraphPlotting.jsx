import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { MousePointer, RefreshCw, CheckCircle2 } from 'lucide-react';

export function Q3_GraphPlotting({ onStateChange, state, soundEnabled = false }) {
  const [points, setPoints] = useState(state?.points || []);

  // Grid bounds: -5 to +5 on both axes
  const minVal = -5;
  const maxVal = 5;
  const step = 1;
  const gridSize = 320; // SVG canvas dimension

  // Convert (x, y) math coords to SVG canvas (cx, cy)
  const mathToSvg = (x, y) => {
    const cx = ((x - minVal) / (maxVal - minVal)) * gridSize;
    const cy = gridSize - ((y - minVal) / (maxVal - minVal)) * gridSize;
    return { cx, cy };
  };

  const handleGridClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Nearest integer grid coordinate
    const mathX = Math.round(minVal + (clickX / gridSize) * (maxVal - minVal));
    const mathY = Math.round(maxVal - (clickY / gridSize) * (maxVal - minVal));

    if (mathX < minVal || mathX > maxVal || mathY < minVal || mathY > maxVal) return;

    if (soundEnabled) soundEffects.playSnap();

    let newPoints = [...points];
    // If already 2 points, reset to first point
    if (newPoints.length >= 2) {
      newPoints = [{ x: mathX, y: mathY }];
    } else {
      // Prevent duplicate point placement
      if (!newPoints.some(p => p.x === mathX && p.y === mathY)) {
        newPoints.push({ x: mathX, y: mathY });
      }
    }

    setPoints(newPoints);

    // Validate if 2 points define y = 2x + 1
    if (newPoints.length === 2) {
      const [p1, p2] = newPoints;
      // Slope calculation
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      if (dx !== 0) {
        const slope = dy / dx;
        const intercept = p1.y - slope * p1.x;
        const isCorrect = slope === 2 && intercept === 1;
        onStateChange({ points: newPoints, slope, intercept }, isCorrect);
      } else {
        onStateChange({ points: newPoints }, false);
      }
    } else {
      onStateChange({ points: newPoints }, false);
    }
  };

  const handleReset = () => {
    setPoints([]);
    onStateChange({ points: [] }, false);
  };

  // Calculate line endpoints for SVG if 2 points are set
  let lineCoords = null;
  if (points.length === 2) {
    const [p1, p2] = points;
    const dx = p2.x - p1.x;
    if (dx !== 0) {
      const slope = (p2.y - p1.y) / dx;
      const intercept = p1.y - slope * p1.x;
      // Extrapolate line from x = -5 to x = 5
      const yStart = slope * minVal + intercept;
      const yEnd = slope * maxVal + intercept;
      lineCoords = {
        start: mathToSvg(minVal, yStart),
        end: mathToSvg(maxVal, yEnd)
      };
    }
  }

  return (
    <div className="flex flex-col items-center gap-4 py-2">
      <div className="text-xs font-semibold text-slate-500 bg-blue-50 px-3 py-1 rounded-full border border-blue-100 flex items-center gap-1.5">
        <MousePointer className="w-3.5 h-3.5 text-blue-600" />
        Click any 2 points on the grid to plot line <span className="font-mono font-bold text-blue-700">y = 2x + 1</span>.
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Interactive SVG Canvas */}
        <div className="relative bg-white rounded-2xl p-4 border border-slate-200 shadow-md">
          <svg
            width={gridSize}
            height={gridSize}
            onClick={handleGridClick}
            className="cursor-crosshair overflow-visible select-none"
          >
            {/* Grid lines */}
            {Array.from({ length: maxVal - minVal + 1 }).map((_, i) => {
              const val = minVal + i;
              const { cx, cy } = mathToSvg(val, val);
              return (
                <React.Fragment key={val}>
                  {/* Vertical grid line */}
                  <line
                    x1={cx}
                    y1={0}
                    x2={cx}
                    y2={gridSize}
                    stroke={val === 0 ? '#1e293b' : '#e2e8f0'}
                    strokeWidth={val === 0 ? 2 : 1}
                  />
                  {/* Horizontal grid line */}
                  <line
                    x1={0}
                    y1={cy}
                    x2={gridSize}
                    y2={cy}
                    stroke={val === 0 ? '#1e293b' : '#e2e8f0'}
                    strokeWidth={val === 0 ? 2 : 1}
                  />
                </React.Fragment>
              );
            })}

            {/* Plotted Line */}
            {lineCoords && (
              <line
                x1={lineCoords.start.cx}
                y1={lineCoords.start.cy}
                x2={lineCoords.end.cx}
                y2={lineCoords.end.cy}
                stroke="#2563eb"
                strokeWidth={3.5}
                strokeLinecap="round"
                className="animate-fade-in"
              />
            )}

            {/* Plotted Points */}
            {points.map((p, idx) => {
              const { cx, cy } = mathToSvg(p.x, p.y);
              return (
                <g key={idx} className="animate-bounce-short">
                  <circle cx={cx} cy={cy} r={7} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />
                  <text
                    x={cx + 10}
                    y={cy - 10}
                    fill="#1e3a8a"
                    fontSize="11"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    ({p.x}, {p.y})
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Live Calculation Output Card */}
        <div className="w-full md:w-56 bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-3">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Current Plot Status</h4>
          
          <div className="text-sm font-semibold text-slate-700">
            Points Selected: <span className="font-mono text-blue-600">{points.length} / 2</span>
          </div>

          {points.length === 2 && (
            <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs font-mono">
              <div className="text-slate-600">P1: ({points[0].x}, {points[0].y})</div>
              <div className="text-slate-600">P2: ({points[1].x}, {points[1].y})</div>
              
              {lineCoords && (
                <div className="mt-2 pt-2 border-t border-slate-100 font-bold text-slate-800">
                  Calculated Equation:
                  <div className="text-blue-700 font-extrabold text-sm mt-0.5">
                    y = {points[1].x !== points[0].x ? `${(points[1].y - points[0].y)/(points[1].x - points[0].x)}x + ${(points[0].y - ((points[1].y - points[0].y)/(points[1].x - points[0].x))*points[0].x)}` : 'Undefined'}
                  </div>
                </div>
              )}
            </div>
          )}

          {points.length > 0 && (
            <button
              onClick={handleReset}
              className="btn-outline text-xs mt-2 text-slate-500"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Clear Points
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

