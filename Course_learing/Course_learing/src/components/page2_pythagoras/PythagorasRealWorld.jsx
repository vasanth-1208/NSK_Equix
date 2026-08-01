import React, { useState } from 'react';
import { Tv, Home, Shield, Ruler, Sparkles } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

export const PythagorasRealWorld = () => {
  const [activeTab, setActiveTab] = useState('ladder');

  // Simulator 1: Ladder Leaning against Wall
  const [wallHeight, setWallHeight] = useState(12); // feet
  const [groundDist, setGroundDist] = useState(5); // feet
  const ladderLength = Math.sqrt(wallHeight * wallHeight + groundDist * groundDist);

  // Simulator 2: TV Screen Size Diagonal
  const [tvWidth, setTvWidth] = useState(48); // inches
  const [tvHeight, setTvHeight] = useState(27); // inches (16:9 ratio)
  const tvDiagonal = Math.sqrt(tvWidth * tvWidth + tvHeight * tvHeight);

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 my-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h3 className="font-extrabold text-lg text-slate-900 flex items-center space-x-2">
            <span>Real-World Pythagorean Applications</span>
            <span className="text-xs bg-brand-100 text-brand-700 px-2.5 py-0.5 rounded-full font-bold">
              Engineering & Architecture
            </span>
          </h3>
          <p className="text-xs text-slate-500">Calculate ladder lengths, TV screen sizes, and roof rafter slopes</p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-100 p-1.5 rounded-2xl">
          <button
            onClick={() => { setActiveTab('ladder'); audioSynth.playClick(); }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              activeTab === 'ladder' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-600 hover:text-brand-600'
            }`}
          >
            🪜 Ladder Safety
          </button>

          <button
            onClick={() => { setActiveTab('tv'); audioSynth.playClick(); }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              activeTab === 'tv' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-600 hover:text-brand-600'
            }`}
          >
            📺 TV Diagonal Size
          </button>
        </div>
      </div>

      {/* Tab 1: Ladder Leaning against Wall Simulator */}
      {activeTab === 'ladder' && (
        <div className="pt-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            
            {/* Visual Graphic Canvas */}
            <div className="relative aspect-square w-full max-w-xs mx-auto bg-slate-900 rounded-3xl p-4 overflow-hidden border border-slate-800 shadow-inner flex items-center justify-center">
              
              {/* Wall on right */}
              <div className="absolute right-8 bottom-8 top-8 w-6 bg-amber-800/80 rounded-t-lg border-l-2 border-amber-600" />
              {/* Ground at bottom */}
              <div className="absolute left-4 right-4 bottom-8 h-4 bg-emerald-800/80 rounded-lg" />

              {/* Ladder Hypotenuse Line */}
              <div 
                className="absolute bg-amber-400 h-2 rounded-full shadow-glow origin-bottom-left transition-all duration-300"
                style={{
                  left: '20%',
                  bottom: '36px',
                  width: `${ladderLength * 12}px`,
                  transform: `rotate(-${Math.atan2(wallHeight, groundDist) * (180 / Math.PI)}deg)`
                }}
              />

              <div className="absolute top-4 left-4 bg-slate-900/90 text-white px-3 py-1.5 rounded-xl border border-slate-700 text-xs font-mono">
                Ladder = <span className="text-amber-400 font-bold">{ladderLength.toFixed(2)} ft</span>
              </div>
            </div>

            {/* Sliders & Calculation */}
            <div className="space-y-4">
              <div className="p-4 bg-brand-50 rounded-2xl border border-brand-200 space-y-3">
                <div>
                  <label className="text-xs font-bold text-slate-700">Wall Height (a): {wallHeight} ft</label>
                  <input
                    type="range"
                    min="6"
                    max="20"
                    value={wallHeight}
                    onChange={(e) => { setWallHeight(parseInt(e.target.value)); audioSynth.playClick(); }}
                    className="w-full accent-brand-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700">Distance from Wall (b): {groundDist} ft</label>
                  <input
                    type="range"
                    min="3"
                    max="12"
                    value={groundDist}
                    onChange={(e) => { setGroundDist(parseInt(e.target.value)); audioSynth.playClick(); }}
                    className="w-full accent-brand-600"
                  />
                </div>
              </div>

              <div className="p-4 bg-slate-900 text-white rounded-2xl font-mono text-xs space-y-1 shadow-md">
                <div className="text-slate-400">OSHA Safety Formula: c = √(a² + b²)</div>
                <div className="text-sm font-bold text-emerald-400">
                  Required Ladder Length = √({wallHeight}² + {groundDist}²) = {ladderLength.toFixed(2)} feet
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Tab 2: TV Screen Size Diagonal */}
      {activeTab === 'tv' && (
        <div className="pt-4 space-y-4 text-center">
          <div className="p-6 bg-slate-900 text-white rounded-3xl max-w-xl mx-auto space-y-4 shadow-lg">
            <Tv className="w-10 h-10 text-sky-400 mx-auto" />
            <h4 className="font-extrabold text-lg">TV Screen Diagonal Standard</h4>
            <p className="text-xs text-slate-300">
              When TVs are advertised as "55-inch" or "65-inch", that measurement is the <span className="font-bold text-amber-400">hypotenuse diagonal</span> of the screen rectangle!
            </p>

            <div className="grid grid-cols-2 gap-3 text-left font-mono text-xs">
              <div className="p-3 bg-slate-800 rounded-xl">
                <label className="text-slate-400 block">Width: {tvWidth}"</label>
                <input type="range" min="30" max="75" value={tvWidth} onChange={(e) => setTvWidth(parseInt(e.target.value))} className="w-full accent-sky-400" />
              </div>
              <div className="p-3 bg-slate-800 rounded-xl">
                <label className="text-slate-400 block">Height: {tvHeight}"</label>
                <input type="range" min="20" max="45" value={tvHeight} onChange={(e) => setTvHeight(parseInt(e.target.value))} className="w-full accent-sky-400" />
              </div>
            </div>

            <div className="p-4 bg-brand-600 rounded-2xl font-mono text-base font-extrabold text-white shadow-glow">
              Advertised TV Diagonal = <span className="text-amber-300">{tvDiagonal.toFixed(1)}" TV</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default PythagorasRealWorld;
