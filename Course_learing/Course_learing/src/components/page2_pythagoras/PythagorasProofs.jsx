import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Droplets, Grid, Sparkles, Layers } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

export const PythagorasProofs = () => {
  const [activeProof, setActiveProof] = useState('rearrange');
  const [rearrangeState, setRearrangeState] = useState(0); // 0 = split a^2 + b^2, 1 = hypotenuse c^2

  // Water fill animation state
  const waterCanvasRef = useRef(null);
  const [fillLevel, setFillLevel] = useState(0); // 0 to 1
  const [isPouring, setIsPouring] = useState(false);

  useEffect(() => {
    let animId;
    if (isPouring) {
      const loop = () => {
        setFillLevel(prev => {
          if (prev >= 1) {
            setIsPouring(false);
            audioSynth.playSuccess();
            return 1;
          }
          return prev + 0.01;
        });
        animId = requestAnimationFrame(loop);
      };
      animId = requestAnimationFrame(loop);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPouring]);

  // Water Fill Canvas Drawing
  useEffect(() => {
    if (activeProof !== 'water') return;
    const canvas = waterCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, h);

    // Draw Triangle in Center
    const cx = w * 0.45;
    const cy = h * 0.6;
    const a = 80;
    const b = 100;
    const c = Math.sqrt(a * a + b * b);

    // Right Triangle
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + b, cy);
    ctx.lineTo(cx, cy - a);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();

    // Square A (Side a)
    const waterAHeight = a * (1 - fillLevel);
    ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 2;
    ctx.strokeRect(cx - a, cy - a, a, a);

    // Water level in Square A draining
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(cx - a, cy - waterAHeight, a, waterAHeight);

    // Square B (Side b)
    const waterBHeight = b * (1 - fillLevel);
    ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2;
    ctx.strokeRect(cx, cy, b, b);

    // Water level in Square B draining
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(cx, cy + (b - waterBHeight), b, waterBHeight);

    // Square C (Hypotenuse c) filling up
    const angle = Math.atan2(-a, -b);
    ctx.save();
    ctx.translate(cx + b, cy);
    ctx.rotate(angle);

    ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, c, c);

    // Water filling in C
    const waterCHeight = c * fillLevel;
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, c - waterCHeight, c, waterCHeight);

    ctx.restore();

  }, [activeProof, fillLevel]);

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 my-6">
      
      {/* Header & Proof Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h3 className="font-extrabold text-lg text-slate-900 flex items-center space-x-2">
            <span>Visual & Interactive Proofs of Pythagoras</span>
            <span className="text-xs bg-purple-100 text-purple-800 px-2.5 py-0.5 rounded-full font-bold">
              Mathematical Rigor
            </span>
          </h3>
          <p className="text-xs text-slate-500">Understand WHY a² + b² = c² through shape rearrangement & fluid dynamics</p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-100 p-1.5 rounded-2xl">
          <button
            onClick={() => { setActiveProof('rearrange'); audioSynth.playClick(); }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              activeProof === 'rearrange' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-600 hover:text-brand-600'
            }`}
          >
            🧩 Rearrangement Proof
          </button>

          <button
            onClick={() => { setActiveProof('water'); audioSynth.playClick(); }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              activeProof === 'water' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-600 hover:text-brand-600'
            }`}
          >
            🌊 Water Pouring Proof
          </button>
        </div>
      </div>

      {/* Proof 1: Rearrangement Proof */}
      {activeProof === 'rearrange' && (
        <div className="pt-4 space-y-4">
          <div className="p-4 bg-purple-50 rounded-2xl border border-purple-200">
            <h4 className="font-bold text-sm text-purple-900">Bhāskara / Chinese Zhoubi Suanjing Rearrangement Proof</h4>
            <p className="text-xs text-purple-800 mt-1">
              Both large outer squares have equal side length <span className="font-mono font-bold">(a + b)</span> and contain 4 identical right triangles.
              Removing the 4 triangles from both leaves <span className="font-bold text-pink-600">a² + b²</span> on the left equal to <span className="font-bold text-brand-600">c²</span> on the right!
            </p>
          </div>

          {/* Interactive Rearrangement Canvas / Graphic */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-6 bg-slate-900 rounded-3xl text-white">
            
            {/* Left Square: Contains a^2 and b^2 */}
            <div className="space-y-3 text-center">
              <span className="text-xs font-bold text-pink-400">Configuration 1: Area (a² + b²)</span>
              <div className="relative aspect-square w-full max-w-[220px] mx-auto bg-slate-800 rounded-2xl p-2 border border-slate-700">
                {/* 4 Triangles in corners */}
                <div className="absolute top-2 left-2 w-24 h-16 bg-brand-500/40 border border-brand-400 text-[10px] font-bold flex items-center justify-center">Triangle 1</div>
                <div className="absolute top-2 right-2 w-16 h-24 bg-brand-500/40 border border-brand-400 text-[10px] font-bold flex items-center justify-center">Triangle 2</div>
                <div className="absolute bottom-2 left-2 w-16 h-24 bg-brand-500/40 border border-brand-400 text-[10px] font-bold flex items-center justify-center">Triangle 3</div>
                <div className="absolute bottom-2 right-2 w-24 h-16 bg-brand-500/40 border border-brand-400 text-[10px] font-bold flex items-center justify-center">Triangle 4</div>

                {/* Remaining central square areas */}
                <div className="absolute bottom-2 left-20 w-20 h-20 bg-pink-500/50 border border-pink-300 font-extrabold text-sm flex items-center justify-center">a²</div>
                <div className="absolute top-18 right-2 w-16 h-16 bg-emerald-500/50 border border-emerald-300 font-extrabold text-sm flex items-center justify-center">b²</div>
              </div>
            </div>

            {/* Right Square: Contains c^2 */}
            <div className="space-y-3 text-center">
              <span className="text-xs font-bold text-sky-400">Configuration 2: Area c²</span>
              <div className="relative aspect-square w-full max-w-[220px] mx-auto bg-slate-800 rounded-2xl p-2 border border-slate-700 flex items-center justify-center">
                {/* Large tilted square c^2 */}
                <div className="w-36 h-36 bg-sky-500/50 border-2 border-sky-300 transform rotate-12 font-extrabold text-xl flex items-center justify-center text-white shadow-glow">
                  c²
                </div>
              </div>
            </div>

          </div>

          <div className="p-4 bg-slate-900 text-white rounded-2xl text-center font-mono text-sm font-bold">
            Uncovered White Area = <span className="text-pink-400">a²</span> + <span className="text-emerald-400">b²</span> = <span className="text-sky-400">c²</span>
          </div>

        </div>
      )}

      {/* Proof 2: Water Pouring Animation */}
      {activeProof === 'water' && (
        <div className="pt-4 space-y-4">
          <div className="p-4 bg-sky-50 rounded-2xl border border-sky-200">
            <h4 className="font-bold text-sm text-sky-900 flex items-center space-x-2">
              <Droplets className="w-4 h-4 text-sky-600" />
              <span>Fluid Mechanics Proof: Water Conservation</span>
            </h4>
            <p className="text-xs text-sky-800 mt-1">
              Press "Pour Water" to observe liquid from small square <span className="font-bold text-pink-600">a²</span> and medium square <span className="font-bold text-emerald-600">b²</span> flowing together to fill hypotenuse square <span className="font-bold text-brand-600">c²</span> 100% perfectly!
            </p>
          </div>

          <div className="relative aspect-video w-full max-w-xl mx-auto rounded-3xl overflow-hidden border border-slate-800 bg-slate-950">
            <canvas
              ref={waterCanvasRef}
              width={600}
              height={400}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-center space-x-3 pt-2">
            <button
              onClick={() => {
                audioSynth.playClick();
                setIsPouring(true);
              }}
              disabled={isPouring || fillLevel >= 1}
              className="px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs rounded-2xl shadow-md flex items-center space-x-2 transition disabled:opacity-50"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>{isPouring ? 'Pouring Water...' : fillLevel >= 1 ? 'Squares Filled 100%' : 'Pour Water (a² + b² → c²)'}</span>
            </button>

            <button
              onClick={() => {
                audioSynth.playClick();
                setIsPouring(false);
                setFillLevel(0);
              }}
              className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl transition"
              title="Reset Water Level"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default PythagorasProofs;
