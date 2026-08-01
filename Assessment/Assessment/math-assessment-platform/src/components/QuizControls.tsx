import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, CheckCircle, Send } from 'lucide-react';

interface QuizControlsProps {
  currentIndex: number;
  totalQuestions: number;
  hasSelectedOption: boolean;
  isSubmitted: boolean;
  onPrev: () => void;
  onNext: () => void;
  onCheckAnswer: () => void;
  onSubmitQuiz: () => void;
}

export const QuizControls: React.FC<QuizControlsProps> = ({
  currentIndex,
  totalQuestions,
  hasSelectedOption,
  isSubmitted,
  onPrev,
  onNext,
  onCheckAnswer,
  onSubmitQuiz,
}) => {
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalQuestions - 1;

  return (
    <div className="w-full glass-panel rounded-2xl p-4 border border-slate-800/80 mt-6 shadow-lg flex flex-wrap items-center justify-between gap-3">
      {/* Previous Button */}
      <button
        onClick={onPrev}
        disabled={isFirst}
        className={`px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all ${
          isFirst
            ? 'opacity-40 cursor-not-allowed text-slate-500 bg-slate-900 border border-slate-800'
            : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 active:scale-95'
        }`}
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Previous</span>
      </button>

      {/* Primary Action: Check Answer / Next */}
      <div className="flex items-center gap-3">
        {!isSubmitted ? (
          <motion.button
            whileHover={hasSelectedOption ? { scale: 1.02 } : {}}
            whileTap={hasSelectedOption ? { scale: 0.98 } : {}}
            onClick={onCheckAnswer}
            disabled={!hasSelectedOption}
            className={`px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-md ${
              hasSelectedOption
                ? 'bg-gradient-to-r from-brand-600 via-brand-500 to-accent-cyan text-white shadow-glow-blue cursor-pointer'
                : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed opacity-60'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            <span>Check Answer</span>
          </motion.button>
        ) : (
          !isLast && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onNext}
              className="px-6 py-2.5 rounded-xl font-bold text-sm bg-accent-emerald hover:bg-emerald-400 text-slate-950 flex items-center gap-2 shadow-glow-green cursor-pointer"
            >
              <span>Next Question</span>
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          )
        )}
      </div>

      {/* Next or Submit Quiz */}
      {isLast ? (
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onSubmitQuiz}
          className="px-5 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-accent-purple via-brand-600 to-brand-500 text-white flex items-center gap-2 shadow-glow-blue cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>Submit Assessment</span>
        </motion.button>
      ) : (
        <button
          onClick={onNext}
          className="px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 active:scale-95"
        >
          <span>Skip / Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
