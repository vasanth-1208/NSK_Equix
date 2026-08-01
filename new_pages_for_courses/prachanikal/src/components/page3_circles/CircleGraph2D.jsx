import React, { useState } from 'react';
import { RefreshCw, Move, CheckCircle2, CircleDot } from 'lucide-react';
import MathRenderer from '../common/MathRenderer';
import MathGraphCanvas from '../common/MathGraphCanvas';
import { audioSynth } from '../../utils/audioSynth';

export const CircleGraph2D = () => {
  const [center, setCenter] = useState({ h: 2, k: -1 });
  const [radius, setRadius] = useState(4);

  const diameter = radius * 2;
  const circumference = 2 * Math.PI * radius;
  const area = Math.PI * radius * radius;

  const renderOverlay = (ctx, { w, h, originX, originY, scale }) => {
    const chX = originX + center.h * scale;
    const chY = originY - center.k * scale;

    // Main Circle Stroke & Fill
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(chX, chY, radius * scale, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(37, 99, 235, 0.08)';
    ctx.fill();

    // Radius Vector Line
    const radX = chX + radius * scale;
    const radY = chY;
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(chX, chY); ctx.lineTo(radX, radY); ctx.stroke();

    // Radius Label
    ctx.fillStyle = '#b45309';
    ctx.font = 'bold 12px Inter, sans-serif';
    ctx.fillText(`r = ${radius}`, (chX + radX) / 2 - 10, chY - 8);

    // Center Point Handle
    ctx.fillStyle = '#2563eb';
    ctx.beginPath(); ctx.arc(chX, chY, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.stroke();

    // Center Label
    ctx.fillStyle = '#1e3a8a';
    ctx.font = 'bold 12px Inter, sans-serif';
    ctx.fillText(`Center (${center.h}, ${center.k})`, chX - 35, chY + 22);

    // Perimeter Point Handle
    ctx.fillStyle = '#ec4899';
    ctx.beginPath(); ctx.arc(radX, radY, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 flex flex-col space-y-4">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-100">
        <div>
          <h3 className="font-extrabold text-lg text-slate-900 flex items-center space-x-2">
            <span>Circle Coordinate Graph</span>
            <span className="text-xs bg-brand-100 text-brand-700 px-2.5 py-0.5 rounded-full font-bold">
              (x - h)² + (y - k)² = r²
            </span>
          </h3>
          <p className="text-xs text-slate-500">Coordinate graph with circular guide grid and live radius calculation</p>
        </div>

        <button
          onClick={() => { setCenter({ h: 0, k: 0 }); setRadius(5); audioSynth.playClick(); }}
          className="p-2 text-slate-500 hover:text-brand-600 hover:bg-slate-100 rounded-xl transition"
          title="Reset Circle"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Main Canvas Graph Display */}
      <MathGraphCanvas
        width={600}
        height={600}
        styleType="circle"
        gridRange={8}
        renderOverlay={renderOverlay}
      />

      {/* Sliders for Center and Radius */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
        <div>
          <label className="text-xs font-bold text-brand-700">Center X (h): {center.h}</label>
          <input type="range" min="-6" max="6" value={center.h} onChange={(e) => { setCenter({ ...center, h: parseInt(e.target.value) }); audioSynth.playClick(); }} className="w-full accent-brand-600" />
        </div>

        <div>
          <label className="text-xs font-bold text-brand-700">Center Y (k): {center.k}</label>
          <input type="range" min="-6" max="6" value={center.k} onChange={(e) => { setCenter({ ...center, k: parseInt(e.target.value) }); audioSynth.playClick(); }} className="w-full accent-brand-600" />
        </div>

        <div>
          <label className="text-xs font-bold text-amber-700">Radius (r): {radius}</label>
          <input type="range" min="1" max="7" value={radius} onChange={(e) => { setRadius(parseInt(e.target.value)); audioSynth.playClick(); }} className="w-full accent-amber-600" />
        </div>
      </div>

      {/* Live Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        
        {/* Dynamic Equation */}
        <div className="sm:col-span-2 p-4 bg-slate-900 text-white rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] uppercase font-bold text-sky-400">Live Circle Equation</span>
          <div className="text-base font-black font-mono">
            (x - <span className="text-brand-400">{center.h}</span>)² + (y - <span className="text-pink-400">{center.k}</span>)² = <span className="text-amber-400">{radius * radius}</span>
          </div>
          <div className="text-[11px] text-slate-400 font-mono">
            Radius squared r² = {radius}² = {radius * radius}
          </div>
        </div>

        {/* Circumference */}
        <div className="p-3.5 bg-brand-50 border border-brand-200 rounded-2xl">
          <span className="text-[10px] uppercase font-bold text-brand-700">Circumference C</span>
          <div className="text-base font-extrabold text-slate-900">
            {circumference.toFixed(2)} units
          </div>
          <div className="text-[10px] text-slate-500 font-mono">2 × π × {radius}</div>
        </div>

        {/* Area */}
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl">
          <span className="text-[10px] uppercase font-bold text-emerald-700">Surface Area A</span>
          <div className="text-base font-extrabold text-slate-900">
            {area.toFixed(2)} units²
          </div>
          <div className="text-[10px] text-slate-500 font-mono">π × {radius}²</div>
        </div>

      </div>

    </div>
  );
};

export default CircleGraph2D;
