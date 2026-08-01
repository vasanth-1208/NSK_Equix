import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, AlertCircle, RefreshCw, Sparkles, Award } from 'lucide-react';
import MathRenderer from './MathRenderer';
import { audioSynth } from '../../utils/audioSynth';

export const LargeQuizCard = ({
  questions = [],
  onQuizComplete
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [showHintModal, setShowHintModal] = useState(false);

  if (!questions || questions.length === 0) return null;

  const currentQ = questions[currentIndex];

  const handleSelectOption = (idx) => {
    if (isAnswered) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;

    const correct = selectedOption === currentQ.correctIndex;
    setIsAnswered(true);
    setIsCorrect(correct);

    if (correct) {
      setScore(prev => prev + 1);
      audioSynth.playSuccess();
    } else {
      audioSynth.playError();
      setShowHintModal(true);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setIsCorrect(false);
      setShowHintModal(false);
      audioSynth.playClick();
    } else {
      if (onQuizComplete) onQuizComplete(score + (isCorrect ? 1 : 0));
    }
  };

  const handleRetry = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(false);
    setShowHintModal(false);
    audioSynth.playClick();
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      
      {/* Quiz Progress Indicator */}
      <div className="flex items-center justify-between px-2">
        <span className="text-xs font-black uppercase tracking-wider text-purple-700 bg-purple-100 px-3 py-1 rounded-full">
          Question {currentIndex + 1} of {questions.length}
        </span>
        <span className="text-xs font-bold text-slate-500">
          Score: <span className="text-emerald-600 font-extrabold">{score}</span> / {questions.length}
        </span>
      </div>

      {/* Prominent Large Question Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-purple-200 shadow-xl space-y-8 text-center relative overflow-hidden">
        
        {/* Decorative background accent */}
        <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none text-9xl">
          ❓
        </div>

        {/* Large Question Title */}
        <div className="space-y-3 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
            {currentQ.question}
          </h2>

          {currentQ.mathText && (
            <div className="py-2 text-xl font-mono font-extrabold text-purple-700">
              <MathRenderer math={currentQ.mathText} />
            </div>
          )}
        </div>

        {/* Large Visual Diagram / Graph if provided */}
        {currentQ.diagram && (
          <div className="p-4 sm:p-6 bg-slate-50 rounded-2xl border border-slate-200 max-w-xl mx-auto shadow-inner flex justify-center items-center min-h-[200px]">
            {currentQ.diagram}
          </div>
        )}

        {/* Large Option Grid (2x2 or Stacked) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto pt-2">
          {currentQ.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            let btnStyle = "bg-slate-50 hover:bg-purple-50 border-slate-200 text-slate-800";

            if (isAnswered) {
              if (idx === currentQ.correctIndex) {
                btnStyle = "bg-emerald-500 border-emerald-600 text-white shadow-lg ring-4 ring-emerald-200";
              } else if (isSelected && !isCorrect) {
                btnStyle = "bg-rose-500 border-rose-600 text-white ring-4 ring-rose-200";
              } else {
                btnStyle = "bg-slate-100 border-slate-200 text-slate-400 opacity-60";
              }
            } else if (isSelected) {
              btnStyle = "bg-purple-600 border-purple-700 text-white shadow-lg ring-4 ring-purple-200 scale-102";
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => {
                  handleSelectOption(idx);
                  audioSynth.playClick();
                }}
                className={`p-5 sm:p-6 rounded-2xl border-2 font-black text-lg sm:text-xl text-left transition-all flex items-center justify-between ${btnStyle}`}
              >
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-sm font-extrabold flex-shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{option.text || option}</span>
                </div>
                {option.icon && <span className="text-2xl">{option.icon}</span>}
              </button>
            );
          })}
        </div>

        {/* Action Controls */}
        <div className="pt-4 max-w-md mx-auto">
          {!isAnswered ? (
            <button
              disabled={selectedOption === null}
              onClick={handleSubmitAnswer}
              className={`w-full py-4 rounded-2xl font-black text-base transition shadow-lg ${
                selectedOption !== null
                  ? 'bg-purple-600 hover:bg-purple-500 text-white cursor-pointer scale-102'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Submit Answer
            </button>
          ) : (
            <div className="space-y-4">
              {isCorrect ? (
                <div className="p-4 bg-emerald-50 border-2 border-emerald-300 text-emerald-900 rounded-2xl font-extrabold flex items-center justify-center space-x-2 text-base sm:text-lg animate-bounce">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  <span>Correct Answer! +30 XP</span>
                </div>
              ) : (
                <div className="p-4 bg-rose-50 border-2 border-rose-300 text-rose-900 rounded-2xl text-left space-y-2">
                  <div className="font-extrabold text-sm flex items-center space-x-2">
                    <AlertCircle className="w-5 h-5 text-rose-600" />
                    <span>Visual Explanation & Hint:</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700">
                    {currentQ.explanation || "Review the theory formula and try again!"}
                  </p>
                  <button
                    onClick={handleRetry}
                    className="w-full mt-2 py-2 bg-rose-600 text-white font-bold text-xs rounded-xl flex items-center justify-center space-x-1 hover:bg-rose-500"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Try Question Again</span>
                  </button>
                </div>
              )}

              {isCorrect && (
                <button
                  onClick={handleNextQuestion}
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-base rounded-2xl shadow-xl transition transform hover:scale-102 flex items-center justify-center space-x-2"
                >
                  <span>{currentIndex < questions.length - 1 ? 'Next Question →' : 'Complete MCQ Quiz →'}</span>
                </button>
              )}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};

export default LargeQuizCard;
