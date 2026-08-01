import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertTriangle, Lightbulb, BookOpen, ChevronDown, ChevronUp, Lock } from 'lucide-react';
import { Question } from '../types/question';

interface FeedbackPanelProps {
  question: Question;
  isSubmitted: boolean;
  isCorrect: boolean | null;
  attemptsCount: number;
  isHintRevealed: boolean;
  onRevealHint: () => void;
}

export const FeedbackPanel: React.FC<FeedbackPanelProps> = ({
  question,
  isSubmitted,
  isCorrect,
  attemptsCount,
  isHintRevealed,
  onRevealHint,
}) => {
  const [isExplanationOpen, setIsExplanationOpen] = useState<boolean>(true);

  if (!isSubmitted && !isHintRevealed) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      className="w-full mt-6 space-y-4"
    >
      {/* Result Message Banner */}
      {isSubmitted && (
        <div
          className={`rounded-2xl p-5 border flex items-start gap-4 shadow-lg ${
            isCorrect
              ? 'bg-emerald-950/40 border-emerald-500/60 text-emerald-200'
              : 'bg-rose-950/40 border-rose-500/60 text-rose-200'
          }`}
        >
          {isCorrect ? (
            <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-6 h-6 text-rose-400 flex-shrink-0 mt-0.5 animate-bounce" />
          )}

          <div className="flex-1">
            <h3 className="font-bold text-base sm:text-lg mb-1">
              {isCorrect ? 'Outstanding! Correct Answer 🎉' : 'Not Quite Right — Try Again!'}
            </h3>
            <p className="text-sm opacity-90">
              {isCorrect
                ? 'Great mathematical problem solving.'
                : attemptsCount >= 2
                ? `You have attempted this question ${attemptsCount} times. Check out the hint and explanation below.`
                : `Attempt ${attemptsCount} of 2. Review the question diagram or drag another answer option.`}
            </p>
          </div>
        </div>
      )}

      {/* Progressive Hint Reveal */}
      <div className="glass-card rounded-xl p-4 border border-amber-500/30 bg-amber-950/20">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Lightbulb className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-sm text-amber-200">
                Hint System
              </span>
              {!isHintRevealed && (
                <p className="text-xs text-amber-400/80">
                  {attemptsCount >= 2
                    ? 'Unlocked! Click to reveal hint'
                    : 'Unlocks automatically after 2 attempts'}
                </p>
              )}
            </div>
          </div>

          {!isHintRevealed ? (
            <button
              onClick={onRevealHint}
              disabled={attemptsCount < 2}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                attemptsCount >= 2
                  ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-glow-amber cursor-pointer'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
              }`}
            >
              {attemptsCount < 2 && <Lock className="w-3 h-3" />}
              <span>Reveal Hint</span>
            </button>
          ) : (
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2 py-1 rounded border border-amber-500/30">
              Revealed
            </span>
          )}
        </div>

        {isHintRevealed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-3 pt-3 border-t border-amber-500/20 text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium"
          >
            💡 <span className="font-semibold text-amber-300">Hint:</span> {question.hint}
          </motion.div>
        )}
      </div>

      {/* Worked Explanation */}
      {isSubmitted && (
        <div className="glass-card rounded-xl border border-slate-800 overflow-hidden">
          <button
            onClick={() => setIsExplanationOpen(!isExplanationOpen)}
            className="w-full px-5 py-3.5 bg-slate-900/80 hover:bg-slate-800/80 transition-colors flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-4 h-4 text-brand-400" />
              <span className="font-bold text-sm text-slate-200">
                Detailed Explanation & Worked Solution
              </span>
            </div>
            {isExplanationOpen ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </button>

          <AnimatePresence>
            {isExplanationOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="p-5 border-t border-slate-800/80 text-xs sm:text-sm text-slate-300 space-y-3 leading-relaxed"
              >
                <div>
                  <span className="font-bold text-slate-100">Correct Answer: </span>
                  <span className="font-semibold text-accent-emerald">
                    {question.correctAnswer}
                  </span>
                </div>
                <div className="p-3.5 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-200">
                  <p>{question.explanation}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
};
