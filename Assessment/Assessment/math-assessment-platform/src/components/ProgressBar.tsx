import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2 } from 'lucide-react';

interface ProgressBarProps {
  currentIndex: number;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  currentIndex,
  totalQuestions,
  answeredCount,
  correctCount,
}) => {
  const percentage = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  return (
    <div className="w-full glass-card rounded-xl p-4 border border-slate-800/80 mb-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-400 bg-brand-500/10 px-2.5 py-1 rounded-md border border-brand-500/20">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
          <span className="text-xs text-slate-400 hidden sm:inline">
            ({answeredCount} answered)
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium">
          <div className="flex items-center gap-1.5 text-accent-emerald">
            <CheckCircle2 className="w-4 h-4" />
            <span>{correctCount} Correct</span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
            <Award className="w-3.5 h-3.5" />
            <span>{percentage}% Progress</span>
          </div>
        </div>
      </div>

      {/* Progress Bar Container */}
      <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-800">
        <motion.div
          className="h-full bg-gradient-to-r from-brand-600 via-brand-500 to-accent-cyan rounded-full shadow-glow-blue"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};
