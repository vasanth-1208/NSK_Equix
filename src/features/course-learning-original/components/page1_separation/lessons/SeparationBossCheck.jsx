import React, { useState } from 'react';
import { CheckCircle, XCircle, Award, Sparkles, Trophy } from 'lucide-react';
import { audioSynth } from '../../../utils/audioSynth';
import confetti from 'canvas-confetti';

export const SeparationBossCheck = ({ onAwardXP, onNextPage, onCompleteLevel }) => {
  const quizQuestions = [
    {
      question: "What is the Euclidean distance between point (0,0) and point (3,4)?",
      options: ["7 units", "5 units", "25 units", "1 unit"],
      correct: 1,
      explanation: "d = √(3² + 4²) = √(9 + 16) = √25 = 5 units."
    },
    {
      question: "Why is straight-line Euclidean distance always shorter than grid walking distance?",
      options: [
        "Because diagonal vectors cut directly across hypotenuse instead of adding Δx + Δy",
        "It isn't shorter, grid walking is faster",
        "Because grid lines double the distance",
        "Distance is random"
      ],
      correct: 0,
      explanation: "By the Triangle Inequality, the hypotenuse side c is strictly shorter than a + b!"
    },
    {
      question: "In 3D space, what is the distance from (0,0,0) to (3, 4, 12)?",
      options: ["13 units", "19 units", "169 units", "12 units"],
      correct: 0,
      explanation: "d = √(3² + 4² + 12²) = √(9 + 16 + 144) = √169 = 13 units!"
    }
  ];

  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleQuizAnswer = (optionIdx) => {
    if (quizSubmitted) return;
    setSelectedOption(optionIdx);
    setQuizSubmitted(true);

    const isCorrect = optionIdx === quizQuestions[quizIndex].correct;
    if (isCorrect) {
      audioSynth.playSuccess();
      setQuizScore(prev => prev + 1);
      onAwardXP(40);
    } else {
      audioSynth.playError();
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setQuizSubmitted(false);
    if (quizIndex < quizQuestions.length - 1) {
      setQuizIndex(prev => prev + 1);
    } else {
      setQuizCompleted(true);
      audioSynth.playLevelUp();
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
      onCompleteLevel?.();
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-6">
      
      <div>
        <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold mb-2">
          <span>Lesson 12 of 12 • Flagship Level Check</span>
        </div>
        <h3 className="font-extrabold text-xl text-slate-900">Level 1 Master Challenge</h3>
        <p className="text-xs text-slate-500">
          Demonstrate your understanding of separation, distance, and spatial navigation!
        </p>
      </div>

      {!quizCompleted ? (
        <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200 shadow-sm space-y-4 max-w-xl mx-auto">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Level 1 Check • Question {quizIndex + 1} of {quizQuestions.length}</span>
            <span className="text-brand-600">{quizScore} / {quizQuestions.length} Correct</span>
          </div>

          <h4 className="font-extrabold text-base text-slate-900">
            {quizQuestions[quizIndex].question}
          </h4>

          <div className="space-y-2">
            {quizQuestions[quizIndex].options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === quizQuestions[quizIndex].correct;

              let btnStyle = "bg-white border-slate-200 hover:border-brand-400 text-slate-800";
              if (quizSubmitted) {
                if (isCorrect) btnStyle = "bg-emerald-50 border-emerald-400 text-emerald-900 font-bold";
                else if (isSelected) btnStyle = "bg-rose-50 border-rose-400 text-rose-900 font-bold";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleQuizAnswer(idx)}
                  className={`w-full text-left p-3.5 rounded-2xl border text-xs transition flex items-center justify-between ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {quizSubmitted && isCorrect && <CheckCircle className="w-4 h-4 text-emerald-600" />}
                  {quizSubmitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-600" />}
                </button>
              );
            })}
          </div>

          {quizSubmitted && (
            <div className="pt-3 border-t border-slate-200">
              <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                💡 <span className="font-bold">Explanation:</span> {quizQuestions[quizIndex].explanation}
              </p>
              <button
                onClick={handleNextQuestion}
                className="w-full py-3 bg-brand-600 text-white font-bold text-xs rounded-2xl hover:bg-brand-700 transition"
              >
                {quizIndex < quizQuestions.length - 1 ? 'Next Question →' : 'Complete Level 1 Check 🏆'}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="p-8 bg-gradient-to-br from-brand-600 to-indigo-700 text-white rounded-3xl text-center space-y-4 shadow-xl max-w-xl mx-auto">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto text-3xl">
            🏆
          </div>
          <h4 className="font-extrabold text-2xl">Level 1 Separation Mastered!</h4>
          <p className="text-xs text-brand-100">
            You scored <span className="font-bold text-white text-sm">{quizScore} / {quizQuestions.length}</span>! You earned <span className="font-bold text-amber-300">+100 XP</span> and unlocked Level 6: Pythagoras' Theorem!
          </p>
          <button
            onClick={() => { audioSynth.playClick(); onNextPage('pythagoras'); }}
            className="px-8 py-3.5 bg-white text-brand-700 font-extrabold text-xs rounded-2xl shadow-md hover:bg-brand-50 transition"
          >
            Unlock Level 6: Pythagoras' Theorem →
          </button>
        </div>
      )}

    </div>
  );
};

export default SeparationBossCheck;
