import React, { useState, useRef, useEffect } from 'react';
import { 
  ZoomIn, ZoomOut, RotateCcw, X, Sparkles, Layers, Grid
} from 'lucide-react';
import MathRenderer from './MathRenderer';
import { audioSynth } from '../../utils/audioSynth';

export const MultiShapeGrapher = ({
  initialTool = 'circle',
  title = "MULTISHAPE GEOMETRY STUDIO",
  subtitle = ""
}) => {
  const canvasRef = useRef(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [activeTool, setActiveTool] = useState(initialTool);
  const [showGrid, setShowGrid] = useState(true);
  const [clickToLearnObject, setClickToLearnObject] = useState(null);

  // Minimal Toolbox Object Definitions (Icon + Tool Name ONLY in toolbox)
  const toolboxObjects = [
    {
      id: 'point',
      name: 'Point',
      icon: '📍',
      symbol: 'P(x, y)',
      definition: 'A point is an exact location in space represented by a coordinate pair (x, y) with zero length or width.',
      formula: 'P = (x, y)',
      realWorldImage: '📍 GPS Landmark Pin on Map',
      realWorldExamples: ['GPS Coordinates on Google Maps', 'House Address on Map', 'Pixel on Digital Screen'],
      funFact: 'A mathematical point has 0 dimensions, yet millions of points create lines and 3D worlds!'
    },
    {
      id: 'line-segment',
      name: 'Line Segment',
      icon: '📏',
      symbol: '\\overline{AB}',
      definition: 'A line segment is a straight portion of a line bounded by two distinct end points A and B.',
      formula: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
      realWorldImage: '📏 Straight Wooden Ruler Edge',
      realWorldExamples: ['Ruler Edge', 'Pencil Line', 'Guitar String'],
      funFact: 'A line segment is the shortest distance path between any two points in flat Euclidean geometry.'
    },
    {
      id: 'line',
      name: 'Line',
      icon: '↔',
      symbol: '\\overleftrightarrow{AB}',
      definition: 'A line is a straight 1D figure that extends infinitely in both opposite directions without ending.',
      formula: 'y = mx + c',
      realWorldImage: '🛤️ Parallel Railway Tracks & Road Centerlines',
      realWorldExamples: ['Infinite Railway Track', 'Road Centerline Markings', 'Laser Beam'],
      funFact: 'Any two points uniquely define exactly one straight line in geometry.'
    },
    {
      id: 'ray',
      name: 'Ray',
      icon: '➜',
      symbol: '\\overrightarrow{AB}',
      definition: 'A ray has one fixed starting endpoint A and extends infinitely in one direction through point B.',
      formula: 'A \\to \\infty',
      realWorldImage: '☀️ Sunlight Rays & Flashlight Beams',
      realWorldExamples: ['Sunlight Ray', 'Flashlight Beam', 'Arrow Flight Path'],
      funFact: 'Light traveling through vacuum is modeled as straight rays of photons.'
    },
    {
      id: 'angle',
      name: 'Angle',
      icon: '📐',
      symbol: '\\angle ABC = \\theta',
      definition: 'An angle is the amount of turn between two rays sharing a common endpoint called the vertex.',
      formula: '\\text{Right Angle } = 90^\\circ',
      realWorldImage: '✂️ Scissors Blades & Clock Hands',
      realWorldExamples: ['Corner of House Wall', 'Open Scissors', 'Clock Hands'],
      funFact: 'Ancient Babylonians divided full circular turns into 360 degrees because 360 has 24 factors!'
    },
    {
      id: 'right-triangle',
      name: 'Triangle',
      icon: '△',
      symbol: 'a^2 + b^2 = c^2',
      definition: 'A triangle containing exactly one 90° right angle corner where two perpendicular legs meet.',
      formula: 'a^2 + b^2 = c^2',
      realWorldImage: '🏠 Roof Rafter Timber & Carpenter Set Square',
      realWorldExamples: ['House Roof Rafter', 'Steel Bridge Truss', 'Tent Guy Ropes', 'Skatepark Ramp'],
      funFact: 'Triangles are the only rigid polygon shape that cannot deform without breaking side lengths.'
    },
    {
      id: 'square',
      name: 'Square',
      icon: '◻',
      symbol: '\\text{Area} = s^2',
      definition: 'A four-sided regular polygon with four equal side lengths and four 90° right angles.',
      formula: '\\text{Area } = s^2, \\quad \\text{Perimeter } = 4s',
      realWorldImage: '🏁 Chessboard Squares & Ceramic Floor Tiles',
      realWorldExamples: ['Chessboard Square', 'Floor Tile', 'Window Pane'],
      funFact: 'A square is both a rectangle and a rhombus simultaneously!'
    },
    {
      id: 'circle',
      name: 'Circle',
      icon: '⭕',
      symbol: '(x-h)^2 + (y-k)^2 = r^2',
      definition: 'A 2D curve forming a closed shape where all boundary points are at equal distance r from center (h,k).',
      formula: '\\text{Area } = \\pi r^2, \\quad C = 2\\pi r',
      realWorldImage: '🎡 Ferris Wheel & Athletic Stadium Track',
      realWorldExamples: ['Bicycle Wheel', 'Pizza', 'Ferris Wheel', 'Coin', 'Clock Face'],
      funFact: 'Circles have the maximum surface area for a given perimeter boundary length!'
    },
    {
      id: 'radius',
      name: 'Radius',
      icon: '📏',
      symbol: 'r = \\frac{d}{2}',
      definition: 'A line segment joining the center of a circle to any point on its outer border.',
      formula: 'r = \\frac{\\text{Diameter}}{2} = \\sqrt{\\frac{\\text{Area}}{\\pi}}',
      realWorldImage: '🚲 Bicycle Wheel Spokes & Umbrella Ribs',
      realWorldExamples: ['Bicycle Wheel Spokes', 'Umbrella Rib Steel', 'Round Dining Table Radius'],
      funFact: 'Every radius belonging to the same circle has the exact same equal length!'
    },
    {
      id: 'diameter',
      name: 'Diameter',
      icon: '📏',
      symbol: 'd = 2r',
      definition: 'A straight line passing through the center of a circle connecting two opposite border points.',
      formula: 'd = 2 \\times r = \\frac{\\text{Circumference}}{\\pi}',
      realWorldImage: '🎂 Measuring Birthday Cake & Water Pipe Opening',
      realWorldExamples: ['Measuring Birthday Cake', 'Water Pipe Opening Diameter', 'Coin Width'],
      funFact: 'The ratio of any circle\'s Circumference to its Diameter is ALWAYS Pi (3.14159...)!'
    },
    {
      id: 'chord',
      name: 'Chord',
      icon: '📏',
      symbol: '\\text{Chord}',
      definition: 'A line segment connecting any two points on a circle border. Diameter is the longest chord!',
      formula: '\\text{Chord Length } = 2r \\sin(\\theta/2)',
      realWorldImage: '🎸 Guitar Strings across Soundhole & Arch Bridge Deck',
      realWorldExamples: ['Guitar Strings across Soundhole', 'Arch Bridge Deck', 'Bow and Arrow String'],
      funFact: 'The diameter is the longest possible chord inside any circle.'
    },
    {
      id: 'arc',
      name: 'Arc',
      icon: '🌙',
      symbol: 's = \\left(\\frac{\\theta}{360}\\right) 2\\pi r',
      definition: 'A curved portion of the outer boundary perimeter of a circle.',
      formula: 's = \\frac{\\theta}{360} \\times 2\\pi r',
      realWorldImage: '🌈 Rainbow Sky Arch & Stone Bridge Arch',
      realWorldExamples: ['Rainbow Sky Arch', 'Stone Bridge Arch', 'Stadia Track Turn'],
      funFact: 'A full 360° arc equals the complete circumference of the circle.'
    },
    {
      id: 'sector',
      name: 'Sector',
      icon: '🍕',
      symbol: '\\text{Area} = \\left(\\frac{\\theta}{360}\\right) \\pi r^2',
      definition: 'A wedge-shaped pie portion of a circle enclosed by two radii and an outer arc.',
      formula: '\\text{Sector Area} = \\frac{\\theta}{360} \\times \\pi r^2',
      realWorldImage: '🍕 Large Pizza Slice & Pie Chart Segment',
      realWorldExamples: ['Pizza Slice', 'Pie Chart Segment', 'Cake Slice', 'Windshield Wiper Sweep'],
      funFact: 'Pie charts use circular sectors to visually display percentage proportions.'
    },
    {
      id: 'tangent',
      name: 'Tangent',
      icon: '📏',
      symbol: '\\text{Tangent } \\perp \\text{ Radius}',
      definition: 'A straight line touching a circle at EXACTLY one point, forming a 90° right angle with radius.',
      formula: '\\text{Angle with Radius } = 90^\\circ',
      realWorldImage: '🚗 Car Tire touching Road Surface',
      realWorldExamples: ['Car Tire touching Road Surface', 'Ball resting on Floor', 'Train Wheel on Rail'],
      funFact: 'A tangent line is ALWAYS perpendicular (90°) to the circle radius at point of contact!'
    },
    {
      id: 'secant',
      name: 'Secant',
      icon: '📏',
      symbol: '\\text{Secant}',
      definition: 'A straight line that cuts through a circle intersecting its boundary at two distinct points.',
      formula: '\\text{Intersects circle at 2 points}',
      realWorldImage: '🔪 Knife Slicing Round Apple',
      realWorldExamples: ['Knife Slicing Round Apple', 'Tunnel cutting through Circular Hill'],
      funFact: 'A secant line contains an internal chord segment bounded by the circle perimeter.'
    },
    {
      id: 'reflection',
      name: 'Distance',
      icon: '📐',
      symbol: 'd = \\sqrt{\\Delta x^2 + \\Delta y^2}',
      definition: 'Straight line distance calculation between two points on the coordinate plane.',
      formula: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
      realWorldImage: '📏 Direct Line Vector Separation',
      realWorldExamples: ['Euclidean Distance', 'GPS Flight Vector'],
      funFact: 'Distance is always non-negative in Euclidean space!'
    },
    {
      id: 'rotation',
      name: 'Measure',
      icon: '📏',
      symbol: '\\text{Measure}',
      definition: 'Measurement tool to compute exact angles, lengths, and side ratios on canvas.',
      formula: '\\text{Angle } \\theta, \\quad \\text{Length } L',
      realWorldImage: '📐 Architectural Measurement Scale',
      realWorldExamples: ['Architect Measurement', 'Carpentry Scale'],
      funFact: 'Accurate measurement is the cornerstone of geometry and engineering!'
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

  // Professional High-Definition Canvas Engine (Retina 2x Scaling & Crisp Rendering)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const dpr = window.devicePixelRatio || 2;
    const displayWidth = canvas.clientWidth || 800;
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

    if (showGrid) {
      // Minor Grid Lines
      ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1;
      for (let i = -24; i <= 24; i++) {
        const x = originX + i * (scale / 2);
        const y = originY - i * (scale / 2);
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // Major Grid Lines
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.5;
      for (let i = -12; i <= 12; i++) {
        const x = originX + i * scale;
        const y = originY - i * scale;
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
    }

    // Main Axes
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(0, originY); ctx.lineTo(w, originY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(originX, 0); ctx.lineTo(originX, h); ctx.stroke();

    // Arrow Heads
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.moveTo(w - 2, originY); ctx.lineTo(w - 14, originY - 7); ctx.lineTo(w - 14, originY + 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(originX, 2); ctx.lineTo(originX - 7, 14); ctx.lineTo(originX + 7, 14); ctx.fill();

    // Ticks & Large Axis Numbers
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 14px Inter';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';

    for (let i = -12; i <= 12; i += 2) {
      if (i !== 0) {
        const x = originX + i * scale;
        const y = originY - i * scale;
        ctx.beginPath(); ctx.moveTo(x, originY - 6); ctx.lineTo(x, originY + 6); ctx.stroke();
        ctx.fillText(`${i}`, x, originY + 22);
        ctx.beginPath(); ctx.moveTo(originX - 6, y); ctx.lineTo(originX + 6, y); ctx.stroke();
        ctx.fillText(`${i}`, originX - 22, y);
      }
    }
    ctx.fillText('0', originX - 14, originY + 16);
    ctx.fillText('X', w - 20, originY - 18);
    ctx.fillText('Y', originX + 20, 20);

    // MultiShape Dynamic High-Definition Vector Plotting
    const cx = originX;
    const cy = originY;
    const r = 4 * scale;

    switch (activeTool) {
      case 'point':
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.arc(originX + 3 * scale, originY - 4 * scale, 10, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke();
        ctx.fillStyle = '#991b1b'; ctx.font = 'black 14px Inter';
        ctx.fillText('P(3, 4)', originX + 3 * scale + 32, originY - 4 * scale);
        break;

      case 'line-segment':
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(originX + 1 * scale, originY - 2 * scale); ctx.lineTo(originX + 6 * scale, originY - 6 * scale); ctx.stroke();
        ctx.fillStyle = '#1d4ed8';
        ctx.beginPath(); ctx.arc(originX + 1 * scale, originY - 2 * scale, 8, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(originX + 6 * scale, originY - 6 * scale, 8, 0, Math.PI * 2); ctx.fill();
        ctx.font = 'bold 13px Inter';
        ctx.fillText('A(1,2)', originX + 1 * scale - 24, originY - 2 * scale);
        ctx.fillText('B(6,6)', originX + 6 * scale + 28, originY - 6 * scale);
        break;

      case 'line':
        ctx.strokeStyle = '#8b5cf6'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(0, originY + 2 * scale); ctx.lineTo(w, originY - 6 * scale); ctx.stroke();
        ctx.fillStyle = '#5b21b6'; ctx.font = 'bold 14px Inter';
        ctx.fillText('Line y = mx + c', originX + 2 * scale, originY - 3.5 * scale);
        break;

      case 'ray':
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 6 * scale, cy - 6 * scale); ctx.stroke();
        ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
        ctx.font = 'bold 14px Inter'; ctx.fillText('Ray Origin (0,0) → ∞', cx + 3 * scale, cy - 3 * scale - 16);
        break;

      case 'angle':
        ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 5 * scale, cy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 3 * scale, cy - 5 * scale); ctx.stroke();
        ctx.fillStyle = 'rgba(236, 72, 153, 0.25)';
        ctx.beginPath(); ctx.arc(cx, cy, 2 * scale, -Math.PI / 3, 0); ctx.lineTo(cx, cy); ctx.fill();
        ctx.fillStyle = '#9d174d'; ctx.font = 'bold 14px Inter';
        ctx.fillText('Angle θ = 60°', cx + 2.5 * scale, cy - 1 * scale);
        break;

      case 'right-triangle':
      case 'triangle':
        ctx.fillStyle = 'rgba(37, 99, 235, 0.15)';
        ctx.beginPath(); ctx.moveTo(cx - 3 * scale, cy + 2 * scale); ctx.lineTo(cx + 4 * scale, cy + 2 * scale); ctx.lineTo(cx - 3 * scale, cy - 3 * scale); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 4.5; ctx.stroke();
        ctx.fillStyle = '#1e3a8a'; ctx.font = 'bold 14px Inter';
        ctx.fillText('Right Triangle a² + b² = c²', cx, cy - 0.5 * scale);
        break;

      case 'square':
        ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
        ctx.beginPath(); ctx.rect(cx - 2 * scale, cy - 2 * scale, 4 * scale, 4 * scale); ctx.fill();
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 4.5; ctx.stroke();
        ctx.fillStyle = '#065f46'; ctx.font = 'bold 14px Inter';
        ctx.fillText('Square s = 4 (Area 16)', cx, cy);
        break;

      case 'circle':
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(37, 99, 235, 0.08)'; ctx.fill();
        ctx.fillStyle = '#2563eb'; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1e3a8a'; ctx.font = 'bold 14px Inter';
        ctx.fillText('Circle (x - h)² + (y - k)² = r²', cx, cy - r - 18);
        break;

      case 'radius':
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 5.5;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r, cy); ctx.stroke();
        ctx.fillStyle = '#2563eb'; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#92400e'; ctx.font = 'bold 14px Inter';
        ctx.fillText('Radius r = 4', cx + r / 2, cy - 16);
        break;

      case 'diameter':
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 5.5;
        ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.stroke();
        ctx.fillStyle = '#831843'; ctx.font = 'bold 14px Inter';
        ctx.fillText('Diameter d = 2r = 8', cx, cy - 16);
        break;

      case 'chord':
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#06b6d4'; ctx.lineWidth = 5.5;
        ctx.beginPath(); ctx.moveTo(cx - r * 0.7, cy - r * 0.7); ctx.lineTo(cx + r * 0.7, cy + r * 0.7); ctx.stroke();
        ctx.fillStyle = '#155e75'; ctx.font = 'bold 14px Inter';
        ctx.fillText('Chord Segment', cx, cy + 20);
        break;

      case 'arc':
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.3)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 4, Math.PI / 2); ctx.stroke();
        ctx.fillStyle = '#065f46'; ctx.font = 'bold 14px Inter';
        ctx.fillText('Arc Length s = (θ/360) 2πr', cx + r * 0.75, cy);
        break;

      case 'sector':
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(245, 158, 11, 0.45)';
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, 0, Math.PI / 3); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 4; ctx.stroke();
        ctx.fillStyle = '#92400e'; ctx.font = 'bold 14px Inter';
        ctx.fillText('Sector Area (60°)', cx + r * 0.45, cy + 24);
        break;

      case 'tangent':
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r, cy); ctx.stroke();
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(cx + r, cy - 140); ctx.lineTo(cx + r, cy + 140); ctx.stroke();
        ctx.fillStyle = '#065f46'; ctx.font = 'bold 14px Inter';
        ctx.fillText('Tangent Line (90° Perpendicular)', cx + r + 16, cy);
        break;

      case 'secant':
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#8b5cf6'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(0, cy - r * 0.5); ctx.lineTo(w, cy + r * 0.5); ctx.stroke();
        ctx.fillStyle = '#4c1d95'; ctx.font = 'bold 14px Inter';
        ctx.fillText('Secant Line (Intersects 2 Points)', cx, cy + r * 0.5 + 22);
        break;

      default:
        break;
    }

  }, [zoom, pan, activeTool, showGrid]);

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-100">
        <div>
          <h3 className="font-black text-2xl sm:text-3xl text-slate-900 tracking-tight">
            {title}
          </h3>
        </div>

        {/* Viewport & Grid Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowGrid(prev => !prev)}
            className={`p-3 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center space-x-1.5 transition cursor-pointer ${
              showGrid ? 'bg-brand-100 text-brand-700' : 'bg-slate-100 text-slate-600'
            }`}
            title="Toggle Grid"
          >
            <Grid className="w-5 h-5" />
            <span>Grid</span>
          </button>
          <button
            onClick={() => setZoom(prev => Math.min(prev + 0.2, 2.0))}
            className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center space-x-1 cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-5 h-5" />
          </button>
          <button
            onClick={() => setZoom(prev => Math.max(prev - 0.2, 0.6))}
            className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center space-x-1 cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-5 h-5" />
          </button>
          <button
            onClick={handleResetView}
            className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center space-x-1 cursor-pointer"
            title="Reset View"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* CLEAN, MINIMAL ICON-ONLY TOOLBOX GRID (NO SUBTITLE, NO DESCRIPTIONS) */}
      <div className="p-6 bg-slate-900 rounded-3xl text-white space-y-4 shadow-xl border border-slate-800">
        
        {/* Responsive Grid with Clean White Cards & Blue Borders */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-9 gap-3">
          {toolboxObjects.map((obj) => {
            const isSelected = activeTool === obj.id;
            return (
              <button
                key={obj.id}
                onClick={() => handleToolClick(obj)}
                className={`p-3 rounded-2xl transition-all cursor-pointer flex flex-col items-center justify-center space-y-1.5 shadow-sm hover:scale-105 min-h-[75px] ${
                  isSelected
                    ? 'bg-brand-600 text-white ring-4 ring-brand-300 shadow-xl border-transparent'
                    : 'bg-white text-slate-900 border-2 border-brand-200 hover:border-brand-500'
                }`}
              >
                <span className="text-2xl leading-none">{obj.icon}</span>
                <span className="text-xs font-black tracking-tight text-center leading-tight">
                  {obj.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* FULL-WIDTH 768px HIGH-DEFINITION GEOMETRY CANVAS */}
      <div className="relative aspect-[16/9] min-h-[600px] w-full rounded-3xl overflow-hidden border-2 border-slate-300 bg-slate-50 shadow-2xl">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain touch-none"
        />

        {/* Active Overlay Tag */}
        {activeTool && (
          <div className="absolute top-4 left-4 bg-slate-900/95 backdrop-blur-md px-5 py-2.5 rounded-2xl text-white text-xs sm:text-base font-extrabold border border-indigo-500/40 shadow-xl flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span>Plotting: {toolboxObjects.find(o => o.id === activeTool)?.name}</span>
          </div>
        )}
      </div>

      {/* CLICK TO LEARN INFORMATION PANEL BELOW THE GRAPH CANVAS */}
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

          {/* Real-World Image Badge */}
          {clickToLearnObject.realWorldImage && (
            <div className="p-4 bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 rounded-2xl space-y-1">
              <span className="text-xs font-extrabold uppercase text-emerald-400 block">📸 Real-World Image & Application:</span>
              <p className="text-sm sm:text-base font-bold">{clickToLearnObject.realWorldImage}</p>
            </div>
          )}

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
              <span className="text-xs font-extrabold uppercase text-emerald-400">Everyday Applications:</span>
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

export default MultiShapeGrapher;
