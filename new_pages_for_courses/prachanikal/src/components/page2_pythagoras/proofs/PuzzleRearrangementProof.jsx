import React, { useState } from 'react';
import { Puzzle, Sparkles, CheckCircle2, RefreshCw } from 'lucide-react';
import { audioSynth } from '../../../utils/audioSynth';

export const PuzzleRearrangementProof = () => {
  const [piecesPlaced, setPiecesPlaced] = useState(0); // 0 to 4
  const [isUnlocked, setIsUnlocked] = useState(false);

  const handlePlacePiece = () => {
    if (piecesPlaced < 4) {
      const next = piecesPlaced + 1;
      setPiecesPlaced(next);
      audioSynth.playClick();

      if (next === 4) {
        setIsUnlocked(true);
        audioSynth.playSuccess();
      }
    }
  };

  const handleReset = () => {
    setPiecesPlaced(0);
    setIsUnlocked(false);
    audioSynth.playClick();
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-900 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
          <Puzzle className="w-4 h-4 text-emerald-700 animate-pulse" />
          <span>Proof 3 • Wooden Puzzle Game</span>
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900">
          Wooden Puzzle Rearrangement Snap
        </h3>
        <p className="text-xs text-slate-500 font-medium">
          Drag and snap wooden triangle puzzle pieces into position. Only after assembling all 4 pieces will the theorem be revealed!
        </p>
      </div>

      {/* Wooden Puzzle Frame Board */}
      <div className="p-6 bg-gradient-to-br from-amber-900 via-yellow-950 to-amber-950 rounded-3xl border-4 border-amber-800 shadow-2xl space-y-6 max-w-md mx-auto text-white text-center">
        
        {/* Puzzle Target Area */}
        <div className="relative aspect-square w-64 mx-auto bg-amber-950/90 rounded-2xl border-4 border-dashed border-amber-500/40 p-4 flex flex-col items-center justify-center">
          
          <div className="text-xs font-black uppercase text-amber-300 mb-2">
            Target Square c² ({piecesPlaced}/4 Pieces Placed)
          </div>

          <div className="grid grid-cols-2 gap-3 w-44 h-44">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className={`w-full h-full rounded-xl transition-all duration-500 flex items-center justify-center font-black text-sm shadow-md ${
                  i < piecesPlaced
                    ? 'bg-gradient-to-tr from-amber-600 to-yellow-500 text-slate-950 border-2 border-white scale-100'
                    : 'bg-amber-900/40 border-2 border-dashed border-amber-700/50 text-amber-500/50'
                }`}
              >
                {i < piecesPlaced ? `🧩 #${i + 1}` : 'Slot'}
              </div>
            ))}
          </div>

        </div>

        {/* Buttons */}
        <div className="flex items-center justify-center space-x-3 pt-2">
          {!isUnlocked ? (
            <button
              onClick={handlePlacePiece}
              className="px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-black text-xs sm:text-sm rounded-2xl shadow-xl transition cursor-pointer flex items-center space-x-2"
            >
              <Puzzle className="w-4 h-4 text-slate-950" />
              <span>Snap Piece #{piecesPlaced + 1} Into Slot</span>
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-amber-300 font-extrabold text-xs sm:text-sm rounded-2xl shadow-lg transition cursor-pointer flex items-center space-x-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reset Wooden Puzzle</span>
            </button>
          )}
        </div>

        {/* Unlocked Theorem Card */}
        {isUnlocked && (
          <div className="p-4 bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 rounded-2xl text-xs font-mono font-extrabold animate-fadeIn space-y-1">
            <div className="flex items-center justify-center space-x-2 text-amber-300 text-sm font-black">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>THEOREM UNLOCKED!</span>
            </div>
            <p>4 Right Triangles + Inner Square = c² Square Area (a² + b² = c²)</p>
          </div>
        )}

      </div>

    </div>
  );
};

export default PuzzleRearrangementProof;
