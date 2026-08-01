import React, { useState, useRef, useEffect } from 'react';
import { RefreshCw, Move, CheckCircle, Zap } from 'lucide-react';
import MathRenderer from '../common/MathRenderer';
import { audioSynth } from '../../utils/audioSynth';

export const DistanceGraph2D = ({ 
  onPointsChange, 
  targetDistance = null,
  isChallengeMode = false
}) => {
  const canvasRef = useRef(null);
  
  // Points in Cartesian coordinates (-8 to +8)
  const [pointA, setPointA] = useState({ x: -4, y: 3 });
  const [pointB, setPointB] = useState({ x: 4, y: -3 });
  const [draggingPoint, setDraggingPoint] = useState(null);
  const [snapToGrid, setSnapToGrid] = useState(true);

  // Calculate Distance & Deltas
  const dx = pointB.x - pointA.x;
  const dy = pointB.y - pointA.y;
  const distance = Math.sqrt(dx * dx + dy * dy);

  // Notify parent on point updates
  useEffect(() => {
    if (onPointsChange) {
      onPointsChange({ pointA, pointB, dx, dy, distance });
    }
  }, [pointA, pointB, dx, dy, distance, onPointsChange]);

  // Canvas Coordinate Mapping Helper (Center of canvas is 0,0)
  const getCanvasCoords = (cartX, cartY, width, height) => {
    const scale = Math.min(width, height) / 18; // 18 units span (-9 to +9)
    const cx = width / 2 + cartX * scale;
    const cy = height / 2 - cartY * scale;
    return { cx, cy, scale };
  };

  const getCartesianCoords = (canvasX, canvasY, width, height) => {
    const scale = Math.min(width, height) / 18;
    let cartX = (canvasX - width / 2) / scale;
    let cartY = (height / 2 - canvasY) / scale;

    if (snapToGrid) {
      cartX = Math.round(cartX);
      cartY = Math.round(cartY);
    } else {
      cartX = Math.round(cartX * 10) / 10;
      cartY = Math.round(cartY * 10) / 10;
    }

    // Clamp between -8 and 8
    cartX = Math.max(-8, Math.min(8, cartX));
    cartY = Math.max(-8, Math.min(8, cartY));

    return { x: cartX, y: cartY };
  };

  // Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    // Clear background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    const scale = Math.min(w, h) / 18;
    const originX = w / 2;
    const originY = h / 2;

    // Draw Grid Lines
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;

    for (let i = -8; i <= 8; i++) {
      const x = originX + i * scale;
      const y = originY - i * scale;

      // Vertical grid line
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      // Horizontal grid line
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Draw Main Axes X and Y
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2.5;

    // X Axis
    ctx.beginPath(); ctx.moveTo(0, originY); ctx.lineTo(w, originY); ctx.stroke();
    // Y Axis
    ctx.beginPath(); ctx.moveTo(originX, 0); ctx.lineTo(originX, h); ctx.stroke();

    // Axis Labels
    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 11px Inter, sans-serif';
    for (let i = -8; i <= 8; i += 2) {
      if (i !== 0) {
        ctx.fillText(`${i}`, originX + i * scale - 5, originY + 16);
        ctx.fillText(`${i}`, originX + 8, originY - i * scale + 4);
      }
    }

    // Convert Points
    const cA = getCanvasCoords(pointA.x, pointA.y, w, h);
    const cB = getCanvasCoords(pointB.x, pointB.y, w, h);

    // Draw Right Triangle Projections (Δx and Δy)
    ctx.setLineDash([5, 5]);
    ctx.lineWidth = 2;

    // Horizontal Δx line
    ctx.strokeStyle = '#3b82f6';
    ctx.beginPath(); ctx.moveTo(cA.cx, cA.cy); ctx.lineTo(cB.cx, cA.cy); ctx.stroke();

    // Vertical Δy line
    ctx.strokeStyle = '#ec4899';
    ctx.beginPath(); ctx.moveTo(cB.cx, cA.cy); ctx.lineTo(cB.cx, cB.cy); ctx.stroke();

    ctx.setLineDash([]);

    // Distance Hypotenuse Line
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cA.cx, cA.cy); ctx.lineTo(cB.cx, cB.cy); ctx.stroke();

    // Right-angle symbol marker at corner
    const cornerX = cB.cx;
    const cornerY = cA.cy;
    const size = 12 * (cB.cx > cA.cx ? -1 : 1);
    const sizeY = 12 * (cB.cy > cA.cy ? -1 : 1);

    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cornerX + size, cornerY);
    ctx.lineTo(cornerX + size, cornerY + sizeY);
    ctx.lineTo(cornerX, cornerY + sizeY);
    ctx.stroke();

    // Label Deltas
    ctx.fillStyle = '#1d4ed8';
    ctx.font = 'bold 13px Inter, sans-serif';
    ctx.fillText(`Δx = ${Math.abs(dx)}`, (cA.cx + cB.cx) / 2 - 15, cA.cy + (cB.cy > cA.cy ? -8 : 20));

    ctx.fillStyle = '#be185d';
    ctx.fillText(`Δy = ${Math.abs(dy)}`, cB.cx + (cB.cx > cA.cx ? 8 : -35), (cA.cx, (cA.cy + cB.cy) / 2));

    // Label Distance Hypotenuse
    const midX = (cA.cx + cB.cx) / 2;
    const midY = (cA.cy + cB.cy) / 2;
    ctx.fillStyle = '#0f172a';
    ctx.font = 'extrabold 14px Outfit, sans-serif';
    ctx.fillText(`d = ${distance.toFixed(2)}`, midX - 25, midY - 12);

    // Draw Point A (Friend 1 - Blue)
    ctx.fillStyle = '#2563eb';
    ctx.beginPath(); ctx.arc(cA.cx, cA.cy, 12, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10px Inter'; ctx.fillText('A', cA.cx - 4, cA.cy + 3);

    // Point A Coordinates Label
    ctx.fillStyle = '#1e3a8a';
    ctx.font = 'bold 12px Inter';
    ctx.fillText(`A (${pointA.x}, ${pointA.y})`, cA.cx - 25, cA.cy - 18);

    // Draw Point B (Friend 2 - Pink)
    ctx.fillStyle = '#ec4899';
    ctx.beginPath(); ctx.arc(cB.cx, cB.cy, 12, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10px Inter'; ctx.fillText('B', cB.cx - 3, cB.cy + 3);

    // Point B Coordinates Label
    ctx.fillStyle = '#831843';
    ctx.font = 'bold 12px Inter';
    ctx.fillText(`B (${pointB.x}, ${pointB.y})`, cB.cx - 25, cB.cy - 18);

  }, [pointA, pointB, dx, dy, distance, snapToGrid]);

  // Pointer Event Handlers for Dragging
  const handlePointerDown = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const w = canvas.width;
    const h = canvas.height;

    const cA = getCanvasCoords(pointA.x, pointA.y, w, h);
    const cB = getCanvasCoords(pointB.x, pointB.y, w, h);

    const distA = Math.hypot(mouseX - cA.cx, mouseY - cA.cy);
    const distB = Math.hypot(mouseX - cB.cx, mouseY - cB.cy);

    if (distA < 20) {
      setDraggingPoint('A');
      audioSynth.playClick();
    } else if (distB < 20) {
      setDraggingPoint('B');
      audioSynth.playClick();
    }
  };

  const handlePointerMove = (e) => {
    if (!draggingPoint) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const coords = getCartesianCoords(mouseX, mouseY, canvas.width, canvas.height);

    if (draggingPoint === 'A') {
      setPointA(coords);
    } else if (draggingPoint === 'B') {
      setPointB(coords);
    }
  };

  const handlePointerUp = () => {
    if (draggingPoint) {
      setDraggingPoint(null);
      audioSynth.playClick();
    }
  };

  const isTargetAchieved = targetDistance && Math.abs(distance - targetDistance) < 0.05;

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 flex flex-col space-y-4">
      
      {/* Control Bar Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-100">
        <div>
          <h3 className="font-extrabold text-lg text-slate-900 flex items-center space-x-2">
            <span>Interactive 2D Coordinate Plane</span>
            <span className="text-xs bg-brand-100 text-brand-700 px-2.5 py-0.5 rounded-full font-bold">
              Drag Points A & B
            </span>
          </h3>
          <p className="text-xs text-slate-500">Observe live distance updates & right triangle vector components</p>
        </div>

        <div className="flex items-center space-x-3">
          <label className="flex items-center space-x-2 text-xs font-bold text-slate-700 cursor-pointer bg-slate-100 px-3 py-1.5 rounded-xl">
            <input
              type="checkbox"
              checked={snapToGrid}
              onChange={(e) => setSnapToGrid(e.target.checked)}
              className="accent-brand-600 rounded"
            />
            <span>Snap to Integers</span>
          </label>

          <button
            onClick={() => {
              setPointA({ x: -3, y: 4 });
              setPointB({ x: 3, y: -4 });
              audioSynth.playClick();
            }}
            className="p-2 text-slate-500 hover:text-brand-600 hover:bg-slate-100 rounded-xl transition"
            title="Reset Points"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Target Challenge Banner if enabled */}
      {targetDistance && (
        <div className={`p-3.5 rounded-2xl border flex items-center justify-between ${
          isTargetAchieved
            ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
            : 'bg-amber-50 border-amber-200 text-amber-900'
        }`}>
          <div className="flex items-center space-x-2.5">
            <Zap className={`w-5 h-5 ${isTargetAchieved ? 'text-emerald-500 animate-bounce' : 'text-amber-500'}`} />
            <div>
              <span className="font-bold text-xs">Target Challenge:</span>
              <p className="text-xs">Move the points until the distance is exactly <span className="font-black text-sm">{targetDistance} units</span>!</p>
            </div>
          </div>
          {isTargetAchieved && (
            <span className="bg-emerald-600 text-white font-bold text-xs px-3 py-1 rounded-xl flex items-center space-x-1">
              <CheckCircle className="w-4 h-4" />
              <span>Target Achieved! +50 XP</span>
            </span>
          )}
        </div>
      )}

      {/* Main Canvas Graph Display */}
      <div className="relative aspect-square w-full max-w-xl mx-auto rounded-2xl overflow-hidden border border-slate-200 bg-white cursor-crosshair shadow-inner">
        <canvas
          ref={canvasRef}
          width={600}
          height={600}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          className="w-full h-full object-contain touch-none"
        />

        {/* Drag Helper Overlay Tag */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-200 text-[11px] font-bold text-slate-600 shadow-xs flex items-center space-x-1.5">
          <Move className="w-3.5 h-3.5 text-brand-600" />
          <span>Click & Drag Blue (A) or Pink (B)</span>
        </div>
      </div>

      {/* Live Calculation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        
        {/* Point Coordinates */}
        <div className="p-3.5 rounded-2xl bg-brand-50/60 border border-brand-100">
          <span className="text-[11px] font-bold uppercase tracking-wider text-brand-700">Coordinates</span>
          <div className="mt-1 font-mono text-xs font-semibold text-slate-800 space-y-0.5">
            <div>Point A: <span className="text-brand-600 font-bold">({pointA.x}, {pointA.y})</span></div>
            <div>Point B: <span className="text-pink-600 font-bold">({pointB.x}, {pointB.y})</span></div>
          </div>
        </div>

        {/* Component Deltas */}
        <div className="p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100">
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">Vector Legs</span>
          <div className="mt-1 font-mono text-xs font-semibold text-slate-800 space-y-0.5">
            <div>Horizontal Δx = <span className="text-indigo-600 font-bold">{Math.abs(dx)}</span></div>
            <div>Vertical Δy = <span className="text-pink-600 font-bold">{Math.abs(dy)}</span></div>
          </div>
        </div>

        {/* Live Distance Equation */}
        <div className="p-3.5 rounded-2xl bg-slate-900 text-white shadow-md">
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400">Euclidean Distance</span>
          <div className="mt-1 text-sm font-extrabold text-white">
            d = <span className="text-emerald-400">{distance.toFixed(2)}</span>
          </div>
          <div className="text-[10px] text-slate-400 font-mono mt-0.5">
            √({Math.abs(dx)}² + {Math.abs(dy)}²) = √{dx*dx + dy*dy}
          </div>
        </div>

      </div>

    </div>
  );
};

export default DistanceGraph2D;
