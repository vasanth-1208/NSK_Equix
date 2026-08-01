import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, AlertCircle, RefreshCw, Trophy, Sparkles } from 'lucide-react';
import MathRenderer from './MathRenderer';
import { audioSynth } from '../../utils/audioSynth';

export const BatchMCQCard = ({
  title = "Concept Practice Challenge",
  questions = [],
  onComplete
}) => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  if (!questions || questions.length === 0) return null;

  const handleSelect = (qIdx, optIdx) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
    audioSynth.playClick();
  };

  const handleSubmitBatch = () => {
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) {
        correctCount++;
      }
    });

    setScore(correctCount);
    setSubmitted(true);

    if (correctCount === questions.length) {
      audioSynth.playSuccess();
    } else {
      audioSynth.playError();
    }

    if (onComplete) onComplete(correctCount);
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
    audioSynth.playClick();
  };

  const isAllAnswered = Object.keys(answers).length === questions.length;

  return (
    <div className="w-full my-12 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-10 border-2 border-indigo-500/40 shadow-2xl space-y-8 animate-fadeIn">
      
      {/* Challenge Title Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="inline-flex items-center space-x-2 bg-indigo-500/30 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-extrabold text-sky-300 border border-indigo-400/30">
          <HelpCircle className="w-4 h-4 text-amber-400" />
          <span>{title}</span>
        </div>

        <span className="text-xs font-bold text-slate-400">
          {questions.length} Multiple Choice Questions
        </span>
      </div>

      {/* Questions Stream */}
      <div className="space-y-8">
        {questions.map((q, qIdx) => {
          const selected = answers[qIdx];
          const isCorrect = selected === q.correctIndex;

          return (
            <div key={qIdx} className="p-5 sm:p-6 bg-slate-950/70 rounded-2xl border border-slate-800 space-y-4">
              
              <div className="space-y-1">
                <span className="text-xs font-black uppercase text-amber-400 tracking-wider">
                  Question {qIdx + 1}
                </span>
                <h4 className="text-lg sm:text-xl font-extrabold text-white">
                  {q.question}
                </h4>
                {q.mathText && (
                  <div className="py-1 text-base font-mono font-bold text-sky-300">
                    <MathRenderer math={q.mathText} />
                  </div>
                )}
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q.options.map((opt, optIdx) => {
                  const isOptSelected = selected === optIdx;
                  let style = "bg-slate-800/80 border-slate-700 hover:bg-slate-700/80 text-slate-100";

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

                  return (
                    <button
                      key={optIdx}
                      disabled={submitted}
                      onClick={() => handleSelect(qIdx, optIdx)}
                      className={`p-4 rounded-xl border-2 font-bold text-left text-sm sm:text-base transition-all flex items-center justify-between ${style}`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center text-xs font-black">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>{opt.text || opt}</span>
                      </div>
                      {opt.icon && <span className="text-lg">{opt.icon}</span>}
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
                    {isCorrect ? '✓ Correct Answer!' : '❌ Explanation:'}
                  </span>
                  <span>{q.explanation}</span>
                </div>
              )}

            </div>
          );
        })}
      </div>

      {/* Submit / Results Bar */}
      <div className="pt-2">
        {!submitted ? (
          <button
            disabled={!isAllAnswered}
            onClick={handleSubmitBatch}
            className={`w-full py-4 rounded-2xl font-black text-base transition shadow-xl ${
              isAllAnswered
                ? 'bg-brand-600 hover:bg-brand-500 text-white cursor-pointer scale-[1.01]'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            {isAllAnswered ? 'Submit Challenge Answers' : `Answer All ${questions.length} Questions to Submit`}
          </button>
        ) : (
          <div className="p-6 bg-slate-950 rounded-2xl border-2 border-indigo-500/40 text-center space-y-4 shadow-xl">
            <div className="inline-flex items-center space-x-2 text-2xl font-black">
              <Trophy className="w-7 h-7 text-amber-400" />
              <span>Challenge Complete: <span className="text-emerald-400">{score}</span> / {questions.length} Correct!</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300">
              {score === questions.length
                ? '🎉 Perfect Score! You have mastered all preceding concepts! +50 XP'
                : 'Review the explanations above and retry the challenge for a perfect score.'}
            </p>

            {score < questions.length && (
              <button
                onClick={handleRetry}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs rounded-xl transition inline-flex items-center space-x-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Retry Challenge</span>
              </button>
            )}
          </div>
        )}
      </div>

    </div>
  );
};

export default BatchMCQCard;
