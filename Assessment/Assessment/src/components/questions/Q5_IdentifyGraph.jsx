import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export function Q5_IdentifyGraph({ onStateChange, state, soundEnabled = false }) {
  const [selectedOption, setSelectedOption] = useState(state?.selectedOption || null);

  const options = [
    { id: 'A', slope: 1, intercept: 3, label: 'Graph A', eq: 'y = x + 3', isCorrect: true },
    { id: 'B', slope: 2, intercept: 0, label: 'Graph B', eq: 'y = 2x', isCorrect: false },
    { id: 'C', slope: -1, intercept: 3, label: 'Graph C', eq: 'y = -x + 3', isCorrect: false },
    { id: 'D', slope: 1, intercept: -2, label: 'Graph D', eq: 'y = x - 2', isCorrect: false }
  ];

  const handleSelect = (option) => {
    if (soundEnabled) soundEffects.playSnap();
    setSelectedOption(option.id);
    onStateChange({ selectedOption: option.id }, option.isCorrect);
  };

  // Convert (x, y) math coords [-5..5] to SVG canvas [0..140]
  const mathToSvg = (x, y) => {
    const size = 140;
    const cx = ((x - (-5)) / 10) * size;
    const cy = size - ((y - (-5)) / 10) * size;
    return { cx, cy };
  };

  return (
    <div className="flex flex-col items-center gap-6 py-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        {options.map((opt) => {
          const isSelected = selectedOption === opt.id;
          const pStart = mathToSvg(-5, opt.slope * (-5) + opt.intercept);
          const pEnd = mathToSvg(5, opt.slope * 5 + opt.intercept);
          const pOrigin = mathToSvg(0, 0);

          return (
            <div
              key={opt.id}
              onClick={() => handleSelect(opt)}
              className={`glass-card p-4 flex flex-col items-center cursor-pointer transition-all duration-300 relative border-2 ${
                isSelected
                  ? 'border-blue-600 bg-blue-50/50 shadow-lg shadow-blue-500/15 scale-105'
                  : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50/80 hover:-translate-y-1'
              }`}
            >
              {/* Badge label */}
              <div className="w-full flex items-center justify-between mb-2">
                <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${
                  isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}>
                  {opt.label}
                </span>
                {isSelected && <CheckCircle2 className="w-4 h-4 text-blue-600 animate-bounce" />}
              </div>

              {/* Animated Mini SVG Graph Canvas */}
              <div className="w-full h-36 bg-white rounded-xl border border-slate-200 overflow-hidden relative flex items-center justify-center shadow-inner">
                <svg width="140" height="140" className="overflow-visible select-none">
                  {/* Axis lines */}
                  <line x1={mathToSvg(-5, 0).cx} y1={mathToSvg(-5, 0).cy} x2={mathToSvg(5, 0).cx} y2={mathToSvg(5, 0).cy} stroke="#cbd5e1" strokeWidth={1.5} />
                  <line x1={mathToSvg(0, -5).cx} y1={mathToSvg(0, -5).cy} x2={mathToSvg(0, 5).cx} y2={mathToSvg(0, 5).cy} stroke="#cbd5e1" strokeWidth={1.5} />

                  {/* Function Line */}
                  <line
                    x1={pStart.cx}
                    y1={pStart.cy}
                    x2={pEnd.cx}
                    y2={pEnd.cy}
                    stroke={isSelected ? '#2563eb' : '#475569'}
                    strokeWidth={isSelected ? 3 : 2}
                  />

                  {/* Intercept point indicator */}
                  <circle
                    cx={mathToSvg(0, opt.intercept).cx}
                    cy={mathToSvg(0, opt.intercept).cy}
                    r={4}
                    fill="#3b82f6"
                    stroke="#ffffff"
                    strokeWidth={1.5}
                  />

                  {/* Animated Tracer Particle */}
                  <circle r={3} fill="#06b6d4">
                    <animateMotion
                      path={`M ${pStart.cx} ${pStart.cy} L ${pEnd.cx} ${pEnd.cy}`}
                      dur="3s"
                      repeatCount="indefinite"
                    />
                  </circle>
                </svg>
              </div>

              <div className="mt-3 text-xs font-mono font-semibold text-slate-600">
                m = {opt.slope}, b = {opt.intercept}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

