import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, RotateCcw, Layers, CheckCircle2, Sliders
} from 'lucide-react';
import MathRenderer from '../common/MathRenderer';
import { audioSynth } from '../../utils/audioSynth';

export const MiniPythagorasToolbox = () => {
  const canvasRef = useRef(null);
  const [legA, setLegA] = useState(3);
  const [legB, setLegB] = useState(4);
  const [activeTool, setActiveTool] = useState('triangle');
  const [clickToLearnObject, setClickToLearnObject] = useState(null);

  const hypotenuseC = Math.round(Math.sqrt(legA * legA + legB * legB) * 100) / 100;
  const areaA = legA * legA;
  const areaB = legB * legB;
  const areaC = legA * legA + legB * legB;

  // 10 Compact Pythagoras-Specific Tools ONLY
  const pythagorasTools = [
    {
      id: 'point',
      name: 'Point',
      icon: '📍',
      symbol: 'P(x, y)',
      definition: 'A point represents a corner vertex in a right triangle.',
      formula: 'P = (x, y)'
    },
    {
      id: 'segment',
      name: 'Line Segment',
      icon: '📏',
      symbol: '\\overline{AB}',
      definition: 'A line segment connecting two triangle vertices.',
      formula: 'd = \\sqrt{\\Delta x^2 + \\Delta y^2}'
    },
    {
      id: 'triangle',
      name: 'Right Triangle',
      icon: '📐',
      symbol: 'a^2 + b^2 = c^2',
      definition: 'A polygon containing one 90° right angle corner.',
      formula: 'a^2 + b^2 = c^2'
    },
    {
      id: 'square',
      name: 'Square',
      icon: '⬜',
      symbol: '\\text{Area} = s^2',
      definition: 'Geometric squares constructed on leg a, leg b, and hypotenuse c.',
      formula: '\\text{Area}_A = a^2, \\quad \\text{Area}_B = b^2'
    },
    {
      id: 'hypotenuse',
      name: 'Hypotenuse',
      icon: '📏',
      symbol: 'c = \\sqrt{a^2 + b^2}',
      definition: 'The longest side of a right triangle directly opposite the 90° angle.',
      formula: 'c = \\sqrt{a^2 + b^2}'
    },
    {
      id: 'side-length',
      name: 'Side Length',
      icon: '📏',
      symbol: 'a, b',
      definition: 'The two shorter leg lengths meeting at the 90° corner.',
      formula: 'a = \\sqrt{c^2 - b^2}'
    },
    {
      id: 'distance-tool',
      name: 'Distance Tool',
      icon: '📏',
      symbol: 'd',
      definition: 'Tool to measure straight-line separation vector.',
      formula: 'd = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}'
    },
    {
      id: 'angle-90',
      name: 'Angle (90°)',
      icon: '📐',
      symbol: '90^\\circ',
      definition: 'The square perpendicular corner angle forming the right triangle.',
      formula: '\\theta = 90^\\circ'
    },
    {
      id: 'area-counter',
      name: 'Area Counter',
      icon: '📊',
      symbol: 'a^2 + b^2',
      definition: 'Live calculator proving conservation of square surface area.',
      formula: '\\text{Area}_A + \\text{Area}_B = \\text{Area}_C'
    },
    {
      id: 'reset',
      name: 'Reset',
      icon: '🔄',
      symbol: '\\text{Reset}',
      definition: 'Reset triangle side dimensions to default 3-4-5 values.',
      formula: 'a=3, b=4, c=5'
    }
  ];

  const handleToolClick = (tool) => {
    setActiveTool(tool.id);
    setClickToLearnObject(tool);
    if (tool.id === 'reset') {
      setLegA(3);
      setLegB(4);
    }
    audioSynth.playClick();
  };

  // High-Definition Canvas Rendering Engine for Pythagoras Construction
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const dpr = window.devicePixelRatio || 2;
    const displayWidth = canvas.clientWidth || 640;
    const displayHeight = 500;

    canvas.width = displayWidth * dpr;
    canvas.height = displayHeight * dpr;
    ctx.scale(dpr, dpr);

    const w = displayWidth;
    const h = displayHeight;

    // Background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    const cx = w / 2 - 30;
    const cy = h / 2 + 50;
    const scale = 38;

    const ax = cx;
    const ay = cy;
    const bx = cx + legB * scale;
    const by = cy;
    const px = cx;
    const py = cy - legA * scale;

    // Grid lines
    ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y <= h; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Square A on Leg A (Left)
    ctx.fillStyle = 'rgba(245, 158, 11, 0.2)';
    ctx.fillRect(px - legA * scale, py, legA * scale, legA * scale);
    ctx.strokeStyle = '#d97706'; ctx.lineWidth = 3;
    ctx.strokeRect(px - legA * scale, py, legA * scale, legA * scale);
    ctx.fillStyle = '#92400e'; ctx.font = 'bold 13px Inter'; ctx.textAlign = 'center';
    ctx.fillText(`a² = ${areaA}`, px - (legA * scale) / 2, py + (legA * scale) / 2);

    // Square B on Leg B (Bottom)
    ctx.fillStyle = 'rgba(14, 165, 233, 0.2)';
    ctx.fillRect(ax, ay, legB * scale, legB * scale);
    ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3;
    ctx.strokeRect(ax, ay, legB * scale, legB * scale);
    ctx.fillStyle = '#0369a1'; ctx.font = 'bold 13px Inter';
    ctx.fillText(`b² = ${areaB}`, ax + (legB * scale) / 2, ay + (legB * scale) / 2);

    // Triangle ABC
    ctx.fillStyle = 'rgba(37, 99, 235, 0.15)';
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(px, py); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 4; ctx.stroke();

    // 90 Degree Angle Square Marker
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.5;
    ctx.strokeRect(ax, ay - 14, 14, 14);

    // Vertices
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(ax, ay, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fill();

    // Labels
    ctx.fillStyle = '#1e293b'; ctx.font = 'bold 14px Inter';
    ctx.fillText(`a = ${legA}`, px - 25, (py + ay) / 2);
    ctx.fillText(`b = ${legB}`, (ax + bx) / 2, ay + 25);
    ctx.fillStyle = '#b45309';
    ctx.fillText(`c = ${hypotenuseC}`, (px + bx) / 2 + 25, (py + by) / 2 - 10);

  }, [legA, legB, activeTool]);

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Header */}
      <div className="pb-2 border-b border-slate-100">
        <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-900 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
          <Layers className="w-4 h-4 text-amber-700" />
          <span>Pythagoras-Focused Workspace</span>
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900">
          Mini Pythagoras Studio Toolbox
        </h3>
        <p className="text-xs text-slate-500 font-medium">
          Compact, clean toolbox dedicated strictly to Pythagoras' Theorem ($a^2 + b^2 = c^2$).
        </p>
      </div>

      {/* 10 COMPACT PYTHAGORAS TOOLS ONLY */}
      <div className="p-5 bg-slate-900 rounded-3xl text-white space-y-3 shadow-xl border border-slate-800">
        <div className="text-xs font-black uppercase text-amber-400 tracking-wider">
          PYTHAGORAS TOOLBOX (CLICK TO INSPECT)
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {pythagorasTools.map((tool) => {
            const isSelected = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                onClick={() => handleToolClick(tool)}
                className={`p-3 rounded-2xl transition-all cursor-pointer flex flex-col items-center justify-center space-y-1 shadow-sm hover:scale-105 ${
                  isSelected
                    ? 'bg-brand-600 text-white ring-4 ring-brand-300 shadow-lg border-transparent'
                    : 'bg-white text-slate-900 border-2 border-amber-200 hover:border-amber-500'
                }`}
              >
                <span className="text-2xl leading-none">{tool.icon}</span>
                <span className="text-xs font-black tracking-tight text-center leading-tight">
                  {tool.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Sliders */}
      <div className="p-4 bg-slate-900 text-white rounded-3xl grid grid-cols-1 sm:grid-cols-2 gap-4 border border-slate-800 shadow-lg">
        <div>
          <div className="flex justify-between text-xs font-bold text-amber-300 mb-1">
            <span>Leg a Length: {legA} units</span>
            <span>Area a² = {areaA}</span>
          </div>
          <input
            type="range" min="2" max="6" value={legA}
            onChange={(e) => setLegA(parseInt(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-bold text-sky-300 mb-1">
            <span>Leg b Length: {legB} units</span>
            <span>Area b² = {areaB}</span>
          </div>
          <input
            type="range" min="2" max="6" value={legB}
            onChange={(e) => setLegB(parseInt(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Canvas */}
      <div className="relative aspect-[16/10] min-h-[480px] w-full rounded-3xl overflow-hidden border-2 border-slate-300 bg-slate-50 shadow-xl">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain"
        />

        {/* Live Equation Overlay */}
        <div className="absolute top-4 left-4 bg-slate-900/95 backdrop-blur-md px-5 py-2.5 rounded-2xl text-white text-xs sm:text-sm font-mono font-extrabold border border-amber-400/40 shadow-xl">
          {legA}² + {legB}² = {areaA} + {areaB} = <span className="text-emerald-400 text-base">{areaC} (c = {hypotenuseC})</span>
        </div>
      </div>

      {/* Click Inspector */}
      {clickToLearnObject && (
        <div className="p-5 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl border border-amber-400/40 shadow-xl space-y-2 animate-fadeIn">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">{clickToLearnObject.icon}</span>
            <h4 className="text-lg font-black text-amber-300">{clickToLearnObject.name}</h4>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">{clickToLearnObject.definition}</p>
          <div className="p-2 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-amber-400 font-bold text-center">
            <MathRenderer math={clickToLearnObject.formula} />
          </div>
        </div>
      )}

    </div>
  );
};

export default MiniPythagorasToolbox;
