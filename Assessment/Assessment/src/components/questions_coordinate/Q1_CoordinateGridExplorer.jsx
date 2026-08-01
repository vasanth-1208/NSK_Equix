import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, CheckCircle2, RefreshCw } from 'lucide-react';

export const Q1_CoordinateGridExplorer = ({ onStateChange, soundEnabled = false }) => {
  const [point, setPoint] = useState({ x: 0, y: 0 });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const targetX = 4;
  const targetY = 3;

  const handleGridClick = (e) => {
    if (isSubmitted) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Grid bounds 0..8
    const gridX = Math.max(0, Math.min(8, Math.round((clickX / rect.width) * 8)));
    const gridY = Math.max(0, Math.min(8, Math.round(((rect.height - clickY) / rect.height) * 8)));

    setPoint({ x: gridX, y: gridY });
    const isCorrect = gridX === targetX && gridY === targetY;
    if (onStateChange) {
      onStateChange({ x: gridX, y: gridY }, isCorrect);
    }
  };

  const handleCheck = () => {
    setIsSubmitted(true);
    const isCorrect = point.x === targetX && point.y === targetY;
    if (onStateChange) {
      onStateChange({ x: point.x, y: point.y }, isCorrect);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setPoint({ x: 0, y: 0 });
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">
              Interactive Grid Workspace
            </span>
            <h4 className="text-lg font-bold text-white">Plot Point P(4, 3)</h4>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 font-mono text-sm">
            <MapPin className="w-4 h-4 text-brand-400" />
            <span>Current Position: P({point.x}, {point.y})</span>
          </div>
        </div>

        {/* 2D Interactive Grid */}
        <div className="relative aspect-square max-w-md mx-auto bg-slate-950 rounded-2xl border border-slate-800 p-4 select-none cursor-pointer overflow-hidden shadow-inner" onClick={handleGridClick}>
          {/* Grid lines */}
          <div className="absolute inset-4 grid grid-cols-8 grid-rows-8">
            {Array.from({ length: 64 }).map((_, i) => (
              <div key={i} className="border-r border-b border-slate-800/50" />
            ))}
          </div>

          {/* Axes */}
          <div className="absolute left-4 right-4 bottom-4 h-0.5 bg-brand-500/50" />
          <div className="absolute top-4 bottom-4 left-4 w-0.5 bg-accent-cyan/50" />

          {/* Axis Labels */}
          <span className="absolute right-2 bottom-1 text-[10px] font-mono text-brand-400">X →</span>
          <span className="absolute left-1 top-2 text-[10px] font-mono text-accent-cyan">Y ↑</span>

          {/* Target Indicator */}
          <div
            className="absolute w-6 h-6 rounded-full border-2 border-dashed border-emerald-400/60 -translate-x-1/2 -translate-y-1/2 pointer-events-none animate-pulse flex items-center justify-center"
            style={{
              left: `calc(16px + ${(targetX / 8) * (100 - 8)}%)`,
              bottom: `calc(16px + ${(targetY / 8) * (100 - 8)}%)`,
            }}
          >
            <span className="text-[8px] font-bold text-emerald-400">P</span>
          </div>

          {/* User Plotted Point */}
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            className="absolute w-7 h-7 rounded-full bg-gradient-to-r from-brand-500 to-accent-cyan -translate-x-1/2 -translate-y-1/2 shadow-glow-blue flex items-center justify-center border-2 border-white pointer-events-none"
            style={{
              left: `calc(16px + ${(point.x / 8) * (100 - 8)}%)`,
              bottom: `calc(16px + ${(point.y / 8) * (100 - 8)}%)`,
            }}
          >
            <MapPin className="w-4 h-4 text-white fill-white" />
          </motion.div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            onClick={handleReset}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Position</span>
          </button>
          <button
            onClick={handleCheck}
            className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-glow-blue flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Lock Coordinates</span>
          </button>
        </div>
      </div>
    </div>
  );
};

