import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, RefreshCw, HelpCircle, Sparkles } from 'lucide-react';
import MathRenderer from './MathRenderer';
import { audioSynth } from '../../utils/audioSynth';

export const EmbeddedQuizCard = ({
  question,
  mathText = null,
  diagram = null,
  options = [],
  correctIndex = 0,
  explanation = "",
  onAnswerCorrect
}) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSelectOption = (idx) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    audioSynth.playClick();
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    const correct = selectedOption === correctIndex;
    setIsAnswered(true);
    setIsCorrect(correct);

    if (correct) {
      audioSynth.playSuccess();
      if (onAnswerCorrect) onAnswerCorrect();
    } else {
      audioSynth.playError();
    }
  };

  const handleRetry = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(false);
    audioSynth.playClick();
  };

  return (
    <div className="w-full my-8 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 border-2 border-indigo-500/30 shadow-2xl space-y-6">
      
      {/* Quiz Header Badge */}
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center space-x-2 bg-indigo-500/30 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-extrabold text-indigo-300 border border-indigo-400/30">
          <HelpCircle className="w-4 h-4 text-amber-400" />
          <span>INLINE CONCEPT CHECK</span>
        </div>
        <span className="text-xs font-bold text-slate-400">Multiple Choice Question</span>
      </div>

      {/* Question Text */}
      <div className="space-y-2">
        <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
          {question}
        </h3>
        {mathText && (
          <div className="py-2 text-lg sm:text-xl font-mono text-amber-300 font-bold">
            <MathRenderer math={mathText} />
          </div>
        )}
      </div>

      {/* Optional Large Diagram / Graph */}
      {diagram && (
        <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 flex justify-center items-center min-h-[160px]">
          {diagram}
        </div>
      )}

      {/* Choice Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        {options.map((opt, idx) => {
          const isSelected = selectedOption === idx;
          let optionStyle = "bg-slate-800/80 border-slate-700 hover:bg-slate-700/80 text-slate-100";

          if (isAnswered) {
            if (idx === correctIndex) {
              optionStyle = "bg-emerald-600 border-emerald-500 text-white ring-2 ring-emerald-300 font-bold";
            } else if (isSelected && !isCorrect) {
              optionStyle = "bg-rose-600 border-rose-500 text-white opacity-90";
            } else {
              optionStyle = "bg-slate-900 border-slate-800 text-slate-500 opacity-40";
            }
          } else if (isSelected) {
            optionStyle = "bg-brand-600 border-brand-400 text-white ring-2 ring-brand-300 font-bold scale-[1.01]";
          }

          return (
            <button
              key={idx}
              disabled={isAnswered}
              onClick={() => handleSelectOption(idx)}
              className={`p-4 rounded-2xl border-2 font-bold text-left transition-all flex items-center justify-between ${optionStyle}`}
            >
              <div className="flex items-center space-x-3">
                <span className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-xs font-black">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="text-sm sm:text-base">{opt.text || opt}</span>
              </div>
              {opt.icon && <span className="text-xl">{opt.icon}</span>}
            </button>
          );
        })}
      </div>

      {/* Action Submit / Feedback Controls */}
      <div className="pt-2">
        {!isAnswered ? (
          <button
            disabled={selectedOption === null}
            onClick={handleSubmit}
            className={`w-full py-3.5 rounded-2xl font-black text-sm transition shadow-lg ${
              selectedOption !== null
                ? 'bg-brand-600 hover:bg-brand-500 text-white cursor-pointer'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            Submit Answer
          </button>
        ) : (
          <div className="space-y-3 animate-fadeIn">
            {isCorrect ? (
              <div className="p-4 bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 rounded-2xl font-extrabold text-sm flex items-center space-x-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span>Correct! Excellent math understanding! +20 XP</span>
              </div>
            ) : (
              <div className="p-4 bg-rose-500/20 border border-rose-400/40 text-rose-200 rounded-2xl space-y-2 text-xs sm:text-sm">
                <div className="font-bold flex items-center space-x-2 text-rose-300">
                  <AlertCircle className="w-4 h-4 text-rose-400" />
                  <span>Explanation & Hint:</span>
                </div>
                <p className="text-slate-300">{explanation}</p>
                <button
                  onClick={handleRetry}
                  className="mt-2 px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl flex items-center space-x-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Try Again</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
};

export default EmbeddedQuizCard;
