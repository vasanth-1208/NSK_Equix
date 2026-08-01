import React, { useState } from 'react';
import { CheckCircle, XCircle, Award, Sparkles, RefreshCw } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';
import confetti from 'canvas-confetti';

export const CircleChallenges = ({ onAwardXP, onCompleteCourse, onCompleteLevel }) => {
  const [activeTab, setActiveTab] = useState('missing');

  // Challenge 1: Missing Coordinate Solver
  // Equation: (x - 3)^2 + (y + 2)^2 = 25 (r = 5)
  // Given x = 6 => (6-3)^2 + (y+2)^2 = 25 => 9 + (y+2)^2 = 25 => (y+2)^2 = 16 => y+2 = 4 => y = 2
  const [userY, setUserY] = useState('');
  const [missingResult, setMissingResult] = useState(null);

  // Challenge 2: Level 9 Check Quiz
  const quizQuestions = [
    {
      question: "What is the center (h, k) and radius r of the circle given by (x - 4)² + (y + 3)² = 36?",
      options: ["Center (4, -3), Radius r = 6", "Center (-4, 3), Radius r = 36", "Center (4, 3), Radius r = 6", "Center (0, 0), Radius r = 6"],
      correct: 0,
      explanation: "Standard form is (x - h)² + (y - k)² = r². Here h = 4, k = -3, and r = √36 = 6."
    },
    {
      question: "If a circle has radius r = 7, what is its exact circumference?",
      options: ["14π", "49π", "7π", "28π"],
      correct: 0,
      explanation: "Circumference C = 2πr = 2 × π × 7 = 14π units."
    },
    {
      question: "What geometric property defines a circle?",
      options: [
        "The set of all points in a plane equidistant from a fixed center point",
        "A polygon with four equal right angles",
        "Any curved shape with zero corners",
        "A triangle with equal legs"
      ],
      correct: 0,
      explanation: "A circle is defined mathematically as the locus of all points at constant distance r from center (h, k)!"
    }
  ];

  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleCheckMissing = (e) => {
    e.preventDefault();
    if (parseFloat(userY) === 2) {
      setMissingResult('correct');
      audioSynth.playSuccess();
      onAwardXP(50);
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.7 } });
    } else {
      setMissingResult('incorrect');
      audioSynth.playError();
    }
  };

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
      onCompleteCourse?.();
      onCompleteLevel?.();
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 my-6">
      
      {/* Header Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h3 className="font-extrabold text-lg text-slate-900 flex items-center space-x-2">
            <span>Circles Mini Challenges</span>
            <span className="text-xs bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full font-bold">
              Level 9 Practice
            </span>
          </h3>
          <p className="text-xs text-slate-500">Solve missing coordinates & pass the Level 9 Check</p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-100 p-1.5 rounded-2xl">
          <button
            onClick={() => { setActiveTab('missing'); audioSynth.playClick(); }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              activeTab === 'missing' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 hover:text-brand-600'
            }`}
          >
            🧩 Missing Coordinate Puzzle
          </button>
          <button
            onClick={() => { setActiveTab('quiz'); audioSynth.playClick(); }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              activeTab === 'quiz' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 hover:text-brand-600'
            }`}
          >
            Level 9 Quiz Check
          </button>
        </div>
      </div>

      {/* Challenge 1: Missing Coordinate Puzzle */}
      {activeTab === 'missing' && (
        <div className="pt-4 max-w-md mx-auto space-y-4 text-center">
          <div className="p-6 bg-slate-900 text-white rounded-3xl space-y-4 shadow-lg">
            <span className="text-3xl">⭕</span>
            <h4 className="font-extrabold text-base">Find Missing Coordinate y</h4>
            <p className="text-xs text-slate-300">
              For circle equation <span className="font-mono text-sky-400 font-bold">(x - 3)² + (y + 2)² = 25</span>:<br/>
              If point lies on the circle with <span className="font-mono text-pink-400 font-bold">x = 6</span> (and y &gt; 0), what is <span className="font-mono text-amber-400 font-bold">y</span>?
            </p>

            <form onSubmit={handleCheckMissing} className="space-y-3">
              <input
                type="number"
                value={userY}
                onChange={(e) => setUserY(e.target.value)}
                placeholder="Enter coordinate y..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-center text-sm font-bold text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <button
                type="submit"
                className="w-full py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs rounded-xl shadow-md transition"
              >
                Verify Coordinate
              </button>
            </form>

            {missingResult && (
              <div className={`p-3.5 rounded-xl text-xs font-bold ${
                missingResult === 'correct' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400' : 'bg-rose-500/20 text-rose-300 border border-rose-400'
              }`}>
                {missingResult === 'correct' ? '🎉 Perfect! (6-3)² + (2+2)² = 9 + 16 = 25!' : '❌ Incorrect. Hint: (6-3)² = 9. So (y+2)² = 25 - 9 = 16.'}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Challenge 2: Level 9 Quiz Check */}
      {activeTab === 'quiz' && (
        <div className="pt-4 max-w-xl mx-auto">
          {!quizCompleted ? (
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>Level 9 Check • Question {quizIndex + 1} of {quizQuestions.length}</span>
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
                    {quizIndex < quizQuestions.length - 1 ? 'Next Question →' : 'Complete Level Check 🏆'}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="p-8 bg-gradient-to-br from-brand-600 to-indigo-700 text-white rounded-3xl text-center space-y-4 shadow-xl">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto text-3xl">
                🏆
              </div>
              <h4 className="font-extrabold text-2xl">Circles Mastered!</h4>
              <p className="text-xs text-brand-100">
                You scored <span className="font-bold text-white text-sm">{quizScore} / {quizQuestions.length}</span>! You earned <span className="font-bold text-amber-300">+100 XP</span> and completed the EquiX Flagship Module!
              </p>
              <button
                onClick={() => {
                  setQuizIndex(0);
                  setQuizScore(0);
                  setQuizCompleted(false);
                  setQuizSubmitted(false);
                }}
                className="px-6 py-2.5 bg-white text-brand-700 font-bold text-xs rounded-xl shadow-md hover:bg-brand-50 transition"
              >
                Retake Quiz Check
              </button>
            </div>
          )}
        </div>
      )}

    </div>
  );
};

export default CircleChallenges;
