import React from 'react';
import { CheckCircle2, Circle, AlertCircle, Sparkles } from 'lucide-react';
import { Question, QuestionState } from '../types/question';

interface QuestionPaletteProps {
  questions: Question[];
  currentIndex: number;
  questionStates: Record<string, QuestionState>;
  onJumpToQuestion: (index: number) => void;
}

export const QuestionPalette: React.FC<QuestionPaletteProps> = ({
  questions,
  currentIndex,
  questionStates,
  onJumpToQuestion,
}) => {
  return (
    <aside className="w-full lg:w-72 glass-card rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col justify-between self-start">
      <div>
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-800/80">
          <Sparkles className="w-4 h-4 text-brand-400" />
          <h3 className="font-bold text-sm uppercase tracking-wider text-slate-200">
            Question Palette
          </h3>
        </div>

        {/* Grid of Question Number Buttons */}
        <div className="grid grid-cols-5 gap-2.5 mb-6">
          {questions.map((q, idx) => {
            const state = questionStates[q.id];
            const isCurrent = idx === currentIndex;
            const isAnswered = !!state?.selectedAnswer || state?.attempted || state?.status === 'answered';
            const isCorrect = state?.isCorrect === true || state?.tempIsCorrect === true;
            const isIncorrect = state?.isCorrect === false;

            let btnClasses = 'bg-slate-900 border-slate-700/80 text-slate-400 hover:border-slate-500';

            if (isCurrent) {
              btnClasses = 'bg-brand-600 border-brand-400 text-white shadow-glow-blue ring-2 ring-brand-400/50 scale-105 z-10';
            } else if (isAnswered) {
              if (isCorrect) {
                btnClasses = 'bg-emerald-950/80 border-emerald-500 text-emerald-300';
              } else if (isIncorrect) {
                btnClasses = 'bg-rose-950/80 border-rose-500 text-rose-300';
              } else {
                btnClasses = 'bg-slate-800 border-brand-500/60 text-brand-300';
              }
            } else if (state?.status === 'skipped') {
              btnClasses = 'bg-amber-950/60 border-amber-500/80 text-amber-300';
            }

            return (
              <button
                key={q.id}
                onClick={() => onJumpToQuestion(idx)}
                className={`h-11 rounded-xl font-extrabold text-sm flex flex-col items-center justify-center transition-all duration-200 border relative ${btnClasses}`}
                title={`Question ${idx + 1}: ${q.topic || 'Assessment'} (${q.difficulty || 'Medium'})`}
              >
                <span>{idx + 1}</span>
                {isAnswered && !isCurrent && (
                  <span className="w-1.5 h-1.5 rounded-full bg-current absolute bottom-1" />
                )}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="space-y-2 pt-4 border-t border-slate-800/80 text-xs">
          <span className="font-semibold text-slate-400 block mb-2">Status Legend</span>
          <div className="grid grid-cols-2 gap-2 text-slate-300">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-brand-600 border border-brand-400" />
              <span>Current</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-accent-emerald" />
              <span>Answered</span>
            </div>
            <div className="flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
              <span>Skipped</span>
            </div>
            <div className="flex items-center gap-2">
              <Circle className="w-3.5 h-3.5 text-slate-600" />
              <span>Unvisited</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
