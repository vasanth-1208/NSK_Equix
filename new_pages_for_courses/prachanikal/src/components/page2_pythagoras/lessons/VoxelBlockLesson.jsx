import React, { useState } from 'react';
import { Box, Sparkles, RefreshCw, Layers, CheckCircle2 } from 'lucide-react';
import { audioSynth } from '../../../utils/audioSynth';

export const VoxelBlockLesson = () => {
  const [blocksA, setBlocksA] = useState(9); // 3x3
  const [blocksB, setBlocksB] = useState(16); // 4x4
  const [isMerging, setIsMerging] = useState(false);
  const [isMerged, setIsMerged] = useState(false);

  const totalBlocks = blocksA + blocksB; // 25 (5x5)

  const handleMerge = () => {
    setIsMerging(true);
    audioSynth.playClick();

    setTimeout(() => {
      setIsMerging(false);
      setIsMerged(true);
      audioSynth.playSuccess();
    }, 1200);
  };

  const handleReset = () => {
    setIsMerging(false);
    setIsMerged(false);
    audioSynth.playClick();
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-900 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
          <Box className="w-4 h-4 text-amber-700 animate-pulse" />
          <span>Minecraft-Style Voxel Block Simulator</span>
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900">
          Voxel Block Area Sum (3² + 4² = 5²)
        </h3>
        <p className="text-xs text-slate-500">
          Place voxel blocks into a 3x3 square (9 blocks) and a 4x4 square (16 blocks), then press Merge Blocks to watch them combine into a 5x5 square (25 blocks)!
        </p>
      </div>

      {/* Voxel Grid Display Scene */}
      <div className="p-6 bg-slate-950 rounded-3xl border-4 border-slate-800 shadow-2xl space-y-6 max-w-2xl mx-auto text-white">
        
        {!isMerged ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center justify-items-center">
            
            {/* Square 3x3 (9 blocks) */}
            <div className="space-y-2 text-center">
              <div className="text-xs font-black uppercase text-amber-400">Square a² = 3² (9 Voxel Blocks)</div>
              <div className="grid grid-cols-3 gap-1.5 p-3 bg-slate-900 rounded-2xl border border-amber-500/40 w-36 h-36">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-full h-full bg-gradient-to-tr from-amber-600 to-yellow-400 rounded-md shadow-md transform hover:scale-105 transition"
                  />
                ))}
              </div>
            </div>

            {/* Square 4x4 (16 blocks) */}
            <div className="space-y-2 text-center">
              <div className="text-xs font-black uppercase text-sky-400">Square b² = 4² (16 Voxel Blocks)</div>
              <div className="grid grid-cols-4 gap-1.5 p-3 bg-slate-900 rounded-2xl border border-sky-500/40 w-36 h-36">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-full h-full bg-gradient-to-tr from-sky-600 to-cyan-400 rounded-md shadow-md transform hover:scale-105 transition"
                  />
                ))}
              </div>
            </div>

          </div>
        ) : (
          /* Merged 5x5 Square (25 blocks) with Glow & Explosion Particles */
          <div className="space-y-4 text-center animate-fadeIn">
            <div className="text-sm font-black uppercase text-emerald-400 flex items-center justify-center space-x-2">
              <Sparkles className="w-5 h-5 text-amber-400 animate-spin" />
              <span>Merged Hypotenuse Square c² = 5² (25 Voxel Blocks!)</span>
            </div>

            <div className="grid grid-cols-5 gap-1.5 p-4 bg-slate-900 rounded-3xl border-4 border-emerald-400/60 shadow-glow max-w-xs mx-auto aspect-square">
              {Array.from({ length: 25 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-full h-full rounded-lg shadow-lg transform transition-all duration-500 ${
                    i < 9
                      ? 'bg-gradient-to-tr from-amber-500 to-yellow-300'
                      : 'bg-gradient-to-tr from-sky-500 to-cyan-300'
                  }`}
                />
              ))}
            </div>

            <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 rounded-2xl text-xs font-mono font-black">
              3² (9 Blocks) + 4² (16 Blocks) = 5² (25 Blocks)
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex items-center justify-center space-x-3 pt-2">
          {!isMerged ? (
            <button
              onClick={handleMerge}
              disabled={isMerging}
              className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-2xl text-sm font-extrabold shadow-xl flex items-center space-x-2 cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-5 h-5 text-yellow-200" />
              <span>{isMerging ? 'Merging Voxel Blocks...' : '💥 Merge Voxel Blocks'}</span>
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl text-sm font-extrabold shadow-lg flex items-center space-x-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Rebuild Voxel Blocks</span>
            </button>
          )}
        </div>

      </div>

    </div>
  );
};

export default VoxelBlockLesson;
