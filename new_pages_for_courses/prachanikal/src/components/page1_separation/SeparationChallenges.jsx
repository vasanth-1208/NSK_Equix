import React, { useState } from 'react';
import { HelpCircle, CheckCircle, XCircle, Award, Sparkles, RefreshCw } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';
import confetti from 'canvas-confetti';

export const SeparationChallenges = ({ onAwardXP }) => {
  const [activeActivity, setActiveActivity] = useState(1);

  // Activity 2 State: Guess which is closer to Origin (0,0)
  const pointA = { x: 3, y: 4 }; // dist = 5
  const pointB = { x: -2, y: 6 }; // dist = 6.32
  const [userGuess, setUserGuess] = useState(null);
  const [guessVerified, setGuessVerified] = useState(false);

  // Activity 5 State: Level 1 Check Quiz
  const quizQuestions = [
    {
      question: "What is the Euclidean distance between point (0,0) and point (3,4)?",
      options: ["7 units", "5 units", "25 units", "1 unit"],
      correct: 1, // "5 units"
      explanation: "Using d = √(3² + 4²) = √(9 + 16) = √25 = 5 units."
    },
    {
      question: "If point A is at (1,2) and point B is at (4,6), what is horizontal change Δx?",
      options: ["3 units", "4 units", "5 units", "2 units"],
      correct: 0, // "3 units"
      explanation: "Δx = x₂ - x₁ = 4 - 1 = 3 units."
    },
    {
      question: "Why do we square the Δx and Δy values in the distance formula?",
      options: [
        "To make all distances positive and match Pythagoras (a² + b² = c²)",
        "To double the coordinates",
        "Because distance must always be zero",
        "It's just an aesthetic choice"
      ],
      correct: 0,
      explanation: "Squaring eliminates negative signs and corresponds to the legs of a right triangle!"
    }
  ];

  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleGuessSubmit = (choice) => {
    setUserGuess(choice);
    setGuessVerified(true);
    if (choice === 'A') {
      audioSynth.playSuccess();
      onAwardXP(40);
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    } else {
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
      onAwardXP(30);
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
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 my-6">
      
      {/* Activity Navigation Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h3 className="font-extrabold text-lg text-slate-900 flex items-center space-x-2">
            <span>Interactive Mini-Challenges</span>
            <span className="text-xs bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full font-bold">
              Level 1 Practice
            </span>
          </h3>
          <p className="text-xs text-slate-500">Test your spatial intuition with quick hands-on challenges</p>
        </div>

        <div className="flex items-center space-x-1.5 bg-slate-100 p-1.5 rounded-2xl">
          {[
            { id: 1, label: 'Activity 1: Drag & Calculate' },
            { id: 2, label: 'Activity 2: Closer Point' },
            { id: 3, label: 'Activity 3: Pathfinding' },
            { id: 5, label: 'Level 1 Quiz Check' },
          ].map(act => (
            <button
              key={act.id}
              onClick={() => { setActiveActivity(act.id); audioSynth.playClick(); }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                activeActivity === act.id ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 hover:text-brand-600'
              }`}
            >
              {act.label}
            </button>
          ))}
        </div>
      </div>

      {/* Activity 1 Description */}
      {activeActivity === 1 && (
        <div className="pt-4 space-y-3">
          <div className="p-4 bg-brand-50 rounded-2xl border border-brand-200">
            <h4 className="font-bold text-sm text-brand-900">Activity 1: Live Interactive Drag & Calculate</h4>
            <p className="text-xs text-brand-700 mt-1">
              Scroll up to the 2D graph above and move Point A or Point B. Watch how the right triangle components Δx and Δy automatically resize while recalculated in real-time!
            </p>
          </div>
        </div>
      )}

      {/* Activity 2: Guess Closer Point */}
      {activeActivity === 2 && (
        <div className="pt-4 space-y-4 max-w-xl mx-auto text-center">
          <div className="p-4 bg-slate-900 text-white rounded-3xl shadow-lg">
            <span className="text-3xl">🎯</span>
            <h4 className="font-extrabold text-base mt-2">Which point is closer to the Origin (0,0)?</h4>
            <p className="text-xs text-slate-300 my-2">
              Point A is located at <span className="font-mono text-brand-400 font-bold">(3, 4)</span><br/>
              Point B is located at <span className="font-mono text-pink-400 font-bold">(-2, 6)</span>
            </p>

            <div className="flex items-center justify-center space-x-4 my-4">
              <button
                onClick={() => handleGuessSubmit('A')}
                disabled={guessVerified}
                className={`px-6 py-3 rounded-2xl font-bold text-sm transition transform hover:scale-105 ${
                  userGuess === 'A' ? 'bg-brand-600 text-white ring-4 ring-brand-300' : 'bg-slate-800 text-white hover:bg-slate-700'
                }`}
              >
                Point A (3, 4)
              </button>

              <button
                onClick={() => handleGuessSubmit('B')}
                disabled={guessVerified}
                className={`px-6 py-3 rounded-2xl font-bold text-sm transition transform hover:scale-105 ${
                  userGuess === 'B' ? 'bg-pink-600 text-white ring-4 ring-pink-300' : 'bg-slate-800 text-white hover:bg-slate-700'
                }`}
              >
                Point B (-2, 6)
              </button>
            </div>

            {guessVerified && (
              <div className={`p-4 rounded-2xl border text-xs font-bold space-y-1 ${
                userGuess === 'A' ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border-rose-400 text-rose-300'
              }`}>
                <div>{userGuess === 'A' ? '🎉 Correct! Point A is 5 units from (0,0).' : '❌ Not quite! Point B is ~6.32 units away.'}</div>
                <div className="font-mono text-[11px] text-slate-300">
                  Distance A: √(3² + 4²) = √25 = 5.0 units<br/>
                  Distance B: √((-2)² + 6²) = √(4 + 36) = √40 ≈ 6.32 units
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Activity 3: Pathfinding */}
      {activeActivity === 3 && (
        <div className="pt-4 space-y-3">
          <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-200">
            <h4 className="font-bold text-sm text-indigo-900">Activity 3: Shortest Path Robot Navigator</h4>
            <p className="text-xs text-indigo-700 mt-1">
              Euclidean straight-line distance is always the shortest path between two points in flat space. Any detour increases total distance!
            </p>
          </div>
        </div>
      )}

      {/* Activity 5: Level Check Quiz */}
      {activeActivity === 5 && (
        <div className="pt-4 max-w-xl mx-auto">
          {!quizCompleted ? (
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              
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
              <h4 className="font-extrabold text-2xl">Level 1 Mastered!</h4>
              <p className="text-xs text-brand-100">
                You scored <span className="font-bold text-white text-sm">{quizScore} / {quizQuestions.length}</span> on the Separation Level Check! You earned <span className="font-bold text-amber-300">+100 XP</span>.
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

export default SeparationChallenges;
