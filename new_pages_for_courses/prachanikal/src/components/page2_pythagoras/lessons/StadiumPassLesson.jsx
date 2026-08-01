import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, Award, CheckCircle2, Sparkles, Activity, Shield } from 'lucide-react';
import { audioSynth } from '../../../utils/audioSynth';

export const StadiumPassLesson = () => {
  const [pitchWidth, setPitchWidth] = useState(60); // meters (leg a)
  const [pitchLength, setPitchLength] = useState(80); // meters (leg b)
  const [isPassing, setIsPassing] = useState(false);
  const [passProgress, setPassProgress] = useState(0); // 0 to 1
  const [passCompleted, setPassCompleted] = useState(false);
  const [passSpeed, setPassSpeed] = useState(25); // m/s

  const diagonalDistance = Math.round(Math.sqrt(pitchWidth * pitchWidth + pitchLength * pitchLength));
  const straightWalkingDistance = pitchWidth + pitchLength;
  const timeSaved = Math.round(((straightWalkingDistance - diagonalDistance) / passSpeed) * 10) / 10;

  // Animate pass
  useEffect(() => {
    let animationFrame;
    if (isPassing) {
      const startTime = Date.now();
      const duration = (diagonalDistance / passSpeed) * 1000; // ms

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(1, elapsed / duration);
        setPassProgress(progress);

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        } else {
          setIsPassing(false);
          setPassCompleted(true);
          audioSynth.playSuccess();
        }
      };

      animationFrame = requestAnimationFrame(animate);
    }
    return () => cancelAnimationFrame(animationFrame);
  }, [isPassing, diagonalDistance, passSpeed]);

  const handleStartPass = () => {
    setPassProgress(0);
    setPassCompleted(false);
    setIsPassing(true);
    audioSynth.playClick();
  };

  const handleReset = () => {
    setIsPassing(false);
    setPassProgress(0);
    setPassCompleted(false);
    audioSynth.playClick();
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-900 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
          <Activity className="w-4 h-4 text-emerald-700 animate-pulse" />
          <span>Playable Stadium Pass Simulator</span>
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900">
          Football Stadium Diagonal Pass Vector
        </h3>
        <p className="text-xs text-slate-500">
          Adjust pitch dimensions, set pass speed, and press ▶ Play Pass to watch the ball travel along the diagonal hypotenuse vector!
        </p>
      </div>

      {/* Realistic Stadium Pitch Scene */}
      <div className="relative aspect-[16/10] w-full max-w-2xl mx-auto bg-gradient-to-b from-emerald-800 via-emerald-700 to-emerald-900 rounded-3xl p-6 overflow-hidden border-4 border-slate-900 shadow-2xl flex flex-col justify-between">
        
        {/* Stadium Grass Lines & Audience Texture */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.08)_50%,transparent_50%)] bg-[size:40px_100%]" />

        {/* Pitch Outer Boundary & Markings */}
        <div className="absolute inset-4 border-2 border-white/70 rounded-2xl pointer-events-none">
          {/* Halfway Line */}
          <div className="absolute top-0 bottom-0 left-1/2 -ml-[1px] w-[2px] bg-white/70" />
          {/* Center Circle */}
          <div className="absolute top-1/2 left-1/2 -ml-12 -mt-12 w-24 h-24 border-2 border-white/70 rounded-full" />
          {/* Penalty Boxes */}
          <div className="absolute top-1/4 bottom-1/4 left-0 w-16 border-r-2 border-y-2 border-white/70" />
          <div className="absolute top-1/4 bottom-1/4 right-0 w-16 border-l-2 border-y-2 border-white/70" />
        </div>

        {/* Goalkeeper / Player A (Bottom-Left Corner) */}
        <div className="absolute bottom-6 left-6 z-10 flex items-center space-x-2">
          <div className="w-10 h-10 rounded-full bg-amber-400 border-2 border-white flex items-center justify-center text-lg shadow-lg">
            🧤
          </div>
          <div className="bg-slate-900/90 text-amber-300 text-[10px] font-black px-2 py-0.5 rounded-md border border-amber-400/40">
            Player A (0, 0)
          </div>
        </div>

        {/* Receiver Player B (Top-Right Corner) */}
        <div className="absolute top-6 right-6 z-10 flex items-center space-x-2">
          <div className="bg-slate-900/90 text-sky-300 text-[10px] font-black px-2 py-0.5 rounded-md border border-sky-400/40">
            Player B ({pitchLength}m, {pitchWidth}m)
          </div>
          <div className="w-10 h-10 rounded-full bg-sky-500 border-2 border-white flex items-center justify-center text-lg shadow-lg">
            🏃
          </div>
        </div>

        {/* Diagonal Hypotenuse Pass Path Line */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <line
            x1="40" y1="calc(100% - 40px)"
            x2="calc(100% - 40px)" y2="40"
            stroke="#f59e0b" strokeWidth="4" strokeDasharray="8 6"
          />
        </svg>

        {/* Animated Football */}
        <div
          className="absolute z-20 transition-none"
          style={{
            left: `calc(40px + ${passProgress} * (100% - 80px))`,
            top: `calc(100% - 40px - ${passProgress} * (100% - 80px))`,
            transform: 'translate(-50%, -50%) scale(1.2)'
          }}
        >
          <div className={`text-2xl ${isPassing ? 'animate-spin' : ''}`}>⚽</div>
        </div>

        {/* Live Vector Overlay Badge */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-slate-950/90 text-white px-4 py-2 rounded-2xl border border-amber-400/50 shadow-2xl text-center">
          <div className="text-[10px] font-black uppercase text-amber-400">Diagonal Hypotenuse Vector</div>
          <div className="text-lg font-mono font-black text-amber-300">
            c = √({pitchWidth}² + {pitchLength}²) = <span className="text-emerald-400">{diagonalDistance} meters</span>
          </div>
        </div>

      </div>

      {/* Control Panel Sliders & Pass Trigger */}
      <div className="p-5 bg-slate-900 text-white rounded-3xl space-y-4 max-w-xl mx-auto shadow-xl border border-slate-800">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-300">
              <span>Pitch Width (Leg a): {pitchWidth}m</span>
            </div>
            <input
              type="range" min="30" max="90" step="5" value={pitchWidth}
              disabled={isPassing}
              onChange={(e) => setPitchWidth(parseInt(e.target.value))}
              className="w-full accent-amber-400"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-300">
              <span>Pitch Length (Leg b): {pitchLength}m</span>
            </div>
            <input
              type="range" min="40" max="120" step="5" value={pitchLength}
              disabled={isPassing}
              onChange={(e) => setPitchLength(parseInt(e.target.value))}
              className="w-full accent-sky-400"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-center space-x-3 pt-2">
          <button
            onClick={handleStartPass}
            disabled={isPassing}
            className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-2xl text-sm font-extrabold shadow-lg flex items-center space-x-2 disabled:opacity-50 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>{isPassing ? 'Passing Ball...' : '▶ Play Pass'}</span>
          </button>

          <button
            onClick={handleReset}
            disabled={isPassing}
            className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-2xl text-sm font-bold flex items-center space-x-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>

        {/* Pass Completed AI Explanation Card */}
        {passCompleted && (
          <div className="p-4 bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 rounded-2xl text-xs space-y-1 animate-fadeIn">
            <div className="flex items-center space-x-2 font-extrabold text-amber-300 text-sm">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>AI Tactical Analysis: Shortest Vector Path!</span>
            </div>
            <p>
              The diagonal pass traveled <strong>{diagonalDistance}m</strong> compared to <strong>{straightWalkingDistance}m</strong> along the sidelines. Kicking diagonally saved <strong>{straightWalkingDistance - diagonalDistance}m</strong> of travel distance and <strong>{timeSaved} seconds</strong> of pass time!
            </p>
          </div>
        )}

      </div>

    </div>
  );
};

export default StadiumPassLesson;
