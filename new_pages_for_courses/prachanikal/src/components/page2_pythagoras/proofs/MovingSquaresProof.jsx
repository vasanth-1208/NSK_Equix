import React, { useState, useRef, useEffect } from 'react';
import { Layers, Sparkles, Eye, EyeOff, Palette, Zap, RefreshCcw } from 'lucide-react';
import { audioSynth } from '../../../utils/audioSynth';

export const MovingSquaresProof = () => {
  const canvasRef = useRef(null);

  // Triangle vertices state (in canvas grid units)
  const [vertC, setVertC] = useState({ x: 220, y: 320 }); // Right angle vertex
  const [vertA, setVertA] = useState({ x: 220, y: 160 }); // Top vertex (Leg A height)
  const [vertB, setVertB] = useState({ x: 420, y: 320 }); // Right vertex (Leg B base)

  const [draggingPoint, setDraggingPoint] = useState(null);
  const [showMeasurements, setShowMeasurements] = useState(true);
  const [colorMode, setColorMode] = useState(true);
  const [compareAreasMode, setCompareAreasMode] = useState(false);
  const [hoveredSquare, setHoveredSquare] = useState(null); // 'A', 'B', 'C'

  // Calculated side lengths & areas
  const legA = Math.round(Math.abs(vertC.y - vertA.y) / 40 * 10) / 10;
  const legB = Math.round(Math.abs(vertB.x - vertC.x) / 40 * 10) / 10;
  const hypotenuseC = Math.round(Math.sqrt(legA * legA + legB * legB) * 10) / 10;

  const areaA = Math.round(legA * legA * 10) / 10;
  const areaB = Math.round(legB * legB * 10) / 10;
  const areaC = Math.round((areaA + areaB) * 10) / 10;

  const handleReset = () => {
    setVertC({ x: 220, y: 320 });
    setVertA({ x: 220, y: 160 });
    setVertB({ x: 420, y: 320 });
    setCompareAreasMode(false);
    audioSynth.playClick();
  };

  // Canvas rendering loop with draggable vertex handles and vector squares
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const dpr = window.devicePixelRatio || 2;
    const w = canvas.clientWidth || 680;
    const h = 480;

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    // Clear background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    // Draw Grid
    ctx.strokeStyle = '#f1f5f9'; ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 20) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y <= h; y += 20) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    const { x: ax, y: ay } = vertA;
    const { x: bx, y: by } = vertB;
    const { x: cx, y: cy } = vertC;

    // 1. Square A (Constructed on Leg A - Left)
    const sideA = cy - ay;
    ctx.fillStyle = colorMode
      ? (hoveredSquare === 'A' ? 'rgba(245, 158, 11, 0.45)' : 'rgba(245, 158, 11, 0.25)')
      : 'rgba(203, 213, 225, 0.3)';
    ctx.fillRect(cx - sideA, ay, sideA, sideA);
    ctx.strokeStyle = compareAreasMode ? '#f59e0b' : '#d97706';
    ctx.lineWidth = compareAreasMode ? 4 : 2.5;
    ctx.strokeRect(cx - sideA, ay, sideA, sideA);

    // 2. Square B (Constructed on Leg B - Bottom)
    const sideB = bx - cx;
    ctx.fillStyle = colorMode
      ? (hoveredSquare === 'B' ? 'rgba(14, 165, 233, 0.45)' : 'rgba(14, 165, 233, 0.25)')
      : 'rgba(203, 213, 225, 0.3)';
    ctx.fillRect(cx, cy, sideB, sideB);
    ctx.strokeStyle = compareAreasMode ? '#0284c7' : '#0369a1';
    ctx.lineWidth = compareAreasMode ? 4 : 2.5;
    ctx.strokeRect(cx, cy, sideB, sideB);

    // 3. Square C (Constructed on Hypotenuse - Top Right Vector)
    const dx = bx - ax;
    const dy = by - ay;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.lineTo(bx - dy, by + dx);
    ctx.lineTo(ax - dy, ay + dx);
    ctx.closePath();

    ctx.fillStyle = colorMode
      ? (hoveredSquare === 'C' ? 'rgba(16, 185, 129, 0.45)' : 'rgba(16, 185, 129, 0.25)')
      : 'rgba(203, 213, 225, 0.3)';
    ctx.fill();
    ctx.strokeStyle = compareAreasMode ? '#10b981' : '#059669';
    ctx.lineWidth = compareAreasMode ? 5 : 3;
    ctx.stroke();

    // 4. Main Triangle ABC
    ctx.fillStyle = 'rgba(37, 99, 235, 0.2)';
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(cx, cy); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 4; ctx.stroke();

    // 90° Angle Marker at C
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.5;
    ctx.strokeRect(cx, cy - 14, 14, 14);

    // Text & Measurements
    if (showMeasurements) {
      ctx.fillStyle = '#0f172a'; ctx.font = 'black 14px Inter'; ctx.textAlign = 'center';
      ctx.fillText(`a² = ${areaA}`, cx - sideA / 2, ay + sideA / 2);
      ctx.fillText(`b² = ${areaB}`, cx + sideB / 2, cy + sideB / 2);
      ctx.fillText(`c² = ${areaC}`, (ax + bx) / 2 - dy / 2, (ay + by) / 2 + dx / 2);
    }

    // Draggable Vertex Handles (Interactive Blue Glowing Pins)
    const points = [
      { name: 'A', x: ax, y: ay },
      { name: 'B', x: bx, y: by },
      { name: 'C', x: cx, y: cy }
    ];

    points.forEach((p) => {
      ctx.fillStyle = draggingPoint === p.name ? '#f59e0b' : '#2563eb';
      ctx.beginPath(); ctx.arc(p.x, p.y, 10, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5; ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.font = 'extrabold 11px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(p.name, p.x, p.y);
    });

  }, [vertA, vertB, vertC, draggingPoint, showMeasurements, colorMode, compareAreasMode, hoveredSquare]);

  // Pointer interactions for dragging vertex handles
  const handlePointerDown = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (Math.hypot(x - vertA.x, y - vertA.y) < 18) setDraggingPoint('A');
    else if (Math.hypot(x - vertB.x, y - vertB.y) < 18) setDraggingPoint('B');
    else if (Math.hypot(x - vertC.x, y - vertC.y) < 18) setDraggingPoint('C');
  };

  const handlePointerMove = (e) => {
    if (!draggingPoint) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.max(40, Math.min(640, e.clientX - rect.left));
    const y = Math.max(40, Math.min(440, e.clientY - rect.top));

    if (draggingPoint === 'A') {
      setVertA({ x: vertC.x, y });
    } else if (draggingPoint === 'B') {
      setVertB({ x, y: vertC.y });
    } else if (draggingPoint === 'C') {
      const dx = x - vertC.x;
      const dy = y - vertC.y;
      setVertC({ x, y });
      setVertA(prev => ({ x, y: prev.y + dy }));
      setVertB(prev => ({ x: prev.x + dx, y }));
    }
  };

  const handlePointerUp = () => {
    if (draggingPoint) {
      setDraggingPoint(null);
      audioSynth.playClick();
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-900 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
            <Sparkles className="w-4 h-4 text-amber-600 animate-pulse" />
            <span>Flagship Proof 1 • Fully Interactive Workspace</span>
          </div>
          <h3 className="text-2xl font-extrabold text-slate-900">
            Moving Squares Area Conservation
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Drag handles A, B, or C to resize and position the triangle anywhere. Hover over squares or enable "Compare Areas" mode to see how $a^2 + b^2 = c^2$ continuously holds!
          </p>
        </div>

        {/* Toolbar Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setCompareAreasMode(prev => !prev)}
            className={`px-3.5 py-2 rounded-2xl text-xs font-extrabold flex items-center space-x-1.5 transition cursor-pointer ${
              compareAreasMode
                ? 'bg-gradient-to-r from-amber-500 to-emerald-500 text-white shadow-lg animate-pulse'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Zap className="w-4 h-4 text-amber-300" />
            <span>Compare Areas</span>
          </button>

          <button
            onClick={() => setShowMeasurements(prev => !prev)}
            className={`p-2.5 rounded-2xl text-xs font-bold transition cursor-pointer ${
              showMeasurements ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'
            }`}
            title="Toggle Measurements"
          >
            {showMeasurements ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setColorMode(prev => !prev)}
            className={`p-2.5 rounded-2xl text-xs font-bold transition cursor-pointer ${
              colorMode ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
            }`}
            title="Toggle Color Mode"
          >
            <Palette className="w-4 h-4" />
          </button>

          <button
            onClick={handleReset}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl transition cursor-pointer"
            title="Reset Triangle"
          >
            <RefreshCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Dynamic Animated Equation Builder */}
      <div className="p-5 bg-slate-950 text-white rounded-3xl text-center font-mono space-y-2 border border-slate-800 shadow-2xl">
        <div className="text-xs font-black uppercase text-amber-400 tracking-wider">
          {compareAreasMode ? '⚡ LIVE AREA COMPARISON PULSE (a² + b² = c²)' : 'DYNAMIC PYTHAGOREAN CONSERVATION'}
        </div>
        <div className="text-xl sm:text-2xl font-black text-amber-300 flex items-center justify-center space-x-3">
          <span className="p-2 bg-amber-500/20 border border-amber-500/40 rounded-xl text-amber-300">
            a² ({areaA})
          </span>
          <span>+</span>
          <span className="p-2 bg-sky-500/20 border border-sky-500/40 rounded-xl text-sky-300">
            b² ({areaB})
          </span>
          <span>=</span>
          <span className="p-2 bg-emerald-500/20 border border-emerald-500/40 rounded-xl text-emerald-300 ring-2 ring-emerald-400/50">
            c² ({areaC})
          </span>
        </div>
      </div>

      {/* Interactive Canvas Workspace */}
      <div className="relative aspect-[16/10] min-h-[480px] w-full rounded-3xl overflow-hidden border-2 border-slate-300 bg-slate-50 shadow-2xl touch-none">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          className="w-full h-full object-contain cursor-crosshair"
        />

        {/* Hover inspector tags */}
        <div className="absolute bottom-4 left-4 flex space-x-2">
          <button
            onMouseEnter={() => setHoveredSquare('A')}
            onMouseLeave={() => setHoveredSquare(null)}
            className="px-3 py-1.5 bg-amber-500/20 text-amber-800 border border-amber-500/40 rounded-xl text-xs font-bold cursor-pointer"
          >
            Square A: {areaA}
          </button>
          <button
            onMouseEnter={() => setHoveredSquare('B')}
            onMouseLeave={() => setHoveredSquare(null)}
            className="px-3 py-1.5 bg-sky-500/20 text-sky-800 border border-sky-500/40 rounded-xl text-xs font-bold cursor-pointer"
          >
            Square B: {areaB}
          </button>
          <button
            onMouseEnter={() => setHoveredSquare('C')}
            onMouseLeave={() => setHoveredSquare(null)}
            className="px-3 py-1.5 bg-emerald-500/20 text-emerald-800 border border-emerald-500/40 rounded-xl text-xs font-bold cursor-pointer"
          >
            Square C: {areaC}
          </button>
        </div>
      </div>

    </div>
  );
};

export default MovingSquaresProof;
