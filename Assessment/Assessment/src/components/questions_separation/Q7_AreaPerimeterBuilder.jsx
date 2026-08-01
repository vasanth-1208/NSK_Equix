import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { Ruler, Maximize2, RefreshCw } from 'lucide-react';

export function Q7_AreaPerimeterBuilder({ onStateChange, state, soundEnabled = false }) {
  const [width, setWidth] = useState(state?.width || 4);
  const [height, setHeight] = useState(state?.height || 3);
  const [inputArea, setInputArea] = useState(state?.inputArea || '');
  const [inputPerimeter, setInputPerimeter] = useState(state?.inputPerimeter || '');

  const targetWidth = 6;
  const targetHeight = 4;
  const expectedArea = 24;
  const expectedPerimeter = 20;

  const handleWidthChange = (val) => {
    if (soundEnabled) soundEffects.playSnap();
    setWidth(val);
    checkCorrectness(val, height, inputArea, inputPerimeter);
  };

  const handleHeightChange = (val) => {
    if (soundEnabled) soundEffects.playSnap();
    setHeight(val);
    checkCorrectness(width, val, inputArea, inputPerimeter);
  };

  const handleAreaChange = (val) => {
    setInputArea(val);
    checkCorrectness(width, height, val, inputPerimeter);
  };

  const handlePerimeterChange = (val) => {
    setInputPerimeter(val);
    checkCorrectness(width, height, inputArea, val);
  };

  const checkCorrectness = (w, h, a, p) => {
    const isCorrect =
      w === targetWidth &&
      h === targetHeight &&
      Number(a) === expectedArea &&
      Number(p) === expectedPerimeter;

    onStateChange({ width: w, height: h, inputArea: a, inputPerimeter: p }, isCorrect);
  };

  const handleReset = () => {
    setWidth(4);
    setHeight(3);
    setInputArea('');
    setInputPerimeter('');
    onStateChange({ width: 4, height: 3, inputArea: '', inputPerimeter: '' }, false);
  };

  // Canvas visual scaling (e.g. 1m = 25px)
  const rectW = width * 26;
  const rectH = height * 26;

  return (
    <div className="flex flex-col items-center gap-6 py-2">
      {/* Target Requirements Banner */}
      <div className="text-center font-mono text-sm font-bold text-slate-800 bg-white px-5 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2">
        <Maximize2 className="w-4 h-4 text-blue-600" />
        <span>Resize to: <span className="text-blue-600">Width = 6m, Height = 4m</span></span>
      </div>

      <div className="w-full max-w-xl grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Interactive Resizable Canvas */}
        <div className="w-full h-64 bg-white rounded-2xl border border-slate-200 shadow-md flex items-center justify-center relative overflow-hidden p-4 select-none">
          {/* Virtual Ruler Header */}
          <div className="absolute top-2 left-2 text-[10px] font-mono text-slate-400 flex items-center gap-1">
            <Ruler className="w-3 h-3 text-slate-400" /> Virtual Scale: 1m = 26px
          </div>

          {/* Dynamic Rectangle SVG */}
          <div
            className="border-2 border-blue-600 bg-blue-50/70 rounded-xl relative transition-all duration-200 flex items-center justify-center shadow-lg shadow-blue-500/10"
            style={{ width: `${rectW}px`, height: `${rectH}px` }}
          >
            {/* Width Dimension Line Top */}
            <div className="absolute -top-6 left-0 w-full flex items-center justify-between text-xs font-mono font-bold text-blue-700">
              <span className="border-b border-blue-400 w-full text-center">← {width} m →</span>
            </div>

            {/* Height Dimension Line Right */}
            <div className="absolute -right-12 top-0 h-full flex items-center justify-center text-xs font-mono font-bold text-blue-700 rotate-90">
              <span className="border-b border-blue-400 w-full text-center">← {height} m →</span>
            </div>

            <span className="font-mono text-sm font-extrabold text-blue-900">
              {width}m × {height}m
            </span>
          </div>
        </div>

        {/* Resizing & Calculation Controls */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Dimensions & Calculations</h4>

          {/* Width Slider */}
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Width (m):</span>
              <span className="font-mono text-blue-600">{width} m</span>
            </div>
            <input
              type="range"
              min={2}
              max={10}
              value={width}
              onChange={(e) => handleWidthChange(Number(e.target.value))}
              className="h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          {/* Height Slider */}
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Height (m):</span>
              <span className="font-mono text-blue-600">{height} m</span>
            </div>
            <input
              type="range"
              min={2}
              max={10}
              value={height}
              onChange={(e) => handleHeightChange(Number(e.target.value))}
              className="h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          {/* Answer Inputs */}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-bold text-slate-700">Area (m²):</label>
              <input
                type="number"
                placeholder="?"
                value={inputArea}
                onChange={(e) => handleAreaChange(e.target.value)}
                className="w-20 px-3 py-1 rounded-lg border border-slate-300 font-mono text-sm text-center font-bold focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-bold text-slate-700">Perimeter (m):</label>
              <input
                type="number"
                placeholder="?"
                value={inputPerimeter}
                onChange={(e) => handlePerimeterChange(e.target.value)}
                className="w-20 px-3 py-1 rounded-lg border border-slate-300 font-mono text-sm text-center font-bold focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

