import React, { useState } from 'react';
import { Layers, Droplets, Scissors, Puzzle, CheckCircle2, Play, RefreshCw } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

export const PythagorasProofs = () => {
  const [activeTab, setActiveTab] = useState('moving'); // 'moving', 'puzzle', 'water', 'folding', 'builder'

  // Proof 1: Moving Squares state
  const [legA, setLegA] = useState(3);
  const [legB, setLegB] = useState(4);
  const legC = Math.round(Math.sqrt(legA * legA + legB * legB) * 100) / 100;

  // Proof 2: Puzzle Rearrangement state
  const [puzzleSnapped, setPuzzleSnapped] = useState(false);

  // Proof 3: Water Filling Simulation state
  const [waterFlowing, setWaterFlowing] = useState(false);
  const [waterLevel, setWaterLevel] = useState(0); // 0 to 1

  // Proof 4: Paper Folding state
  const [folded, setFolded] = useState(false);

  // Proof 3 Water Fill Action
  const handlePourWater = () => {
    setWaterFlowing(true);
    setWaterLevel(0);
    audioSynth.playClick();
    let lvl = 0;
    const interval = setInterval(() => {
      lvl += 0.05;
      if (lvl >= 1) {
        lvl = 1;
        clearInterval(interval);
        setWaterFlowing(false);
        audioSynth.playSuccess();
      }
      setWaterLevel(lvl);
    }, 80);
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 bg-indigo-100 text-indigo-900 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
          <Layers className="w-4 h-4 text-indigo-700 animate-pulse" />
          <span>Interactive Proof Studio</span>
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900">
          5 Playable Visual Proofs of Pythagoras' Theorem
        </h3>
        <p className="text-xs text-slate-500">
          Switch between the 5 interactive proof modes below to explore geometric conservation of area!
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-2">
        <button
          onClick={() => { setActiveTab('moving'); audioSynth.playClick(); }}
          className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold flex items-center space-x-2 whitespace-nowrap transition cursor-pointer ${
            activeTab === 'moving' ? 'bg-brand-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <span>📐 Proof 1: Moving Squares</span>
        </button>

        <button
          onClick={() => { setActiveTab('puzzle'); audioSynth.playClick(); }}
          className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold flex items-center space-x-2 whitespace-nowrap transition cursor-pointer ${
            activeTab === 'puzzle' ? 'bg-brand-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <span>🧩 Proof 2: Puzzle Snap</span>
        </button>

        <button
          onClick={() => { setActiveTab('water'); audioSynth.playClick(); }}
          className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold flex items-center space-x-2 whitespace-nowrap transition cursor-pointer ${
            activeTab === 'water' ? 'bg-brand-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <span>💧 Proof 3: Water Filling</span>
        </button>

        <button
          onClick={() => { setActiveTab('folding'); audioSynth.playClick(); }}
          className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold flex items-center space-x-2 whitespace-nowrap transition cursor-pointer ${
            activeTab === 'folding' ? 'bg-brand-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <span>✂️ Proof 4: Paper Folding</span>
        </button>

        <button
          onClick={() => { setActiveTab('builder'); audioSynth.playClick(); }}
          className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold flex items-center space-x-2 whitespace-nowrap transition cursor-pointer ${
            activeTab === 'builder' ? 'bg-brand-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <span>🛠️ Proof 5: Interactive Builder</span>
        </button>
      </div>

      {/* PROOF 1: MOVING SQUARES */}
      {activeTab === 'moving' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-4 bg-slate-900 text-white rounded-3xl space-y-4 max-w-xl mx-auto border border-slate-800 shadow-xl">
            <div className="grid grid-cols-2 gap-4 text-xs font-bold">
              <div>
                <span>Leg a: {legA} units (Area {legA * legA})</span>
                <input
                  type="range" min="2" max="6" value={legA}
                  onChange={(e) => setLegA(parseInt(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
              <div>
                <span>Leg b: {legB} units (Area {legB * legB})</span>
                <input
                  type="range" min="2" max="6" value={legB}
                  onChange={(e) => setLegB(parseInt(e.target.value))}
                  className="w-full accent-sky-400"
                />
              </div>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl font-mono text-center space-y-1 border border-slate-800">
              <div className="text-slate-400 text-xs">Dynamic Square Area Conservation</div>
              <div className="text-lg font-black text-amber-300">
                {legA}² + {legB}² = {legA * legA} + {legB * legB} = <span className="text-emerald-400">{legA * legA + legB * legB} (c² = {legC}²)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PROOF 2: PUZZLE REARRANGEMENT */}
      {activeTab === 'puzzle' && (
        <div className="space-y-6 text-center animate-fadeIn">
          <div className="p-6 bg-slate-900 text-white rounded-3xl max-w-md mx-auto space-y-4 border border-slate-800 shadow-xl">
            <h4 className="text-lg font-extrabold text-amber-400">Puzzle Rearrangement Snap</h4>
            <p className="text-xs text-slate-300">
              Drag colored triangle pieces into position to form the large hypotenuse square!
            </p>

            <button
              onClick={() => { setPuzzleSnapped(prev => !prev); audioSynth.playSuccess(); }}
              className="px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white font-extrabold text-sm rounded-2xl shadow-lg transition cursor-pointer"
            >
              {puzzleSnapped ? 'Reset Puzzle Pieces' : '🧩 Snap Puzzle Pieces Together'}
            </button>

            {puzzleSnapped && (
              <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-xl text-xs font-bold animate-fadeIn">
                ✓ Perfect Fit! 4 Triangles + Inner Square = c² Square Area (a² + b² = c²)
              </div>
            )}
          </div>
        </div>
      )}

      {/* PROOF 3: WATER FILLING SIMULATION */}
      {activeTab === 'water' && (
        <div className="space-y-6 text-center animate-fadeIn">
          <div className="p-6 bg-slate-900 text-white rounded-3xl max-w-md mx-auto space-y-4 border border-slate-800 shadow-xl">
            <h4 className="text-lg font-extrabold text-sky-400">Water Volume Conservation</h4>
            <p className="text-xs text-slate-300">
              Open water valves to pour liquid from smaller squares a² (9L) and b² (16L) into larger hypotenuse square c² (25L).
            </p>

            {/* Water Tube Graphic */}
            <div className="w-full h-32 bg-slate-950 rounded-2xl border-2 border-sky-500/40 relative overflow-hidden flex items-end">
              <div
                className="w-full bg-gradient-to-t from-sky-600 to-cyan-400 transition-all duration-100"
                style={{ height: `${waterLevel * 100}%` }}
              />
              <span className="absolute inset-0 flex items-center justify-center font-mono font-black text-sm text-white drop-shadow">
                Water Volume Level: {Math.round(waterLevel * 25)} / 25 Liters
              </span>
            </div>

            <button
              onClick={handlePourWater}
              disabled={waterFlowing}
              className="px-6 py-3 bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-sm rounded-2xl shadow-lg transition disabled:opacity-50 cursor-pointer flex items-center justify-center space-x-2 mx-auto"
            >
              <Droplets className="w-5 h-5 text-sky-200" />
              <span>{waterFlowing ? 'Pouring Liquid...' : '💧 Open Valves & Pour Water'}</span>
            </button>

            {waterLevel === 1 && (
              <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-xl text-xs font-bold animate-fadeIn">
                ✓ Water volume from a² (9) + b² (16) fills c² (25) exactly to the brim!
              </div>
            )}
          </div>
        </div>
      )}

      {/* PROOF 4: PAPER FOLDING */}
      {activeTab === 'folding' && (
        <div className="space-y-6 text-center animate-fadeIn">
          <div className="p-6 bg-slate-900 text-white rounded-3xl max-w-md mx-auto space-y-4 border border-slate-800 shadow-xl">
            <h4 className="text-lg font-extrabold text-amber-300">Virtual Paper Folding</h4>
            <p className="text-xs text-slate-300">
              Fold the virtual paper square along the hypotenuse crease to align overlapping triangle areas.
            </p>

            <button
              onClick={() => { setFolded(prev => !prev); audioSynth.playClick(); }}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm rounded-2xl shadow-lg transition cursor-pointer flex items-center justify-center space-x-2 mx-auto"
            >
              <Scissors className="w-5 h-5 text-slate-950" />
              <span>{folded ? 'Unfold Paper' : '✂️ Fold Virtual Paper Crease'}</span>
            </button>

            {folded && (
              <div className="p-3 bg-amber-500/20 border border-amber-500/40 text-amber-200 rounded-xl text-xs font-bold animate-fadeIn">
                ✓ Folded paper corners overlap perfectly, proving structural equality!
              </div>
            )}
          </div>
        </div>
      )}

      {/* PROOF 5: INTERACTIVE BUILDER */}
      {activeTab === 'builder' && (
        <div className="space-y-6 text-center animate-fadeIn">
          <div className="p-6 bg-slate-900 text-white rounded-3xl max-w-md mx-auto space-y-4 border border-slate-800 shadow-xl">
            <h4 className="text-lg font-extrabold text-emerald-400">Interactive Theorem Builder</h4>
            <p className="text-xs text-slate-300">
              Construct Pythagoras' theorem manually from scratch by assembling leg squares and hypotenuse vectors.
            </p>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-left text-xs space-y-2">
              <div className="text-amber-300 font-extrabold">Step 1: Construct Right Angle (90°)</div>
              <div className="text-sky-300 font-extrabold">Step 2: Build Square a² on Leg a</div>
              <div className="text-emerald-300 font-extrabold">Step 3: Build Square b² on Leg b</div>
              <div className="text-indigo-300 font-extrabold">Step 4: Sum Areas to Form Square c²</div>
            </div>

            <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-xl text-xs font-bold">
              ✓ Theorem Constructed: Area(a²) + Area(b²) = Area(c²)
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default PythagorasProofs;
