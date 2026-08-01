import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, RotateCcw, Clock, Target, ArrowRight, BarChart2 } from 'lucide-react';
import { QuizSummary, PlatformView } from '../types/question';

interface ResultPageProps {
  summary: QuizSummary;
  onRestartRandomized: () => void;
  onNavigate: (view: PlatformView) => void;
}

export const ResultPage: React.FC<ResultPageProps> = ({
  summary,
  onRestartRandomized,
  onNavigate,
}) => {
  return (
    <div className="max-w-4xl mx-auto py-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl space-y-8"
      >
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-brand-600 to-accent-emerald flex items-center justify-center mx-auto shadow-glow-blue">
            <Award className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-brand-300 bg-clip-text text-transparent">
            Assessment Results
          </h1>
          <p className="text-sm text-slate-400">
            Great job completing {summary.assessmentTitle}! Here is your performance overview.
          </p>
        </div>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 text-center">
            <Target className="w-5 h-5 text-brand-400 mx-auto mb-1" />
            <span className="text-xs text-slate-400 block font-semibold">Total Score</span>
            <span className="text-xl sm:text-2xl font-extrabold text-white">{summary.scorePercentage}%</span>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 text-center">
            <CheckCircle2 className="w-5 h-5 text-accent-emerald mx-auto mb-1" />
            <span className="text-xs text-slate-400 block font-semibold">Correct Answers</span>
            <span className="text-xl sm:text-2xl font-extrabold text-accent-emerald">
              {summary.correctCount} / {summary.totalQuestions}
            </span>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 text-center">
            <Clock className="w-5 h-5 text-accent-cyan mx-auto mb-1" />
            <span className="text-xs text-slate-400 block font-semibold">Time Spent</span>
            <span className="text-xl sm:text-2xl font-extrabold text-slate-200">
              {Math.floor(summary.totalTimeSpentSeconds / 60)}m {summary.totalTimeSpentSeconds % 60}s
            </span>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 text-center">
            <BarChart2 className="w-5 h-5 text-accent-purple mx-auto mb-1" />
            <span className="text-xs text-slate-400 block font-semibold">XP Earned</span>
            <span className="text-xl sm:text-2xl font-extrabold text-amber-400">
              +{summary.totalXp} XP
            </span>
          </div>
        </div>

        {/* Topic Breakdown */}
        {summary.topicBreakdown && Object.keys(summary.topicBreakdown).length > 0 && (
          <div className="bg-slate-950/80 rounded-2xl p-5 border border-slate-800/80">
            <h3 className="font-bold text-sm text-slate-300 uppercase tracking-wider mb-4">
              Topic Mastery Breakdown
            </h3>
            <div className="space-y-3">
              {Object.entries(summary.topicBreakdown).map(([topic, data]) => {
                const topicPct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
                return (
                  <div key={topic} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-slate-300">
                      <span>{topic}</span>
                      <span>
                        {data.correct} / {data.total} ({topicPct}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-800">
                      <div
                        className="h-full bg-brand-500 rounded-full"
                        style={{ width: `${topicPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            onClick={onRestartRandomized}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold bg-brand-600 hover:bg-brand-500 text-white shadow-glow-blue transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retake Assessment</span>
          </button>
          <button
            onClick={() => onNavigate('assessments')}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Back to Assessments</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
