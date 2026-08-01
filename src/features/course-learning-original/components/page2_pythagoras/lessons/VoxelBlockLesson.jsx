import React, { useState } from 'react';
import { Box, Sparkles, CheckCircle2 } from 'lucide-react';
import MicroNoteCard from '../../layout/MicroNoteCard';
import { audioSynth } from '../../../utils/audioSynth';
import confetti from 'canvas-confetti';
import { LessonProceedButton } from '../../common/LessonProceedButton';

export const VoxelBlockLesson = ({ onComplete }) => {
  const [placedA, setPlacedA] = useState(false);
  const [placedB, setPlacedB] = useState(false);

  const blockCountA = 3 * 3; // 9 blocks
  const blockCountB = 4 * 4; // 16 blocks
  const totalBlocks = blockCountA + blockCountB; // 25 blocks = 5x5
  const sideC = Math.sqrt(totalBlocks); // 5
  const canProceed = placedA && placedB;

  const handlePlaceA = () => { setPlacedA(true); audioSynth.playClick(); };
  const handlePlaceB = () => {
    setPlacedB(true);
    audioSynth.playSuccess();
    confetti({ particleCount: 60, spread: 60 });
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-6">
      
      <div>
        <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-bold mb-2">
          <span>Lesson 4 of 14 • Minecraft Block Builder</span>
        </div>
        <h3 className="font-extrabold text-xl text-slate-900">Voxel Block Area Construction</h3>
        <p className="text-xs text-slate-500">
          Place a 3×3 square of blocks and a 4×4 square of blocks. Watch how combining their voxel blocks forms a perfect 5×5 square on the hypotenuse!
        </p>
      </div>

      {/* Voxel Grid Visualizer */}
      <div className="p-6 bg-slate-900 rounded-3xl text-white space-y-4 text-center shadow-lg">
        <div className="flex justify-center space-x-6">
          <button
            onClick={handlePlaceA}
            disabled={placedA}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition ${
              placedA ? 'bg-pink-600 text-white' : 'bg-slate-800 hover:bg-slate-700 text-pink-300 border border-pink-500/40'
            }`}
          >
            {placedA ? '3×3 Square Placed (9 Blocks)' : 'Place 3×3 Voxel Square (a²)'}
          </button>

          <button
            onClick={handlePlaceB}
            disabled={!placedA || placedB}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition ${
              placedB ? 'bg-emerald-600 text-white' : 'bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/40'
            }`}
          >
            {placedB ? '4×4 Square Placed (16 Blocks)' : 'Place 4×4 Voxel Square (b²)'}
          </button>
        </div>

        {placedA && placedB && (
          <div className="p-4 bg-brand-600 rounded-2xl font-mono text-sm font-extrabold text-white shadow-glow space-y-1 animate-in fade-in">
            <div>Combined Block Total = 9 + 16 = 25 Voxel Blocks!</div>
            <div className="text-amber-300 text-base">Hypotenuse Square Side c = √25 = 5 Blocks! (3² + 4² = 5²)</div>
          </div>
        )}
      </div>

      <MicroNoteCard
        type="funfact"
        text="Pythagoras' Theorem is fundamentally about conservation of square areas: a² + b² = c²!"
      />

      <LessonProceedButton
        canProceed={canProceed}
        onProceed={() => {
          audioSynth.playSuccess();
          onComplete();
        }}
        label="Complete Lesson 4 & Proceed →"
        disabledLabel="Place both squares to continue"
      />

    </div>
  );
};

export default VoxelBlockLesson;
