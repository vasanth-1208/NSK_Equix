import React, { useState, useRef, useEffect } from 'react';
import { RefreshCw, Move, CheckCircle2, Sparkles } from 'lucide-react';
import MathRenderer from '../common/MathRenderer';
import MathGraphCanvas from '../common/MathGraphCanvas';
import { audioSynth } from '../../utils/audioSynth';

export const PythagorasTriangle2D = () => {
  const [sideA, setSideA] = useState(4); // Vertical leg
  const [sideB, setSideB] = useState(3); // Horizontal leg
  const [showSquares, setShowSquares] = useState(true);

  const c2 = sideA * sideA + sideB * sideB;
  const sideC = Math.sqrt(c2);

  const renderOverlay = (ctx, { w, h, originX, originY, scale }) => {
    const cPt = { x: originX - scale, y: originY + scale };
    const aPt = { x: originX - scale, y: originY + scale - sideA * scale };
    const bPt = { x: originX - scale + sideB * scale, y: originY + scale };

    if (showSquares) {
      // Square A (Side A) - Pink
      ctx.fillStyle = 'rgba(236, 72, 153, 0.2)';
      ctx.fillRect(cPt.x - sideA * scale, aPt.y, sideA * scale, sideA * scale);
      ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 2;
      ctx.strokeRect(cPt.x - sideA * scale, aPt.y, sideA * scale, sideA * scale);

      ctx.fillStyle = '#be185d';
      ctx.font = 'bold 12px Outfit, sans-serif';
      ctx.fillText(`a² = ${sideA * sideA}`, cPt.x - sideA * scale / 2 - 15, aPt.y + sideA * scale / 2);

      // Square B (Side B) - Emerald
      ctx.fillStyle = 'rgba(16, 185, 129, 0.2)';
      ctx.fillRect(cPt.x, cPt.y, sideB * scale, sideB * scale);
      ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2;
      ctx.strokeRect(cPt.x, cPt.y, sideB * scale, sideB * scale);

      ctx.fillStyle = '#047857';
      ctx.font = 'bold 12px Outfit, sans-serif';
      ctx.fillText(`b² = ${sideB * sideB}`, cPt.x + sideB * scale / 2 - 15, cPt.y + sideB * scale / 2);

      // Square C (Hypotenuse side C) - Blue rotated square
      const angle = Math.atan2(aPt.y - bPt.y, aPt.x - bPt.x);
      ctx.save();
      ctx.translate(bPt.x, bPt.y);
      ctx.rotate(angle);
      ctx.fillStyle = 'rgba(37, 99, 235, 0.2)';
      ctx.fillRect(0, 0, sideC * scale, sideC * scale);
      ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2;
      ctx.strokeRect(0, 0, sideC * scale, sideC * scale);

      ctx.fillStyle = '#1d4ed8';
      ctx.font = 'bold 12px Outfit, sans-serif';
      ctx.fillText(`c² = ${c2.toFixed(1)}`, sideC * scale / 2 - 15, sideC * scale / 2);
      ctx.restore();
    }

    // Right-Angled Triangle Fill & Stroke
    ctx.fillStyle = 'rgba(59, 130, 246, 0.15)';
    ctx.beginPath();
    ctx.moveTo(cPt.x, cPt.y);
    ctx.lineTo(aPt.x, aPt.y);
    ctx.lineTo(bPt.x, bPt.y);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Right angle 90 deg marker
    const squareSize = 12;
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cPt.x, cPt.y - squareSize);
    ctx.lineTo(cPt.x + squareSize, cPt.y - squareSize);
    ctx.lineTo(cPt.x + squareSize, cPt.y);
    ctx.stroke();

    // Vertices handles
    ctx.fillStyle = '#ec4899';
    ctx.beginPath(); ctx.arc(aPt.x, aPt.y, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.stroke();

    ctx.fillStyle = '#10b981';
    ctx.beginPath(); ctx.arc(bPt.x, bPt.y, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.stroke();
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 flex flex-col space-y-4">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-100">
        <div>
          <h3 className="font-extrabold text-lg text-slate-900 flex items-center space-x-2">
            <span>Pythagorean Right Triangle Graph</span>
            <span className="text-xs bg-brand-100 text-brand-700 px-2.5 py-0.5 rounded-full font-bold">
              a² + b² = c²
            </span>
          </h3>
          <p className="text-xs text-slate-500">Mathematical graph paper background with dynamic side squares</p>
        </div>

        <div className="flex items-center space-x-3">
          <label className="flex items-center space-x-2 text-xs font-bold text-slate-700 cursor-pointer bg-slate-100 px-3 py-1.5 rounded-xl">
            <input
              type="checkbox"
              checked={showSquares}
              onChange={(e) => setShowSquares(e.target.checked)}
              className="accent-brand-600 rounded"
            />
            <span>Visual Side Squares</span>
          </label>
        </div>
      </div>

      {/* Main Canvas Graph Display */}
      <MathGraphCanvas
        width={600}
        height={600}
        styleType="triangle"
        gridRange={8}
        renderOverlay={renderOverlay}
      />

      {/* Sliders for Legs a and b */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
        <div>
          <div className="flex justify-between text-xs font-bold text-pink-700 mb-1">
            <span>Vertical Leg a = {sideA} units</span>
            <span>a² = {sideA * sideA}</span>
          </div>
          <input
            type="range"
            min="1"
            max="6"
            step="1"
            value={sideA}
            onChange={(e) => { setSideA(parseInt(e.target.value)); audioSynth.playClick(); }}
            className="w-full accent-pink-600"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-bold text-emerald-700 mb-1">
            <span>Horizontal Leg b = {sideB} units</span>
            <span>b² = {sideB * sideB}</span>
          </div>
          <input
            type="range"
            min="1"
            max="6"
            step="1"
            value={sideB}
            onChange={(e) => { setSideB(parseInt(e.target.value)); audioSynth.playClick(); }}
            className="w-full accent-emerald-600"
          />
        </div>
      </div>

      {/* Live Color-Coded Equation Banner */}
      <div className="p-4 bg-slate-900 text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
        <div className="text-center sm:text-left">
          <span className="text-[10px] uppercase font-bold text-slate-400">Live Pythagorean Equation</span>
          <div className="text-xl font-black font-mono mt-0.5">
            <span className="text-pink-400">{sideA}²</span> + <span className="text-emerald-400">{sideB}²</span> = <span className="text-sky-400">{sideC.toFixed(2)}²</span>
          </div>
        </div>

        <div className="px-5 py-2.5 bg-brand-600 text-white rounded-xl font-mono text-sm font-bold text-center">
          {sideA * sideA} + {sideB * sideB} = <span className="text-amber-300 font-extrabold">{c2}</span> (c = {sideC.toFixed(2)})
        </div>
      </div>

    </div>
  );
};

export default PythagorasTriangle2D;
