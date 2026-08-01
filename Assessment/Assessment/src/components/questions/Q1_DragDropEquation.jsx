import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { GripVertical, RefreshCw, Check } from 'lucide-react';

export function Q1_DragDropEquation({ onStateChange, state, soundEnabled = false }) {
  // Available Draggable Cards
  const initialCards = [
    { id: 'c1', val: '10', label: '10' },
    { id: 'c2', val: '5', label: '5' },
    { id: 'c3', val: '20', label: '20' },
    { id: 'c4', val: '2', label: '2' }
  ];

  const [draggedCard, setDraggedCard] = useState(null);
  const [slot1, setSlot1] = useState(state?.slot1 || null); // Expected '10'
  const [slot2, setSlot2] = useState(state?.slot2 || null); // Expected '5'

  const updateParent = (s1, s2) => {
    const isCorrect = s1?.val === '10' && s2?.val === '5';
    onStateChange({ slot1: s1, slot2: s2 }, isCorrect);
  };

  const handleDragStart = (card) => {
    setDraggedCard(card);
    if (soundEnabled) soundEffects.playSnap();
  };

  const handleDrop = (slotNum) => {
    if (!draggedCard) return;
    if (soundEnabled) soundEffects.playSnap();

    if (slotNum === 1) {
      setSlot1(draggedCard);
      updateParent(draggedCard, slot2);
    } else if (slotNum === 2) {
      setSlot2(draggedCard);
      updateParent(slot1, draggedCard);
    }
    setDraggedCard(null);
  };

  const handleReset = () => {
    setSlot1(null);
    setSlot2(null);
    onStateChange({ slot1: null, slot2: null }, false);
  };

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      {/* Target Derivation Area */}
      <div className="w-full max-w-xl bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col gap-5">
        <div className="text-center font-mono text-lg font-bold text-slate-800 bg-blue-50/80 py-2.5 rounded-xl border border-blue-100">
          Original Equation: <span className="text-blue-600">2x + 5 = 15</span>
        </div>

        {/* Step 1 Slot */}
        <div className="flex items-center justify-center gap-3 text-base md:text-lg font-mono font-semibold text-slate-700">
          <span className="text-sm font-sans font-bold text-slate-400">Step 1:</span>
          <span>2x =</span>
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(1)}
            className={`w-24 h-12 rounded-xl border-2 border-dashed flex items-center justify-center transition-all ${
              slot1
                ? 'border-blue-500 bg-blue-50 shadow-sm'
                : 'border-slate-300 bg-slate-50 hover:border-blue-400'
            }`}
          >
            {slot1 ? (
              <span className="font-mono text-xl font-extrabold text-blue-700">{slot1.val}</span>
            ) : (
              <span className="text-xs text-slate-400 font-sans">Drop here</span>
            )}
          </div>
        </div>

        {/* Step 2 Slot */}
        <div className="flex items-center justify-center gap-3 text-base md:text-lg font-mono font-semibold text-slate-700">
          <span className="text-sm font-sans font-bold text-slate-400">Step 2:</span>
          <span>x =</span>
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(2)}
            className={`w-24 h-12 rounded-xl border-2 border-dashed flex items-center justify-center transition-all ${
              slot2
                ? 'border-blue-500 bg-blue-50 shadow-sm'
                : 'border-slate-300 bg-slate-50 hover:border-blue-400'
            }`}
          >
            {slot2 ? (
              <span className="font-mono text-xl font-extrabold text-blue-700">{slot2.val}</span>
            ) : (
              <span className="text-xs text-slate-400 font-sans">Drop here</span>
            )}
          </div>
        </div>
      </div>

      {/* Available Draggable Cards Bank */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">Available Values:</span>
        {initialCards.map((card) => {
          const isUsed = slot1?.id === card.id || slot2?.id === card.id;
          return (
            <div
              key={card.id}
              draggable={!isUsed}
              onDragStart={() => handleDragStart(card)}
              onClick={() => {
                // Click alternative for accessibility/mobile
                if (!isUsed) {
                  if (!slot1) {
                    setSlot1(card);
                    updateParent(card, slot2);
                  } else if (!slot2) {
                    setSlot2(card);
                    updateParent(slot1, card);
                  }
                  if (soundEnabled) soundEffects.playSnap();
                }
              }}
              className={`px-5 py-3 rounded-xl font-mono text-lg font-extrabold shadow-sm border flex items-center gap-2 cursor-grab active:cursor-grabbing transition-all select-none ${
                isUsed
                  ? 'opacity-30 bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                  : 'bg-white hover:bg-blue-50 border-slate-200 hover:border-blue-300 text-blue-600 hover:scale-105 shadow-md shadow-blue-500/5'
              }`}
            >
              <GripVertical className="w-4 h-4 text-slate-300" />
              <span>{card.val}</span>
            </div>
          );
        })}

        {(slot1 || slot2) && (
          <button
            onClick={handleReset}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 transition-colors ml-2"
            title="Reset slots"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

