import React, { useState } from 'react';
import { Box, Sparkles, RefreshCw, Undo2, Redo2, Layers, CheckCircle2, Video } from 'lucide-react';
import { audioSynth } from '../../../utils/audioSynth';

export const VoxelBlockBuilderProof = () => {
  const [placedA, setPlacedA] = useState(0); // 0 to 9 cubes
  const [placedB, setPlacedB] = useState(0); // 0 to 16 cubes
  const [historyA, setHistoryA] = useState([]);
  const [historyB, setHistoryB] = useState([]);
  const [isMerged, setIsMerged] = useState(false);
  const [cameraView, setCameraView] = useState('3d'); // '3d', 'top'

  const handlePlaceBlockA = () => {
    if (placedA < 9) {
      setHistoryA(prev => [...prev, placedA]);
      setPlacedA(prev => prev + 1);
      audioSynth.playClick();
    }
  };

  const handlePlaceBlockB = () => {
    if (placedB < 16) {
      setHistoryB(prev => [...prev, placedB]);
      setPlacedB(prev => prev + 1);
      audioSynth.playClick();
    }
  };

  const handleUndo = () => {
    if (historyB.length > 0) {
      const last = historyB[historyB.length - 1];
      setHistoryB(prev => prev.slice(0, -1));
      setPlacedB(last);
      audioSynth.playClick();
    } else if (historyA.length > 0) {
      const last = historyA[historyA.length - 1];
      setHistoryA(prev => prev.slice(0, -1));
      setPlacedA(last);
      audioSynth.playClick();
    }
  };

  const handleMerge = () => {
    if (placedA === 9 && placedB === 16) {
      setIsMerged(true);
      audioSynth.playSuccess();
    }
  };

  const handleReset = () => {
    setPlacedA(0);
    setPlacedB(0);
    setHistoryA([]);
    setHistoryB([]);
    setIsMerged(false);
    audioSynth.playClick();
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-900 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
            <Box className="w-4 h-4 text-amber-700 animate-pulse" />
            <span>Flagship Proof 5 • Minecraft Voxel Game</span>
          </div>
          <h3 className="text-2xl font-extrabold text-slate-900">
            Voxel Block Builder (3² + 4² = 5²)
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Build a 3x3 square (9 cubes) and 4x4 square (16 cubes) manually. Press "Merge" to watch blocks lift in 3D, rotate, and assemble into a 5x5 square (25 cubes)!
          </p>
        </div>

        {/* Toolbar Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setCameraView(prev => (prev === '3d' ? 'top' : '3d'))}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-2xl transition cursor-pointer flex items-center space-x-1.5"
          >
            <Video className="w-4 h-4" />
            <span>{cameraView === '3d' ? '3D View' : 'Top View'}</span>
          </button>

          <button
            onClick={handleUndo}
            disabled={historyA.length === 0 && historyB.length === 0}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl transition cursor-pointer disabled:opacity-40"
            title="Undo Block Placement"
          >
            <Undo2 className="w-4 h-4" />
          </button>

          <button
            onClick={handleReset}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl transition cursor-pointer"
            title="Reset Builder"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Voxel Builder Scene */}
      <div className="p-6 bg-slate-950 rounded-3xl border-4 border-slate-800 shadow-2xl space-y-6 max-w-xl mx-auto text-white text-center">
        
        {!isMerged ? (
          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-6 items-center justify-items-center transition-all duration-500 ${
            cameraView === '3d' ? '[transform:rotateX(20deg)]' : ''
          }`}>
            
            {/* Square A (3x3 = 9 Cubes) */}
            <div className="space-y-2">
              <div className="text-xs font-black uppercase text-amber-400">
                Square a² (3x3): {placedA}/9 Cubes
              </div>
              <div className="grid grid-cols-3 gap-1.5 p-3 bg-slate-900 rounded-2xl border border-amber-500/40 w-40 h-40 shadow-inner">
                {Array.from({ length: 9 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={handlePlaceBlockA}
                    className={`w-full h-full rounded-lg shadow-md transition-all cursor-pointer ${
                      i < placedA
                        ? 'bg-gradient-to-tr from-amber-500 to-yellow-300 border-2 border-white scale-105 shadow-xl'
                        : 'bg-slate-800/60 hover:bg-slate-700/80 border border-dashed border-amber-500/30'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={handlePlaceBlockA}
                disabled={placedA >= 9}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs rounded-xl shadow transition disabled:opacity-40 cursor-pointer"
              >
                + Add Voxel Cube ({placedA}/9)
              </button>
            </div>

            {/* Square B (4x4 = 16 Cubes) */}
            <div className="space-y-2">
              <div className="text-xs font-black uppercase text-sky-400">
                Square b² (4x4): {placedB}/16 Cubes
              </div>
              <div className="grid grid-cols-4 gap-1.5 p-3 bg-slate-900 rounded-2xl border border-sky-500/40 w-40 h-40 shadow-inner">
                {Array.from({ length: 16 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={handlePlaceBlockB}
                    className={`w-full h-full rounded-lg shadow-md transition-all cursor-pointer ${
                      i < placedB
                        ? 'bg-gradient-to-tr from-sky-500 to-cyan-300 border-2 border-white scale-105 shadow-xl'
                        : 'bg-slate-800/60 hover:bg-slate-700/80 border border-dashed border-sky-500/30'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={handlePlaceBlockB}
                disabled={placedB >= 16}
                className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white font-black text-xs rounded-xl shadow transition disabled:opacity-40 cursor-pointer"
              >
                + Add Voxel Cube ({placedB}/16)
              </button>
            </div>

          </div>
        ) : (
          /* Merged 5x5 Square (25 Cubes) 3D Celebration */
          <div className="space-y-4 animate-fadeIn">
            <div className="text-sm font-black uppercase text-emerald-400 flex items-center justify-center space-x-2">
              <Sparkles className="w-5 h-5 text-amber-400 animate-spin" />
              <span>VOXEL MERGE COMPLETE: 5x5 HYPOTENUSE SQUARE!</span>
            </div>

            <div className="grid grid-cols-5 gap-1.5 p-4 bg-slate-900 rounded-3xl border-4 border-emerald-400/60 shadow-glow max-w-xs mx-auto aspect-square [transform:rotateX(15deg)_rotateY(-10deg)] transition-all duration-700">
              {Array.from({ length: 25 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-full h-full rounded-lg shadow-lg transform transition-all hover:scale-110 ${
                    i < 9 ? 'bg-gradient-to-tr from-amber-500 to-yellow-300' : 'bg-gradient-to-tr from-sky-500 to-cyan-300'
                  }`}
                />
              ))}
            </div>

            <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 rounded-2xl text-xs sm:text-sm font-mono font-black">
              3² (9 Cubes) + 4² (16 Cubes) = 5² (25 Cubes)
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex items-center justify-center space-x-3 pt-2">
          {!isMerged ? (
            <button
              onClick={handleMerge}
              disabled={placedA < 9 || placedB < 16}
              className="px-6 py-3 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-700 text-slate-950 font-black text-xs sm:text-sm rounded-2xl shadow-xl transition cursor-pointer disabled:opacity-40"
            >
              💥 Lift & Merge Voxels Into 5x5 Square
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-lg transition cursor-pointer flex items-center space-x-2"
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

export default VoxelBlockBuilderProof;
