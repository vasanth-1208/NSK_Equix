import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, RotateCcw, Award, Clock, Lightbulb, BookOpen, ChevronDown, ChevronUp, Star, ArrowRight } from 'lucide-react';

export function QuestionCard({
  question,
  selectedAnswer,
  onSelectAnswer,
  onRemoveAnswer,
  onInteractiveCorrect,
  isSubmitted,
  isCorrect,
  state,
  onCheck,
  onRetry,
  onToggleHint,
  onNext,
  children
}) {

  const attempted = state?.isSubmitted || isSubmitted || false;
  const correct = state?.isCorrect ?? isCorrect ?? null;

  // Format question number to a clean "Question X" format
  const getQuestionNumberLabel = () => {
    if (!question || question.id === undefined) return 'Question 1';
    const rawStr = String(question.id);
    const numMatch = rawStr.match(/\d+/);
    const num = numMatch ? numMatch[0] : '1';
    return `Question ${num}`;
  };

  const getDifficultyBadge = (diff) => {
    switch (String(diff).toLowerCase()) {
      case 'easy':
        return <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 uppercase tracking-wider">Easy</span>;
      case 'medium':
        return <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase tracking-wider">Medium</span>;
      case 'hard':
        return <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-purple-500/20 text-purple-300 border border-purple-500/40 uppercase tracking-wider">Hard</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-blue-500/20 text-blue-300 border border-blue-500/40 uppercase tracking-wider">{diff}</span>;
    }
  };

  return (
    <div
      id={`question-card-${question.id}`}
      className={`glass-card rounded-3xl p-6 sm:p-8 border relative overflow-hidden transition-all duration-300 shadow-2xl bg-slate-900/95 text-slate-100 ${
        attempted && correct === true
          ? 'border-emerald-500/60 ring-2 ring-emerald-500/30 shadow-glow-green'
          : attempted && correct === false
          ? 'border-rose-500/60 ring-2 ring-rose-500/30 shadow-glow-red'
          : 'border-slate-800 hover:border-slate-700'
      }`}
    >
      {/* Prominent Clean Question Number Badge & Metadata Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-800/80">
        <div className="flex items-center gap-3.5">
          <div className="px-4 py-2 rounded-2xl bg-gradient-to-r from-brand-600 to-accent-cyan text-white font-extrabold text-base sm:text-lg shadow-glow-blue border border-white/20 tracking-tight">
            {getQuestionNumberLabel()}
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-bold text-white text-base sm:text-lg">📍 {question.topic}</span>
              {getDifficultyBadge(question.difficulty)}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs sm:text-sm font-bold">
          <div className="flex items-center gap-1.5 text-amber-300 bg-amber-500/10 px-3.5 py-1.5 rounded-xl border border-amber-500/30 shadow-sm">
            <Award className="w-4 h-4 text-amber-400" />
            <span>+{question.xp || 60} XP</span>
          </div>

          {question.stars && (
            <div className="flex items-center gap-1.5 text-yellow-300 bg-yellow-500/10 px-3.5 py-1.5 rounded-xl border border-yellow-500/30 shadow-sm">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span>+{question.stars} Stars</span>
            </div>
          )}

          <div className="flex items-center gap-1.5 text-slate-300 bg-slate-800/90 px-3.5 py-1.5 rounded-xl border border-slate-700">
            <Clock className="w-4 h-4 text-slate-400" />
            <span>~{question.time || '1.5 mins'}</span>
          </div>
        </div>
      </div>

      {/* Larger Question Title & Instruction */}
      <div className="mb-6 space-y-2">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug tracking-tight">
          {question.title || question.question}
        </h2>
        {question.instruction && (
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-medium">
            {question.instruction}
          </p>
        )}
      </div>

      {/* Interactive Workspace / Options */}
      <div className="bg-slate-950/90 rounded-2xl p-5 sm:p-7 border border-slate-800 mb-6 shadow-inner relative min-h-[200px]">
        {children ? (
          children
        ) : question.options && question.options.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {question.options.map((opt, i) => {
              const isSelected = selectedAnswer === opt;
              return (
                <button
                  key={i}
                  onClick={() => onSelectAnswer && onSelectAnswer(opt)}
                  className={`p-4 sm:p-5 rounded-2xl border text-left font-bold text-base transition-all cursor-pointer flex items-center justify-between shadow-md ${
                    isSelected
                      ? 'bg-brand-600/35 text-white border-brand-500 ring-2 ring-brand-500/50 shadow-glow-blue'
                      : 'bg-slate-900/90 text-slate-100 border-slate-800 hover:border-slate-700 hover:bg-slate-800/90'
                  }`}
                >
                  <span className="leading-snug">{opt}</span>
                  {isSelected && <CheckCircle className="w-6 h-6 text-brand-400 shrink-0 ml-2" />}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* Action Controls: Hint & Check Answer */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={onToggleHint}
          className="px-5 py-3 rounded-2xl text-sm font-extrabold transition-all flex items-center gap-2 bg-sky-950/90 hover:bg-sky-900/90 text-sky-200 border border-sky-500/50 shadow-glow-blue cursor-pointer"
        >
          <Lightbulb className="w-5 h-5 text-sky-400 shrink-0" />
          <span>{state?.isHintRevealed ? 'Hide Hint' : 'Show Hint'}</span>
        </button>

        <div className="flex items-center gap-3">
          {attempted && (
            <button
              onClick={onRetry}
              className="px-5 py-3 rounded-2xl font-extrabold text-sm bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry</span>
            </button>
          )}

          <button
            onClick={onCheck}
            disabled={attempted && correct === true}
            className={`px-7 py-3 rounded-2xl text-sm font-extrabold transition-all flex items-center gap-2 cursor-pointer shadow-glow-blue ${
              attempted && correct === true
                ? 'opacity-80 bg-emerald-600 text-white border border-emerald-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-brand-600 via-brand-500 to-accent-cyan hover:from-brand-500 hover:to-cyan-400 text-white'
            }`}
          >
            <CheckCircle className="w-5 h-5" />
            <span>{attempted && correct === true ? 'Completed ✔' : 'Check Answer'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
