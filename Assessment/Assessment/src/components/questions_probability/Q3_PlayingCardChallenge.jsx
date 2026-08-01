import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, CheckCircle2 } from 'lucide-react';

export const Q3_PlayingCardChallenge = ({ onStateChange }) => {
  const [selectedCards, setSelectedCards] = useState([]);
  const [selectedOption, setSelectedOption] = useState('');

  const sampleDeck = [
    { id: 1, name: 'A ♥', suit: 'Hearts', isHeart: true },
    { id: 2, name: 'K ♥', suit: 'Hearts', isHeart: true },
    { id: 3, name: '10 ♥', suit: 'Hearts', isHeart: true },
    { id: 4, name: 'Q ♠', suit: 'Spades', isHeart: false },
    { id: 5, name: 'J ♦', suit: 'Diamonds', isHeart: false },
    { id: 6, name: '8 ♣', suit: 'Clubs', isHeart: false },
  ];

  const handleCardClick = (id) => {
    if (selectedCards.includes(id)) {
      setSelectedCards(selectedCards.filter((cId) => cId !== id));
    } else {
      setSelectedCards([...selectedCards, id]);
    }
  };

  const handleSelectOption = (opt) => {
    setSelectedOption(opt);
    const isCorr = opt === '13/52 (1/4 = 25%)';
    if (onStateChange) {
      onStateChange(opt, isCorr);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-extrabold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-rose-400" />
            <span>Interactive Playing Card Deck Lab</span>
          </h4>
          <span className="text-xs font-mono font-bold text-rose-300 bg-rose-500/10 px-3 py-1 rounded-xl border border-rose-500/30">
            52 Card Deck • 4 Suits
          </span>
        </div>

        {/* Card Deck Hand */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-wrap gap-3 items-center justify-center">
          {sampleDeck.map((card) => {
            const isSelected = selectedCards.includes(card.id);
            return (
              <motion.button
                key={card.id}
                whileHover={{ y: -5 }}
                onClick={() => handleCardClick(card.id)}
                className={`w-16 h-24 rounded-xl border-2 font-bold text-lg flex items-center justify-center transition-all cursor-pointer shadow-lg ${
                  card.isHeart ? 'text-rose-500 bg-white' : 'text-slate-900 bg-slate-100'
                } ${isSelected ? 'ring-4 ring-rose-500 -translate-y-2' : ''}`}
              >
                {card.name}
              </motion.button>
            );
          })}
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-bold text-slate-300 block">
            What is the theoretical probability P(Heart) in a full 52-card deck?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['1/52', '4/52', '13/52 (1/4 = 25%)', '26/52 (1/2 = 50%)'].map((opt) => (
              <button
                key={opt}
                onClick={() => handleSelectOption(opt)}
                className={`p-3 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                  selectedOption === opt
                    ? 'bg-rose-500/30 text-white border-rose-500 shadow-glow-red'
                    : 'bg-slate-950 text-slate-200 border-slate-800 hover:border-slate-700'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
