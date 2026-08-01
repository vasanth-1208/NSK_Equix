import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { MousePointer, RefreshCw, Ruler } from 'lucide-react';

export function Q3_GridPlottingSeparation({ onStateChange, state, soundEnabled = false }) {
  const [posA, setPosA] = useState(state?.posA || { x: 0, y: 0 });
  const [posB, setPosB] = useState(state?.posB || { x: 0, y: 0 });
  const [activePoint, setActivePoint] = useState('A'); // 'A' or 'B'

  const targetA = { x: 2, y: 3 };
  const targetB = { x: 7, y: 3 };

  const minVal = 0;
  const maxVal = 9;
  const gridSize = 320;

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

    let newA = posA;
    let newB = posB;

    if (activePoint === 'A') {
      newA = { x: mathX, y: mathY };
      setPosA(newA);
      setActivePoint('B');
    } else {
      newB = { x: mathX, y: mathY };
      setPosB(newB);
      setActivePoint('A');
    }

    const isCorrect =
      (newA.x === targetA.x && newA.y === targetA.y && newB.x === targetB.x && newB.y === targetB.y) ||
      (newB.x === targetA.x && newB.y === targetA.y && newA.x === targetB.x && newA.y === targetB.y);

    onStateChange({ posA: newA, posB: newB }, isCorrect);
  };

  const handleReset = () => {
    setPosA({ x: 0, y: 0 });
    setPosB({ x: 0, y: 0 });
    setActivePoint('A');
    onStateChange({ posA: { x: 0, y: 0 }, posB: { x: 0, y: 0 } }, false);
  };

  // Measured separation distance
  const currentDist = Math.round(
    Math.sqrt(Math.pow(posB.x - posA.x, 2) + Math.pow(posB.y - posA.y, 2)) * 10
  ) / 10;

  const svgA = mathToSvg(posA.x, posA.y);
  const svgB = mathToSvg(posB.x, posB.y);

  return (
    <div className="flex flex-col items-center gap-5 py-2">
      {/* Target Coordinates Banner */}
      <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-sm font-bold text-slate-800 bg-white px-5 py-2 rounded-xl border border-slate-200 shadow-sm">
        <span>Target: <span className="text-blue-600">A(2,3)</span> and <span className="text-blue-600">B(7,3)</span></span>
        <span className="text-slate-400">|</span>
        <span className="text-slate-600">Placing Point: <span className="text-emerald-600 uppercase font-extrabold">{activePoint}</span></span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Interactive SVG Canvas */}
        <div className="relative bg-white rounded-2xl p-4 border border-slate-200 shadow-md select-none">
          <svg width={gridSize} height={gridSize} onClick={handleGridClick} className="cursor-crosshair overflow-visible">
            {/* Grid lines */}
            {Array.from({ length: maxVal - minVal + 1 }).map((_, i) => {
              const val = minVal + i;
              const { cx, cy } = mathToSvg(val, val);
              return (
                <React.Fragment key={val}>
                  <line x1={cx} y1={0} x2={cx} y2={gridSize} stroke="#e2e8f0" strokeWidth={1} />
                  <line x1={0} y1={cy} x2={gridSize} y2={cy} stroke="#e2e8f0" strokeWidth={1} />
                  <text x={cx} y={gridSize + 14} fontSize="9" fill="#94a3b8" textAnchor="middle">{val}</text>
                  <text x={-10} y={cy + 3} fontSize="9" fill="#94a3b8" textAnchor="end">{val}</text>
                </React.Fragment>
              );
            })}

            {/* Target Hint Ghost points */}
            <circle cx={mathToSvg(2, 3).cx} cy={mathToSvg(2, 3).cy} r={8} fill="rgba(37, 99, 235, 0.15)" stroke="#2563eb" strokeDasharray="3 3" />
            <circle cx={mathToSvg(7, 3).cx} cy={mathToSvg(7, 3).cy} r={8} fill="rgba(37, 99, 235, 0.15)" stroke="#2563eb" strokeDasharray="3 3" />

            {/* Virtual Measuring Tape Line */}
            {currentDist > 0 && (
              <g className="animate-fade-in">
                <line x1={svgA.cx} y1={svgA.cy} x2={svgB.cx} y2={svgB.cy} stroke="#06b6d4" strokeWidth={3} strokeDasharray="6 3" />
                <rect
                  x={(svgA.cx + svgB.cx) / 2 - 28}
                  y={(svgA.cy + svgB.cy) / 2 - 12}
                  width={56}
                  height={22}
                  rx={6}
                  fill="#0891b2"
                  className="shadow-md"
                />
                <text
                  x={(svgA.cx + svgB.cx) / 2}
                  y={(svgA.cy + svgB.cy) / 2 + 3}
                  fill="#ffffff"
                  fontSize="11"
                  fontWeight="bold"
                  textAnchor="middle"
                  fontFamily="monospace"
                >
                  {currentDist} u
                </text>
              </g>
            )}

            {/* Point A Marker */}
            <g className="transition-all">
              <circle cx={svgA.cx} cy={svgA.cy} r={7} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />
              <text x={svgA.cx + 9} y={svgA.cy - 7} fill="#1e3a8a" fontSize="11" fontWeight="bold" fontFamily="monospace">
                A({posA.x},{posA.y})
              </text>
            </g>

            {/* Point B Marker */}
            <g className="transition-all">
              <circle cx={svgB.cx} cy={svgB.cy} r={7} fill="#10b981" stroke="#ffffff" strokeWidth={2} />
              <text x={svgB.cx + 9} y={svgB.cy - 7} fill="#064e3b" fontSize="11" fontWeight="bold" fontFamily="monospace">
                B({posB.x},{posB.y})
              </text>
            </g>
          </svg>
        </div>

        {/* Live Tape Feedback Box */}
        <div className="w-full md:w-52 bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-3">
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-400">
            <Ruler className="w-4 h-4 text-cyan-600" />
            <span>Virtual Tape</span>
          </div>

          <div className="text-sm font-semibold text-slate-700">
            Separation: <span className="font-mono text-cyan-700 font-extrabold text-base">{currentDist} units</span>
          </div>

          <div className="text-xs text-slate-500 space-y-1 font-mono">
            <div>ΔX = |{posB.x} - {posA.x}| = {Math.abs(posB.x - posA.x)}</div>
            <div>ΔY = |{posB.y} - {posA.y}| = {Math.abs(posB.y - posA.y)}</div>
          </div>

          <button onClick={handleReset} className="btn-outline text-xs mt-2 text-slate-500">
            <RefreshCw className="w-3.5 h-3.5" /> Reset Points
          </button>
        </div>
      </div>
    </div>
  );
}

