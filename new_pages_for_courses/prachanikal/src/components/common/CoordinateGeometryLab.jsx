import React, { useState, useRef, useEffect } from 'react';
import { 
  ZoomIn, ZoomOut, RotateCcw, X, Sparkles, Layers
} from 'lucide-react';
import MathRenderer from './MathRenderer';
import { audioSynth } from '../../utils/audioSynth';

export const CoordinateGeometryLab = () => {
  const canvasRef = useRef(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [activeTool, setActiveTool] = useState('circle');
  const [clickToLearnObject, setClickToLearnObject] = useState(null);

  // Toolbox Object Definitions
  const toolboxObjects = [
    {
      id: 'point',
      name: 'Point',
      icon: '📍',
      symbol: 'P(x, y)',
      definition: 'A point is an exact location in space represented by a coordinate pair (x, y) with zero length or width.',
      formula: 'P = (x, y)',
      realWorldExamples: ['GPS Coordinates on Google Maps', 'House Address on Map', 'Pixel on Digital Screen'],
      funFact: 'A mathematical point has 0 dimensions, yet millions of points create lines and 3D worlds!',
      animationType: 'point'
    },
    {
      id: 'line-segment',
      name: 'Line Segment',
      icon: '📏',
      symbol: '\\overline{AB}',
      definition: 'A line segment is a straight portion of a line bounded by two distinct end points A and B.',
      formula: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
      realWorldExamples: ['Ruler Edge', 'Pencil Line', 'Guitar String'],
      funFact: 'A line segment is the shortest distance path between any two points in flat Euclidean geometry.',
      animationType: 'segment'
    },
    {
      id: 'line',
      name: 'Line',
      icon: '↔',
      symbol: '\\overleftrightarrow{AB}',
      definition: 'A line is a straight 1D figure that extends infinitely in both opposite directions without ending.',
      formula: 'y = mx + c',
      realWorldExamples: ['Infinite Railway Track', 'Horizon Line', 'Laser Beam'],
      funFact: 'Any two points uniquely define exactly one straight line in geometry.',
      animationType: 'line'
    },
    {
      id: 'ray',
      name: 'Ray',
      icon: '➝',
      symbol: '\\overrightarrow{AB}',
      definition: 'A ray has one fixed starting endpoint A and extends infinitely in one direction through point B.',
      formula: 'A \\to \\infty',
      realWorldExamples: ['Sunlight Ray', 'Flashlight Beam', 'Arrow Flight Path'],
      funFact: 'Light traveling through vacuum is modeled as straight rays of photons.',
      animationType: 'ray'
    },
    {
      id: 'angle',
      name: 'Angle',
      icon: '📐',
      symbol: '\\angle ABC = \\theta',
      definition: 'An angle is the amount of turn between two rays sharing a common endpoint called the vertex.',
      formula: '\\text{Right Angle } = 90^\\circ',
      realWorldExamples: ['Corner of House Wall', 'Open Scissors', 'Clock Hands'],
      funFact: 'Ancient Babylonians divided full circular turns into 360 degrees because 360 has 24 factors!',
      animationType: 'angle'
    },
    {
      id: 'triangle',
      name: 'Triangle',
      icon: '△',
      symbol: '\\triangle ABC',
      definition: 'A polygon with three straight sides, three vertices, and three interior angles summing to 180°.',
      formula: 'a^2 + b^2 = c^2 \\quad (\\text{Right Triangle})',
      realWorldExamples: ['Roof Truss', 'Yield Traffic Sign', 'Sailing Boat Sail'],
      funFact: 'Triangles are the only rigid polygon shape that cannot deform without breaking its side lengths.',
      animationType: 'triangle'
    },
    {
      id: 'square',
      name: 'Square',
      icon: '□',
      symbol: '\\text{Area} = s^2',
      definition: 'A four-sided regular polygon with four equal side lengths and four 90° right angles.',
      formula: '\\text{Area } = s^2, \\quad \\text{Perimeter } = 4s',
      realWorldExamples: ['Chessboard Square', 'Floor Tile', 'Window Pane'],
      funFact: 'A square is both a rectangle and a rhombus simultaneously!',
      animationType: 'square'
    },
    {
      id: 'circle',
      name: 'Circle',
      icon: '⭕',
      symbol: '(x-h)^2 + (y-k)^2 = r^2',
      definition: 'A 2D curve forming a closed shape where all boundary points are at equal distance r from center (h,k).',
      formula: '\\text{Area } = \\pi r^2, \\quad C = 2\\pi r',
      realWorldExamples: ['Bicycle Wheel', 'Pizza', 'Ferris Wheel', 'Coin', 'Clock Face'],
      funFact: 'Circles have the maximum surface area for a given perimeter boundary length!',
      animationType: 'circle'
    },
    {
      id: 'radius',
      name: 'Radius',
      icon: '📏',
      symbol: 'r = \\frac{d}{2}',
      definition: 'A line segment joining the center of a circle to any point on its outer border.',
      formula: 'r = \\frac{\\text{Diameter}}{2} = \\sqrt{\\frac{\\text{Area}}{\\pi}}',
      realWorldExamples: ['Bicycle Wheel Spokes', 'Umbrella Ribs', 'Round Dining Table Radius'],
      funFact: 'Every radius belonging to the same circle has the exact same equal length!',
      animationType: 'radius'
    },
    {
      id: 'diameter',
      name: 'Diameter',
      icon: '📏',
      symbol: 'd = 2r',
      definition: 'A straight line passing through the center of a circle connecting two opposite border points.',
      formula: 'd = 2 \\times r = \\frac{\\text{Circumference}}{\\pi}',
      realWorldExamples: ['Measuring Birthday Cake', 'Pipe Opening Diameter', 'Coin Width'],
      funFact: 'The ratio of any circle\'s Circumference to its Diameter is ALWAYS Pi (3.14159...)!',
      animationType: 'diameter'
    },
    {
      id: 'chord',
      name: 'Chord',
      icon: '📏',
      symbol: '\\text{Chord}',
      definition: 'A line segment connecting any two points on a circle border. Diameter is the longest chord!',
      formula: '\\text{Chord Length } = 2r \\sin(\\theta/2)',
      realWorldExamples: ['Guitar Strings across Soundhole', 'Arch Bridge Deck', 'Bow and Arrow String'],
      funFact: 'The diameter is the longest possible chord inside any circle.',
      animationType: 'chord'
    },
    {
      id: 'arc',
      name: 'Arc',
      icon: '🌙',
      symbol: 's = \\left(\\frac{\\theta}{360}\\right) 2\\pi r',
      definition: 'A curved portion of the outer boundary perimeter of a circle.',
      formula: 's = \\frac{\\theta}{360} \\times 2\\pi r',
      realWorldExamples: ['Rainbow Sky Arch', 'Stone Bridge Arch', 'Stadia Track Turn'],
      funFact: 'A full 360° arc equals the complete circumference of the circle.',
      animationType: 'arc'
    },
    {
      id: 'sector',
      name: 'Sector',
      icon: '🍕',
      symbol: '\\text{Area} = \\left(\\frac{\\theta}{360}\\right) \\pi r^2',
      definition: 'A wedge-shaped pie portion of a circle enclosed by two radii and an outer arc.',
      formula: '\\text{Sector Area} = \\frac{\\theta}{360} \\times \\pi r^2',
      realWorldExamples: ['Pizza Slice', 'Pie Chart Segment', 'Cake Slice', 'Windshield Wiper Sweep'],
      funFact: 'Pie charts use circular sectors to visually display percentage proportions.',
      animationType: 'sector'
    },
    {
      id: 'tangent',
      name: 'Tangent',
      icon: '📏',
      symbol: '\\text{Tangent } \\perp \\text{ Radius}',
      definition: 'A straight line touching a circle at EXACTLY one point, forming a 90° right angle with radius.',
      formula: '\\text{Angle with Radius } = 90^\\circ',
      realWorldExamples: ['Car Tire touching Road Surface', 'Ball resting on Floor', 'Train Wheel on Rail'],
      funFact: 'A tangent line is ALWAYS perpendicular (90°) to the circle radius at point of contact!',
      animationType: 'tangent'
    },
    {
      id: 'secant',
      name: 'Secant',
      icon: '📏',
      symbol: '\\text{Secant}',
      definition: 'A straight line that cuts through a circle intersecting its boundary at two distinct points.',
      formula: '\\text{Intersects circle at 2 points}',
      realWorldExamples: ['Knife Slicing Round Apple', 'Tunnel cutting through Circular Hill'],
      funFact: 'A secant line contains an internal chord segment bounded by the circle perimeter.',
      animationType: 'secant'
    }
  ];

  const handleToolClick = (toolObj) => {
    setActiveTool(toolObj.id);
    setClickToLearnObject(toolObj);
    audioSynth.playClick();
  };

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    audioSynth.playClick();
  };

  // High-Definition Retina Canvas Rendering Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // High DPI Retina Device Pixel Ratio Setup
    const dpr = window.devicePixelRatio || 2;
    const displayWidth = 640;
    const displayHeight = 640;

    canvas.width = displayWidth * dpr;
    canvas.height = displayHeight * dpr;
    ctx.scale(dpr, dpr);

    const w = displayWidth;
    const h = displayHeight;

    // Background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    const scale = (Math.min(w, h) / 18) * zoom;
    const originX = w / 2 + pan.x;
    const originY = h / 2 + pan.y;

    // Minor Grid Lines
    ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1;
    for (let i = -16; i <= 16; i++) {
      const x = originX + i * (scale / 2);
      const y = originY - i * (scale / 2);
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Major Grid Lines
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.5;
    for (let i = -8; i <= 8; i++) {
      const x = originX + i * scale;
      const y = originY - i * scale;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Main Axes
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, originY); ctx.lineTo(w, originY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(originX, 0); ctx.lineTo(originX, h); ctx.stroke();

    // Arrow Heads
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.moveTo(w - 2, originY); ctx.lineTo(w - 12, originY - 6); ctx.lineTo(w - 12, originY + 6); ctx.fill();
    ctx.beginPath(); ctx.moveTo(originX, 2); ctx.lineTo(originX - 6, 12); ctx.lineTo(originX + 6, 12); ctx.fill();

    // Ticks & Axis Numbers
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 12px Inter';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';

    for (let i = -8; i <= 8; i += 2) {
      if (i !== 0) {
        const x = originX + i * scale;
        const y = originY - i * scale;
        ctx.beginPath(); ctx.moveTo(x, originY - 5); ctx.lineTo(x, originY + 5); ctx.stroke();
        ctx.fillText(`${i}`, x, originY + 18);
        ctx.beginPath(); ctx.moveTo(originX - 5, y); ctx.lineTo(originX + 5, y); ctx.stroke();
        ctx.fillText(`${i}`, originX - 18, y);
      }
    }
    ctx.fillText('0', originX - 12, originY + 14);
    ctx.fillText('X', w - 18, originY - 16);
    ctx.fillText('Y', originX + 16, 18);

    // MultiShape Dynamic High-Definition Plotting
    const cx = originX;
    const cy = originY;
    const r = 4 * scale;

    switch (activeTool) {
      case 'point':
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.arc(originX + 3 * scale, originY - 4 * scale, 9, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.fillStyle = '#991b1b'; ctx.font = 'black 13px Inter';
        ctx.fillText('P(3, 4)', originX + 3 * scale + 28, originY - 4 * scale);
        break;

      case 'line-segment':
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.moveTo(originX + 1 * scale, originY - 2 * scale); ctx.lineTo(originX + 6 * scale, originY - 6 * scale); ctx.stroke();
        ctx.fillStyle = '#1d4ed8';
        ctx.beginPath(); ctx.arc(originX + 1 * scale, originY - 2 * scale, 7, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(originX + 6 * scale, originY - 6 * scale, 7, 0, Math.PI * 2); ctx.fill();
        ctx.font = 'bold 12px Inter';
        ctx.fillText('A(1,2)', originX + 1 * scale - 22, originY - 2 * scale);
        ctx.fillText('B(6,6)', originX + 6 * scale + 26, originY - 6 * scale);
        break;

      case 'line':
        ctx.strokeStyle = '#8b5cf6'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(0, originY + 2 * scale); ctx.lineTo(w, originY - 6 * scale); ctx.stroke();
        ctx.fillStyle = '#5b21b6'; ctx.font = 'bold 13px Inter';
        ctx.fillText('Line y = mx + c', originX + 2 * scale, originY - 3.5 * scale);
        break;

      case 'ray':
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 6 * scale, cy - 6 * scale); ctx.stroke();
        ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
        ctx.font = 'bold 13px Inter'; ctx.fillText('Ray Origin (0,0) → ∞', cx + 3 * scale, cy - 3 * scale - 14);
        break;

      case 'angle':
        ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 5 * scale, cy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 3 * scale, cy - 5 * scale); ctx.stroke();
        ctx.fillStyle = 'rgba(236, 72, 153, 0.25)';
        ctx.beginPath(); ctx.arc(cx, cy, 2 * scale, -Math.PI / 3, 0); ctx.lineTo(cx, cy); ctx.fill();
        ctx.fillStyle = '#9d174d'; ctx.font = 'bold 13px Inter';
        ctx.fillText('Angle θ = 60°', cx + 2.5 * scale, cy - 1 * scale);
        break;

      case 'triangle':
        ctx.fillStyle = 'rgba(37, 99, 235, 0.15)';
        ctx.beginPath(); ctx.moveTo(cx - 3 * scale, cy + 2 * scale); ctx.lineTo(cx + 4 * scale, cy + 2 * scale); ctx.lineTo(cx - 3 * scale, cy - 3 * scale); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 4; ctx.stroke();
        ctx.fillStyle = '#1e3a8a'; ctx.font = 'bold 13px Inter';
        ctx.fillText('Right Triangle a² + b² = c²', cx, cy - 0.5 * scale);
        break;

      case 'square':
        ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
        ctx.beginPath(); ctx.rect(cx - 2 * scale, cy - 2 * scale, 4 * scale, 4 * scale); ctx.fill();
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 4; ctx.stroke();
        ctx.fillStyle = '#065f46'; ctx.font = 'bold 13px Inter';
        ctx.fillText('Square s = 4 (Area 16)', cx, cy);
        break;

      case 'circle':
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(37, 99, 235, 0.08)'; ctx.fill();
        ctx.fillStyle = '#2563eb'; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1e3a8a'; ctx.font = 'bold 13px Inter';
        ctx.fillText('Circle (x - h)² + (y - k)² = r²', cx, cy - r - 16);
        break;

      case 'radius':
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r, cy); ctx.stroke();
        ctx.fillStyle = '#2563eb'; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#92400e'; ctx.font = 'bold 13px Inter';
        ctx.fillText('Radius r = 4', cx + r / 2, cy - 14);
        break;

      case 'diameter':
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.stroke();
        ctx.fillStyle = '#831843'; ctx.font = 'bold 13px Inter';
        ctx.fillText('Diameter d = 2r = 8', cx, cy - 14);
        break;

      case 'chord':
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#06b6d4'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(cx - r * 0.7, cy - r * 0.7); ctx.lineTo(cx + r * 0.7, cy + r * 0.7); ctx.stroke();
        ctx.fillStyle = '#155e75'; ctx.font = 'bold 13px Inter';
        ctx.fillText('Chord Segment', cx, cy + 18);
        break;

      case 'arc':
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.3)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 6.5;
        ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 4, Math.PI / 2); ctx.stroke();
        ctx.fillStyle = '#065f46'; ctx.font = 'bold 13px Inter';
        ctx.fillText('Arc Length s = (θ/360) 2πr', cx + r * 0.75, cy);
        break;

      case 'sector':
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(245, 158, 11, 0.45)';
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, 0, Math.PI / 3); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 3.5; ctx.stroke();
        ctx.fillStyle = '#92400e'; ctx.font = 'bold 13px Inter';
        ctx.fillText('Sector Area (60°)', cx + r * 0.45, cy + 22);
        break;

      case 'tangent':
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r, cy); ctx.stroke();
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 5.5;
        ctx.beginPath(); ctx.moveTo(cx + r, cy - 110); ctx.lineTo(cx + r, cy + 110); ctx.stroke();
        ctx.fillStyle = '#065f46'; ctx.font = 'bold 13px Inter';
        ctx.fillText('Tangent Line (90° Perpendicular)', cx + r + 14, cy);
        break;

      case 'secant':
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#8b5cf6'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(0, cy - r * 0.5); ctx.lineTo(w, cy + r * 0.5); ctx.stroke();
        ctx.fillStyle = '#4c1d95'; ctx.font = 'bold 13px Inter';
        ctx.fillText('Secant Line (Intersects 2 Points)', cx, cy + r * 0.5 + 22);
        break;

      default:
        break;
    }

  }, [zoom, pan, activeTool]);

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-100">
        <div>
          <h3 className="font-extrabold text-2xl text-slate-900 flex items-center space-x-2">
            <span>High-Definition Coordinate Geometry Studio</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Select any mathematical tool from the enlarged studio toolbox below to inspect formulas, real-world examples, and plot high-definition vector figures on the canvas!
          </p>
        </div>

        {/* Viewport Zoom & Pan Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setZoom(prev => Math.min(prev + 0.2, 2.0))}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center space-x-1"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoom(prev => Math.max(prev - 0.2, 0.6))}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center space-x-1"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={handleResetView}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center space-x-1"
            title="Reset View"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ENLARGED PRO MATHEMATICAL TOOLBOX BAR */}
      <div className="p-5 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 rounded-3xl text-white space-y-3 shadow-2xl border-2 border-indigo-500/30">
        <div className="flex items-center justify-between text-xs font-black uppercase text-amber-400 tracking-wider">
          <div className="flex items-center space-x-2 text-sm">
            <Layers className="w-5 h-5 text-amber-400" />
            <span>INTERACTIVE MATHEMATICAL TOOLBOX (CLICK ANY OBJECT TO LEARN)</span>
          </div>
          <span className="text-xs text-sky-300 font-bold hidden sm:inline">15 Studio Tools</span>
        </div>

        <div className="flex items-center space-x-3 overflow-x-auto no-scrollbar py-2">
          {toolboxObjects.map((obj) => {
            const isSelected = activeTool === obj.id;
            return (
              <button
                key={obj.id}
                onClick={() => handleToolClick(obj)}
                className={`px-4 py-3 rounded-2xl text-xs font-extrabold flex items-center space-x-2.5 whitespace-nowrap transition-all cursor-pointer shadow-md ${
                  isSelected
                    ? 'bg-brand-600 text-white ring-4 ring-brand-300 scale-105 shadow-xl'
                    : 'bg-slate-800/90 text-slate-200 hover:bg-slate-700 border border-slate-700'
                }`}
              >
                <span className="text-xl">{obj.icon}</span>
                <span className="text-sm">{obj.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main High-Definition Geometry Graph Canvas */}
      <div className="relative aspect-square w-full max-w-xl mx-auto rounded-3xl overflow-hidden border-2 border-slate-300 bg-slate-50 shadow-xl">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain touch-none"
        />

        {/* Active Overlay Tag */}
        {activeTool && (
          <div className="absolute top-4 left-4 bg-slate-900/95 backdrop-blur-md px-4 py-2 rounded-2xl text-white text-xs sm:text-sm font-extrabold border border-indigo-500/40 shadow-lg flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Plotting: {toolboxObjects.find(o => o.id === activeTool)?.name}</span>
          </div>
        )}
      </div>

      {/* CLICK TO LEARN INFORMATION PANEL MODAL / DRAWER */}
      {clickToLearnObject && (
        <div className="p-6 sm:p-8 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 text-white rounded-3xl border-2 border-indigo-400/40 shadow-2xl space-y-6 animate-fadeIn">
          
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center space-x-4">
              <span className="text-4xl">{clickToLearnObject.icon}</span>
              <div>
                <span className="text-xs font-black uppercase text-sky-400 tracking-wider">
                  Click-to-Learn Object Inspector
                </span>
                <h4 className="text-2xl sm:text-3xl font-black text-white">
                  {clickToLearnObject.name}
                </h4>
              </div>
            </div>

            <button
              onClick={() => setClickToLearnObject(null)}
              className="p-2.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Definition */}
          <div className="space-y-1">
            <span className="text-xs font-extrabold uppercase text-amber-400">Definition:</span>
            <p className="text-base sm:text-lg text-slate-200 font-medium leading-relaxed">
              {clickToLearnObject.definition}
            </p>
          </div>

          {/* Formula */}
          {clickToLearnObject.formula && (
            <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 text-center space-y-1">
              <span className="text-xs font-extrabold uppercase text-slate-400 block">Mathematical Formula:</span>
              <div className="text-xl font-mono font-bold text-amber-300 py-1">
                <MathRenderer math={clickToLearnObject.formula} />
              </div>
            </div>
          )}

          {/* Real World Everyday Examples */}
          {clickToLearnObject.realWorldExamples && (
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase text-emerald-400">Real-World Everyday Applications:</span>
              <div className="flex flex-wrap gap-2">
                {clickToLearnObject.realWorldExamples.map((ex, idx) => (
                  <span key={idx} className="bg-emerald-500/20 text-emerald-200 border border-emerald-500/30 px-3.5 py-1.5 rounded-xl text-xs font-bold">
                    🌎 {ex}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Fun Fact */}
          {clickToLearnObject.funFact && (
            <div className="p-4 bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 rounded-2xl text-xs sm:text-sm font-medium">
              <span className="font-extrabold text-amber-300 uppercase block mb-0.5">🧠 Interesting Fun Fact:</span>
              <p>{clickToLearnObject.funFact}</p>
            </div>
          )}

        </div>
      )}

    </div>
  );
};

export default CoordinateGeometryLab;
