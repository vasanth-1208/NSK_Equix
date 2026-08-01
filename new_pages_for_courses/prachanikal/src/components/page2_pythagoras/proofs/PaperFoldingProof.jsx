import React, { useState } from 'react';
import { Scissors, Sparkles, CheckCircle2, HelpCircle, RefreshCw } from 'lucide-react';
import { audioSynth } from '../../../utils/audioSynth';

export const PaperFoldingProof = () => {
  const [foldProgress, setFoldProgress] = useState(0); // 0% to 100%
  const [showHint, setShowHint] = useState(false);
  const [foldDirection, setFoldDirection] = useState('diagonal'); // 'diagonal', 'horizontal'

  const handleFoldChange = (val) => {
    setFoldProgress(val);
    audioSynth.playClick();
  };

  const handleToggleHint = () => {
    setShowHint(prev => !prev);
    audioSynth.playClick();
  };

  const handleReset = () => {
    setFoldProgress(0);
    setShowHint(false);
    audioSynth.playClick();
  };

  const isFoldComplete = foldProgress >= 90;

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-900 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
            <Scissors className="w-4 h-4 text-amber-700 animate-pulse" />
            <span>Flagship Proof 2 • 3D Virtual Paper Fold Physics</span>
          </div>
          <h3 className="text-2xl font-extrabold text-slate-900">
            Virtual Paper Folding & Crease Alignment
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Fold the virtual paper sheet manually along the diagonal crease. Watch realistic shadows and page bending reveal identical triangle congruence!
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleToggleHint}
            className={`px-3.5 py-2 rounded-2xl text-xs font-extrabold flex items-center space-x-1.5 transition cursor-pointer ${
              showHint ? 'bg-amber-500 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
          </button>

          <button
            onClick={handleReset}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl transition cursor-pointer"
            title="Reset Paper Sheet"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Fold Angle Control Slider */}
      <div className="p-5 bg-slate-900 text-white rounded-3xl space-y-2 border border-slate-800 shadow-xl max-w-lg mx-auto">
        <div className="flex justify-between text-xs font-bold text-amber-300">
          <span>Manual Fold Crease Progress: {foldProgress}%</span>
          <span>{isFoldComplete ? '✓ Fully Folded & Aligned' : 'Dragging Fold Angle'}</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={foldProgress}
          onChange={(e) => handleFoldChange(parseInt(e.target.value))}
          className="w-full accent-amber-400 cursor-pointer"
        />
      </div>

      {/* Realistic Notebook Paper Scene with 3D Bending Shadows */}
      <div className="relative aspect-[16/10] w-full max-w-xl mx-auto bg-amber-50/70 border-4 border-amber-200/80 rounded-3xl p-8 shadow-2xl overflow-hidden flex flex-col items-center justify-center">
        
        {/* Notebook Lines & Background Texture */}
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#e5e7eb_1px,transparent_1px)] bg-[size:100%_24px] opacity-40" />

        {/* Paper Sheet Container with Perspective */}
        <div
          className="relative w-72 h-72 bg-white border-2 border-slate-300 rounded-xl shadow-2xl transition-all duration-300 transform flex items-center justify-center overflow-hidden"
          style={{
            transform: `perspective(800px) rotateX(${foldProgress * 0.4}deg) rotateY(${-foldProgress * 0.25}deg)`
          }}
        >
          {/* Diagonal Crease Line */}
          <div
            className={`absolute inset-0 transition-all duration-300 ${
              isFoldComplete
                ? 'bg-[linear-gradient(45deg,transparent_49.5%,#f59e0b_49.5%,#f59e0b_50.5%,transparent_50.5%)] shadow-glow ring-4 ring-amber-400/50'
                : 'bg-[linear-gradient(45deg,transparent_49.5%,#94a3b8_49.5%,#94a3b8_50.5%,transparent_50.5%)] opacity-80'
            }`}
          />

          {/* Animated Fold Flap */}
          <div
            className="absolute top-0 right-0 w-full h-full bg-amber-100/60 border-l-2 border-amber-400/60 origin-top-left transition-all duration-300 pointer-events-none"
            style={{
              transform: `scale(${1 - foldProgress / 200}) rotate(${-foldProgress * 0.45}deg)`,
              opacity: foldProgress > 0 ? 0.9 : 0
            }}
          />

          {/* Crease Label */}
          <span className="bg-slate-900/95 text-amber-300 px-4 py-2 rounded-2xl text-xs font-mono font-bold border border-amber-400/40 z-10 shadow-xl">
            {isFoldComplete ? '✨ Perfect Hypotenuse Crease Alignment!' : `📄 Fold Angle: ${foldProgress}°`}
          </span>
        </div>

        {/* Hint Overlay Guide */}
        {showHint && (
          <div className="absolute top-4 bg-amber-500 text-slate-950 font-black px-4 py-2 rounded-2xl text-xs shadow-xl animate-bounce">
            💡 Hint: Slide fold angle to 100% to snap overlapping triangle corners!
          </div>
        )}

      </div>

      {/* Dynamic Theorem Reveal */}
      {isFoldComplete && (
        <div className="p-5 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 rounded-3xl text-center space-y-1 shadow-2xl animate-fadeIn">
          <div className="flex items-center justify-center space-x-2 font-black text-sm">
            <Sparkles className="w-5 h-5 text-slate-950" />
            <span>CREASE CONGRUENCE PROVED!</span>
          </div>
          <p className="text-xs sm:text-sm font-mono font-bold">
            Folding along hypotenuse c maps Leg a² and Leg b² perfectly onto area c² (a² + b² = c²)
          </p>
        </div>
      )}

    </div>
  );
};

export default PaperFoldingProof;
