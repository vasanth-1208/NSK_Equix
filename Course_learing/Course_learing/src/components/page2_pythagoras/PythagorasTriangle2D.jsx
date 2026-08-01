import React, { useState, useRef, useEffect } from 'react';
import { RefreshCw, Move, CheckCircle2, Sparkles } from 'lucide-react';
import MathRenderer from '../common/MathRenderer';
import { audioSynth } from '../../utils/audioSynth';

export const PythagorasTriangle2D = () => {
  const canvasRef = useRef(null);

  // Right Triangle Vertices in Cartesian coordinates
  // Vertex C is at origin (0,0) with right angle 90 deg
  const [sideA, setSideA] = useState(4); // Vertical leg (height)
  const [sideB, setSideB] = useState(3); // Horizontal leg (base)
  const [showSquares, setShowSquares] = useState(true);

  // Hypotenuse c
  const c2 = sideA * sideA + sideB * sideB;
  const sideC = Math.sqrt(c2);

  // Canvas Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    // Clear
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    const scale = 32; // pixels per unit
    const originX = w * 0.35;
    const originY = h * 0.65;

    // Triangle Coordinates
    const cPt = { x: originX, y: originY };
    const aPt = { x: originX, y: originY - sideA * scale };
    const bPt = { x: originX + sideB * scale, y: originY };

    // Draw Background Grid
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 20) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += 20) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    if (showSquares) {
      // Square A (Side A, vertical leg) - Pink
      ctx.fillStyle = 'rgba(236, 72, 153, 0.15)';
      ctx.fillRect(cPt.x - sideA * scale, aPt.y, sideA * scale, sideA * scale);
      ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 2;
      ctx.strokeRect(cPt.x - sideA * scale, aPt.y, sideA * scale, sideA * scale);

      ctx.fillStyle = '#be185d';
      ctx.font = 'bold 13px Outfit, sans-serif';
      ctx.fillText(`a² = ${sideA * sideA}`, cPt.x - sideA * scale / 2 - 20, aPt.y + sideA * scale / 2);

      // Square B (Side B, horizontal leg) - Emerald
      ctx.fillStyle = 'rgba(16, 185, 129, 0.15)';
      ctx.fillRect(cPt.x, cPt.y, sideB * scale, sideB * scale);
      ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2;
      ctx.strokeRect(cPt.x, cPt.y, sideB * scale, sideB * scale);

      ctx.fillStyle = '#047857';
      ctx.font = 'bold 13px Outfit, sans-serif';
      ctx.fillText(`b² = ${sideB * sideB}`, cPt.x + sideB * scale / 2 - 15, cPt.y + sideB * scale / 2);

      // Square C (Hypotenuse side C) - Blue rotated square
      const angle = Math.atan2(aPt.y - bPt.y, aPt.x - bPt.x);
      ctx.save();
      ctx.translate(bPt.x, bPt.y);
      ctx.rotate(angle);
      ctx.fillStyle = 'rgba(37, 99, 235, 0.15)';
      ctx.fillRect(0, 0, sideC * scale, sideC * scale);
      ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2;
      ctx.strokeRect(0, 0, sideC * scale, sideC * scale);

      ctx.fillStyle = '#1d4ed8';
      ctx.font = 'bold 13px Outfit, sans-serif';
      ctx.fillText(`c² = ${c2.toFixed(1)}`, sideC * scale / 2 - 20, sideC * scale / 2);
      ctx.restore();
    }

    // Right-Angled Triangle Fill & Stroke
    ctx.fillStyle = 'rgba(59, 130, 246, 0.1)';
    ctx.beginPath();
    ctx.moveTo(cPt.x, cPt.y);
    ctx.lineTo(aPt.x, aPt.y);
    ctx.lineTo(bPt.x, bPt.y);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Right angle 90 deg marker at vertex C
    const squareSize = 14;
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cPt.x, cPt.y - squareSize);
    ctx.lineTo(cPt.x + squareSize, cPt.y - squareSize);
    ctx.lineTo(cPt.x + squareSize, cPt.y);
    ctx.stroke();

    // Vertex handles (Draggable handles A and B)
    ctx.fillStyle = '#ec4899';
    ctx.beginPath(); ctx.arc(aPt.x, aPt.y, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.stroke();

    ctx.fillStyle = '#10b981';
    ctx.beginPath(); ctx.arc(bPt.x, bPt.y, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.stroke();

  }, [sideA, sideB, sideC, c2, showSquares]);

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 flex flex-col space-y-4">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-100">
        <div>
          <h3 className="font-extrabold text-lg text-slate-900 flex items-center space-x-2">
            <span>Interactive Pythagoras Right Triangle</span>
            <span className="text-xs bg-brand-100 text-brand-700 px-2.5 py-0.5 rounded-full font-bold">
              a² + b² = c²
            </span>
          </h3>
          <p className="text-xs text-slate-500">Adjust legs a and b to see side squares grow & shrink live</p>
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

      {/* Main Canvas */}
      <div className="relative aspect-[4/3] w-full max-w-xl mx-auto rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-inner">
        <canvas
          ref={canvasRef}
          width={640}
          height={480}
          className="w-full h-full object-contain"
        />
      </div>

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
            max="7"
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
            max="7"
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
