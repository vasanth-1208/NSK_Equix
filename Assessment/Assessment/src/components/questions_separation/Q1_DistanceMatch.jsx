import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { GripVertical, RefreshCw, Check } from 'lucide-react';

export function Q1_DistanceMatch({ onStateChange, state, soundEnabled = false }) {
  const [placed, setPlaced] = useState(state?.placed || { p1: null, p2: null, p3: null });
  const [selectedCard, setSelectedCard] = useState(null);

  const cards = ["5 units", "8 units", "10 units", "3 units"];

  const handlePlaceCard = (pairId, cardVal) => {
    if (soundEnabled) soundEffects.playSnap();
    const newPlaced = { ...placed, [pairId]: cardVal };
    setPlaced(newPlaced);

    // Validate
    const isCorrect =
      newPlaced.p1 === "5 units" &&
      newPlaced.p2 === "8 units" &&
      (newPlaced.p3 === "5 units" || newPlaced.p3 === "5 units (pythagorean)");

    onStateChange({ placed: newPlaced }, isCorrect);
  };

  const handleReset = () => {
    setPlaced({ p1: null, p2: null, p3: null });
    setSelectedCard(null);
    onStateChange({ placed: { p1: null, p2: null, p3: null } }, false);
  };

  const pairsData = [
    { id: 'p1', title: 'Pair 1: A(1, 2) and B(6, 2)', expected: '5 units' },
    { id: 'p2', title: 'Pair 2: C(3, 1) and D(3, 9)', expected: '8 units' },
    { id: 'p3', title: 'Pair 3: E(0, 0) and F(3, 4)', expected: '5 units' }
  ];

  return (
    <div className="flex flex-col items-center gap-6 py-3">
      {/* Pairs Slot List */}
      <div className="w-full max-w-xl flex flex-col gap-4">
        {pairsData.map((pair) => {
          const val = placed[pair.id];
          return (
            <div
              key={pair.id}
              className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3"
            >
              <div className="font-mono text-sm md:text-base font-bold text-slate-800">
                {pair.title}
              </div>

              {/* Target Slot */}
              <div
                onClick={() => {
                  if (selectedCard) handlePlaceCard(pair.id, selectedCard);
                }}
                className={`w-36 h-12 rounded-xl border-2 border-dashed flex items-center justify-center font-mono font-extrabold text-sm transition-all cursor-pointer ${
                  val
                    ? 'bg-blue-50 border-blue-500 text-blue-800 shadow-sm'
                    : 'bg-slate-50 border-slate-300 text-slate-400 hover:border-blue-400'
                }`}
              >
                {val || (selectedCard ? 'Click to Place' : 'Drop Card')}
              </div>
            </div>
          );
        })}
      </div>

      {/* Available Cards */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">Draggable Distance Cards:</span>
        {cards.map((c, i) => {
          const isSelected = selectedCard === c;
          return (
            <button
              key={i}
              onClick={() => {
                if (soundEnabled) soundEffects.playSnap();
                setSelectedCard(isSelected ? null : c);
              }}
              className={`px-4 py-2.5 rounded-xl font-mono text-sm font-bold border shadow-sm transition-all flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-blue-600 text-white border-blue-700 scale-105 shadow-blue-500/20'
                  : 'bg-white hover:bg-blue-50 text-blue-700 border-slate-200 hover:border-blue-300'
              }`}
            >
              <GripVertical className="w-3.5 h-3.5 opacity-40" />
              <span>{c}</span>
            </button>
          );
        })}

        {Object.values(placed).some(v => v !== null) && (
          <button
            onClick={handleReset}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors ml-1"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

