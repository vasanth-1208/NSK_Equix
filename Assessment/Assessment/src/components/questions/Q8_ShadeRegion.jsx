import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { Paintbrush, CheckCircle2 } from 'lucide-react';

export function Q8_ShadeRegion({ onStateChange, state, soundEnabled = false }) {
  const [shadedSide, setShadedSide] = useState(state?.shadedSide || null); // 'LEFT' | 'RIGHT'

  const handleSelectSide = (side) => {
    if (soundEnabled) soundEffects.playSnap();
    setShadedSide(side);
    const isCorrect = side === 'RIGHT';
    onStateChange({ shadedSide: side }, isCorrect);
  };

  const gridSize = 320;
  const boundaryX = 3;
  const minVal = -5;
  const maxVal = 5;

  const mathToSvgX = (x) => ((x - minVal) / (maxVal - minVal)) * gridSize;
  const boundaryCx = mathToSvgX(boundaryX);

  return (
    <div className="flex flex-col items-center gap-5 py-2">
      <div className="text-center font-mono text-base font-bold text-slate-800 bg-white px-5 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2">
        <Paintbrush className="w-5 h-5 text-cyan-600" />
        <span>Inequality: <span className="text-cyan-700 font-extrabold text-lg">x &gt; 3</span></span>
      </div>

      <div className="relative bg-white rounded-2xl p-4 border border-slate-200 shadow-md select-none">
        <svg width={gridSize} height={gridSize} className="overflow-visible">
          <defs>
            <pattern id="hatchPattern" width="12" height="12" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="12" stroke="#06b6d4" strokeWidth="4" />
            </pattern>
          </defs>

          {/* Shaded Left Region (x < 3) */}
          <rect
            x={0}
            y={0}
            width={boundaryCx}
            height={gridSize}
            fill={shadedSide === 'LEFT' ? 'rgba(6, 182, 212, 0.25)' : 'transparent'}
            onClick={() => handleSelectSide('LEFT')}
            className="cursor-pointer hover:fill-cyan-50/60 transition-all"
          />

          {/* Shaded Right Region (x > 3) */}
          <rect
            x={boundaryCx}
            y={0}
            width={gridSize - boundaryCx}
            height={gridSize}
            fill={shadedSide === 'RIGHT' ? 'rgba(6, 182, 212, 0.25)' : 'transparent'}
            onClick={() => handleSelectSide('RIGHT')}
            className="cursor-pointer hover:fill-cyan-50/60 transition-all"
          />

          {/* Grid background lines */}
          {Array.from({ length: maxVal - minVal + 1 }).map((_, i) => {
            const val = minVal + i;
            const cx = mathToSvgX(val);
            return (
              <React.Fragment key={val}>
                <line x1={cx} y1={0} x2={cx} y2={gridSize} stroke={val === 0 ? '#0f172a' : '#e2e8f0'} strokeWidth={val === 0 ? 2 : 1} />
                <line x1={0} y1={cx} x2={gridSize} y2={cx} stroke={val === 0 ? '#0f172a' : '#e2e8f0'} strokeWidth={val === 0 ? 2 : 1} />
              </React.Fragment>
            );
          })}

          {/* Dashed Vertical Boundary Line x = 3 */}
          <line
            x1={boundaryCx}
            y1={0}
            x2={boundaryCx}
            y2={gridSize}
            stroke="#0284c7"
            strokeWidth={3}
            strokeDasharray="6 4"
          />

          {/* Region Click Labels */}
          <text
            x={boundaryCx / 2}
            y={gridSize / 2}
            fill={shadedSide === 'LEFT' ? '#0891b2' : '#94a3b8'}
            fontSize="14"
            fontWeight="bold"
            textAnchor="middle"
            className="pointer-events-none"
          >
            {shadedSide === 'LEFT' ? 'Shaded (x < 3)' : 'Click to Shade Left'}
          </text>

          <text
            x={boundaryCx + (gridSize - boundaryCx) / 2}
            y={gridSize / 2}
            fill={shadedSide === 'RIGHT' ? '#0891b2' : '#94a3b8'}
            fontSize="14"
            fontWeight="bold"
            textAnchor="middle"
            className="pointer-events-none"
          >
            {shadedSide === 'RIGHT' ? 'Shaded (x > 3) ✔' : 'Click to Shade Right'}
          </text>
        </svg>
      </div>
    </div>
  );
}

