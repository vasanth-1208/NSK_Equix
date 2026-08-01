import React, { useState } from 'react';
import { Trophy, Award, ArrowRight, RefreshCw } from 'lucide-react';
import MathRenderer from './MathRenderer';
import { audioSynth } from '../../utils/audioSynth';
import confetti from 'canvas-confetti';

export const ComprehensiveFinalQuiz = ({
  moduleTitle = "Module Final Comprehensive Quiz",
  questions = [],
  onAwardXP,
  onNextPage
}) => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  if (!questions || questions.length === 0) return null;

  const handleSelectOption = (qIdx, optIdx) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
    audioSynth.playClick();
  };

  const handleSubmitQuiz = () => {
    let correct = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) {
        correct++;
      }
    });

    setScore(correct);
    setSubmitted(true);

    if (correct === questions.length) {
      audioSynth.playSuccess();
      confetti({ particleCount: 120, spread: 100 });
      if (onAwardXP) onAwardXP(100);
    } else {
      audioSynth.playError();
      if (onAwardXP) onAwardXP(correct * 10);
    }
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
    audioSynth.playClick();
  };

  const isAllAnswered = Object.keys(answers).length === questions.length;

  return (
    <div className="w-full my-16 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-12 border-4 border-amber-500/40 shadow-2xl space-y-8 animate-fadeIn">
      
      {/* Title Header */}
      <div className="text-center space-y-3 pb-6 border-b border-slate-800">
        <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 px-4 py-1.5 rounded-full text-xs font-black border border-amber-400/30">
          <Trophy className="w-4 h-4 text-amber-400" />
          <span>FINAL CHAPTER MASTERY ASSESSMENT</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          {moduleTitle}
        </h2>

        <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto font-medium">
          Answer all {questions.length} comprehensive questions below to demonstrate full mastery of this learning module and claim your badge!
        </p>
      </div>

      {/* Questions List */}
      <div className="space-y-8">
        {questions.map((q, qIdx) => {
          const selected = answers[qIdx];
          const isCorrect = selected === q.correctIndex;

          return (
            <div key={qIdx} className="p-6 bg-slate-900/80 rounded-2xl border border-slate-800 space-y-4 shadow-md">
              <div className="space-y-1">
                <span className="text-xs font-black uppercase text-amber-400 tracking-wider">
                  Question {qIdx + 1} of {questions.length}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  {q.question}
                </h3>
                {q.mathText && (
                  <div className="py-1 text-base font-mono font-bold text-sky-300">
                    <MathRenderer math={q.mathText} />
                  </div>
                )}
              </div>

              {/* Options - CLEAN DISPLAY WITHOUT CHECK OR CROSS ICONS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q.options.map((opt, optIdx) => {
                  const isOptSelected = selected === optIdx;
                  let style = "bg-slate-800/90 border-slate-700 hover:bg-slate-700 text-slate-100";

                  if (submitted) {
                    if (optIdx === q.correctIndex) {
                      style = "bg-emerald-600 border-emerald-500 text-white font-bold ring-2 ring-emerald-300";
                    } else if (isOptSelected && !isCorrect) {
                      style = "bg-rose-600 border-rose-500 text-white opacity-90";
                    } else {
                      style = "bg-slate-900 border-slate-800 text-slate-500 opacity-40";
                    }
                  } else if (isOptSelected) {
                    style = "bg-brand-600 border-brand-400 text-white font-bold ring-2 ring-brand-300 scale-[1.01]";
                  }

                  const optionText = typeof opt === 'string' ? opt : opt.text || opt;

                  return (
                    <button
                      key={optIdx}
                      disabled={submitted}
                      onClick={() => handleSelectOption(qIdx, optIdx)}
                      className={`p-4 rounded-xl border-2 font-bold text-left text-sm sm:text-base transition-all flex items-center justify-between ${style}`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center text-xs font-black">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>{optionText}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Explanation when submitted */}
              {submitted && (
                <div className={`p-3 rounded-xl text-xs font-medium ${
                  isCorrect ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30' : 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                }`}>
                  <span className="font-bold block mb-0.5">
                    {isCorrect ? '✓ Correct!' : '❌ Explanation:'}
                  </span>
                  <span>{q.explanation}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit / Action Bar */}
      <div className="pt-4">
        {!submitted ? (
          <button
            disabled={!isAllAnswered}
            onClick={handleSubmitQuiz}
            className={`w-full py-5 rounded-2xl font-black text-lg transition shadow-xl ${
              isAllAnswered
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer scale-[1.01]'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            {isAllAnswered ? 'Submit Final Module Assessment' : `Answer All ${questions.length} Questions to Submit`}
          </button>
        ) : (
          <div className="p-8 bg-slate-950 rounded-3xl border-2 border-amber-500/50 text-center space-y-5 shadow-2xl">
            <div className="inline-flex items-center space-x-3 text-3xl font-black text-white">
              <Award className="w-8 h-8 text-amber-400" />
              <span>Module Score: <span className="text-emerald-400">{score}</span> / {questions.length}</span>
            </div>

            <p className="text-sm sm:text-base text-slate-300 max-w-lg mx-auto font-medium">
              {score === questions.length
                ? '🏆 PERFECT MASTER SCORE! You have mastered all concepts in this module! +100 XP awarded!'
                : 'Great effort! Review the explanations above to achieve a 100% perfect score.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              {score < questions.length && (
                <button
                  onClick={handleRetry}
                  className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-xs rounded-xl transition inline-flex items-center space-x-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Retry Quiz</span>
                </button>
              )}

              {onNextPage && (
                <button
                  onClick={onNextPage}
                  className="px-8 py-3.5 bg-brand-600 hover:bg-brand-500 text-white font-extrabold text-xs rounded-xl shadow-lg transition inline-flex items-center space-x-2"
                >
                  <span>Continue to Next Module Chapter</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default ComprehensiveFinalQuiz;
