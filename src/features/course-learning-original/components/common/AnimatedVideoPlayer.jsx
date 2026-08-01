import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles, Film } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

export const AnimatedVideoPlayer = ({ 
  title = "Visual Math Concept Video", 
  duration = 45, // seconds
  type = "separation", // separation | pythagoras | circles
  onComplete,
  captions = [
    { start: 0, end: 10, text: "Welcome to EquiX! Let's visualize mathematical separation and distance." },
    { start: 10, end: 25, text: "Notice how coordinates form a right triangle on the 2D grid." },
    { start: 25, end: 38, text: "The horizontal change Δx and vertical change Δy combine using hypotenuse logic." },
    { start: 38, end: 45, text: "Distance d = √((x₂ - x₁)² + (y₂ - y₁)²). Explore interactively below!" }
  ]
}) => {
  const canvasRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [narrationEnabled, setNarrationEnabled] = useState(true);
  const animFrameRef = useRef(null);
  const completionNotifiedRef = useRef(false);

  // Sync animation loop with time
  useEffect(() => {
    if (currentTime >= duration && !completionNotifiedRef.current) {
      completionNotifiedRef.current = true;
      onComplete?.();
    }
  }, [currentTime, duration, onComplete]);

  useEffect(() => {
    if (currentTime < duration) {
      completionNotifiedRef.current = false;
    }
  }, [currentTime, duration]);

  useEffect(() => {
    let lastStamp = performance.now();

    const loop = (now) => {
      const dt = (now - lastStamp) / 1000;
      lastStamp = now;

      if (isPlaying) {
        setCurrentTime((prev) => {
          const next = prev + dt;
          if (next >= duration) {
            setIsPlaying(false);
            return duration;
          }
          return next;
        });
      }

      drawCanvasFrame(currentTime);
      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, currentTime, duration, type]);

  // Current caption
  const currentCaption = captions.find(c => currentTime >= c.start && currentTime <= c.end)?.text || "";

  // Trigger speech when caption changes if narration enabled
  const prevCaptionRef = useRef("");
  useEffect(() => {
    if (isPlaying && narrationEnabled && currentCaption && currentCaption !== prevCaptionRef.current) {
      prevCaptionRef.current = currentCaption;
      audioSynth.speakText(currentCaption);
    }
  }, [currentCaption, isPlaying, narrationEnabled]);

  // Canvas Drawing Logic according to Video Type
  const drawCanvasFrame = (t) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    // Clear background
    ctx.fillStyle = '#0f172a'; // Deep slate dark background for theater look
    ctx.fillRect(0, 0, w, h);

    // Draw background grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    const gridStep = 40;
    for (let x = 0; x < w; x += gridStep) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += gridStep) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    const progress = t / duration;

    if (type === 'separation') {
      // 2D Distance Video Animation
      const p1 = { x: w * 0.25, y: h * 0.65 };
      const p2x = w * 0.25 + (w * 0.45) * Math.sin(t * 0.8);
      const p2y = h * 0.65 - (h * 0.4) * Math.abs(Math.cos(t * 0.8));

      // Right triangle leg lines
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = '#3b82f6';
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2x, p1.y); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(p2x, p1.y); ctx.lineTo(p2x, p2y); ctx.stroke();
      ctx.setLineDash([]);

      // Main Distance Hypotenuse Line
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2x, p2y); ctx.stroke();

      // Points A and B
      ctx.fillStyle = '#2563eb';
      ctx.beginPath(); ctx.arc(p1.x, p1.y, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ec4899';
      ctx.beginPath(); ctx.arc(p2x, p2y, 10, 0, Math.PI * 2); ctx.fill();

      // Labels
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 16px Outfit, sans-serif';
      ctx.fillText('Point A', p1.x - 25, p1.y + 25);
      ctx.fillText('Point B', p2x + 15, p2y - 10);

      const dx = Math.round(p2x - p1.x);
      const dy = Math.round(p1.y - p2y);
      const dist = Math.round(Math.sqrt(dx * dx + dy * dy));

      ctx.fillStyle = '#38bdf8';
      ctx.font = '14px Inter, sans-serif';
      ctx.fillText(`Δx = ${dx} px`, (p1.x + p2x) / 2, p1.y + 20);
      ctx.fillText(`Δy = ${dy} px`, p2x + 10, (p1.y + p2y) / 2);

      // Floating equation overlay
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 20px Outfit, sans-serif';
      ctx.fillText(`Distance d = ${dist} units`, w * 0.05, h * 0.12);

    } else if (type === 'pythagoras') {
      // Pythagoras Video Animation: Growing squares on right triangle
      const cx = w * 0.35;
      const cy = h * 0.65;
      const sideA = 90 + Math.sin(t * 1.5) * 30;
      const sideB = 120;

      // Triangle
      ctx.fillStyle = 'rgba(59, 130, 246, 0.2)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + sideB, cy);
      ctx.lineTo(cx, cy - sideA);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Square A
      ctx.fillStyle = 'rgba(236, 72, 153, 0.3)';
      ctx.fillRect(cx - sideA, cy - sideA, sideA, sideA);
      ctx.strokeStyle = '#ec4899';
      ctx.strokeRect(cx - sideA, cy - sideA, sideA, sideA);

      // Square B
      ctx.fillStyle = 'rgba(16, 185, 129, 0.3)';
      ctx.fillRect(cx, cy, sideB, sideB);
      ctx.strokeStyle = '#10b981';
      ctx.strokeRect(cx, cy, sideB, sideB);

      // Formula display
      const a2 = Math.round(sideA * sideA);
      const b2 = Math.round(sideB * sideB);
      const c2 = a2 + b2;
      const c = Math.round(Math.sqrt(c2));

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px Outfit, sans-serif';
      ctx.fillText(`a² (${a2}) + b² (${b2}) = c² (${c2})`, w * 0.4, h * 0.2);

    } else if (type === 'circles') {
      // Circle Video Animation: Rotating wheel/radius vector
      const cx = w * 0.5;
      const cy = h * 0.5;
      const radius = 110 + Math.sin(t) * 20;

      // Orbit Circle
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Rotating Radius Spoke
      const angle = t * 2;
      const rx = cx + Math.cos(angle) * radius;
      const ry = cy + Math.sin(angle) * radius;

      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(rx, ry);
      ctx.stroke();

      // Center Point
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();

      // Perimeter Point
      ctx.fillStyle = '#ec4899';
      ctx.beginPath(); ctx.arc(rx, ry, 9, 0, Math.PI * 2); ctx.fill();

      // Live Equation
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 20px Outfit, sans-serif';
      ctx.fillText(`(x - h)² + (y - k)² = r² (r = ${Math.round(radius)})`, w * 0.2, h * 0.12);
    }
  };

  const handlePlayPause = () => {
    audioSynth.playClick();
    if (!isPlaying && currentTime >= duration) {
      setCurrentTime(0);
    }
    setIsPlaying(!isPlaying);
  };

  const handleRestart = () => {
    audioSynth.playClick();
    setCurrentTime(0);
    setIsPlaying(true);
  };

  return (
    <div className="w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 my-6">
      
      {/* Video Header Bar */}
      <div className="bg-slate-800/90 px-5 py-3 border-b border-slate-700/60 flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="p-1.5 bg-brand-500/20 text-brand-400 rounded-lg">
            <Film className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-extrabold text-sm text-white tracking-wide">{title}</h4>
            <p className="text-[11px] text-slate-400">Interactive Animated Concept Lesson</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setNarrationEnabled(!narrationEnabled)}
            className={`p-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition ${
              narrationEnabled ? 'bg-brand-600 text-white' : 'bg-slate-700 text-slate-300'
            }`}
            title="Toggle Voice Narration"
          >
            {narrationEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{narrationEnabled ? 'Voice On' : 'Muted'}</span>
          </button>
        </div>
      </div>

      {/* Canvas Viewport */}
      <div className="relative aspect-video w-full bg-slate-950 flex items-center justify-center">
        <canvas
          ref={canvasRef}
          width={800}
          height={450}
          className="w-full h-full object-contain"
        />

        {/* Captions Overlay Box */}
        {currentCaption && (
          <div className="absolute bottom-16 left-6 right-6 bg-slate-900/90 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-slate-700/80 text-center shadow-lg animate-in fade-in duration-300">
            <p className="text-sm font-semibold text-sky-200 leading-snug">
              💬 {currentCaption}
            </p>
          </div>
        )}

        {/* Play Overlay Button if Paused */}
        {!isPlaying && currentTime < duration && (
          <button
            onClick={handlePlayPause}
            className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-brand-600/90 text-white flex items-center justify-center shadow-glow hover:scale-110 transition duration-200"
          >
            <Play className="w-8 h-8 fill-white translate-x-0.5" />
          </button>
        )}
      </div>

      {/* Video Controls Bar */}
      <div className="p-4 bg-slate-900 flex flex-col space-y-3">
        
        {/* Progress Bar & Scrubber */}
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-slate-400">
            {Math.floor(currentTime)}s
          </span>
          <input
            type="range"
            min="0"
            max={duration}
            step="0.1"
            value={currentTime}
            onChange={(e) => setCurrentTime(parseFloat(e.target.value))}
            className="flex-1 accent-brand-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
          />
          <span className="text-xs font-mono text-slate-400">
            {duration}s
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePlayPause}
              className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs rounded-xl flex items-center space-x-2 transition"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white" />}
              <span>{isPlaying ? 'Pause' : 'Play Video'}</span>
            </button>

            <button
              onClick={handleRestart}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition"
              title="Restart Video"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs bg-brand-900/60 text-brand-300 font-bold px-3 py-1 rounded-full border border-brand-700/50 flex items-center space-x-1">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>30–90s Lesson Animation</span>
            </span>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AnimatedVideoPlayer;
