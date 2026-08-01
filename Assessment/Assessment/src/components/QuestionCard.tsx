import React from 'react';
import {
  DndContext,
  DragEndEvent,
  MouseSensor,
  TouchSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Tag, Award, Star, Clock, CheckCircle, RotateCcw, Lightbulb } from 'lucide-react';
import { Question } from '../types/question';
import { QuestionImage } from './QuestionImage';
import { InteractiveDiagram } from './InteractiveDiagram';
import { VisualAnswerOption } from './VisualAnswerOption';
import { ProbabilityLabQuestion } from './ProbabilityLabQuestion';
import { DragDropOption } from './DragDropOption';

interface QuestionCardProps {
  question: Question;
  selectedAnswer?: string | null;
  onSelectAnswer?: (answer: string | null) => void;
  onRemoveAnswer?: () => void;
  isSubmitted?: boolean;
  isCorrect?: boolean | null;
  onInteractiveCorrect?: (answer: string) => void;
  state?: any;
  onCheck?: () => void;
  onRetry?: () => void;
  onToggleHint?: () => void;
  onNext?: () => void;
  children?: React.ReactNode;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedAnswer = null,
  onSelectAnswer,
  onRemoveAnswer,
  isSubmitted = false,
  isCorrect = null,
  onInteractiveCorrect,
  state,
  onCheck,
  onRetry,
  onToggleHint,
  onNext,
  children,
}) => {

  const mouseSensor = useSensor(MouseSensor, {
    activationConstraint: { distance: 5 },
  });
  const touchSensor = useSensor(TouchSensor, {
    activationConstraint: { delay: 150, tolerance: 5 },
  });
  const keyboardSensor = useSensor(KeyboardSensor);

  const sensors = useSensors(mouseSensor, touchSensor, keyboardSensor);

  const handleDragEnd = (event: DragEndEvent) => {
    const { over, active } = event;
    if (over && over.id === 'answer-dropzone') {
      if (question.interactive && onInteractiveCorrect) {
        if (String(active.id) === question.correctAnswer) {
          onInteractiveCorrect(String(active.id));
        }
        return;
      }
      if (onSelectAnswer) {
        onSelectAnswer(String(active.id));
      }
    }
  };

  const isAttempted = state?.attempted || state?.isSubmitted || isSubmitted;
  const isAnsCorrect = state?.isCorrect ?? isCorrect;

  const getQuestionNumberLabel = () => {
    if (!question || question.id === undefined) return 'Question 1';
    const rawStr = String(question.id);
    const numMatch = rawStr.match(/\d+/);
    const num = numMatch ? numMatch[0] : '1';
    return `Question ${num}`;
  };

  // 1. If probability activity is present
  if (question.probabilityActivity) {
    return (
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <motion.div key={question.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="w-full glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl relative overflow-hidden bg-slate-900/95 text-white">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <span className="px-4 py-2 rounded-2xl bg-gradient-to-r from-brand-600 to-accent-cyan text-white font-extrabold text-base shadow-glow-blue border border-white/20">
                {getQuestionNumberLabel()}
              </span>
              <span className="font-bold text-base text-white tracking-wide">📍 {question.topic}</span>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700 uppercase tracking-wider">
              <Tag className="w-3.5 h-3.5 text-brand-400 inline mr-1" />{question.difficulty}
            </span>
          </div>
          <ProbabilityLabQuestion activity={question.probabilityActivity} onCorrect={onInteractiveCorrect} isSubmitted={isSubmitted} />
        </motion.div>
      </DndContext>
    );
  }

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div
        id={`question-card-${question.id}`}
        className={`glass-card rounded-3xl p-6 sm:p-8 border transition-all duration-300 relative overflow-hidden shadow-2xl bg-slate-900/95 text-slate-100 ${
          isAttempted && isAnsCorrect === true
            ? 'border-emerald-500/60 ring-2 ring-emerald-500/30 shadow-glow-green'
            : isAttempted && isAnsCorrect === false
            ? 'border-rose-500/60 ring-2 ring-rose-500/30 shadow-glow-red'
            : 'border-slate-800 hover:border-slate-700'
        }`}
      >
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-800/80">
          <div className="flex items-center gap-3.5">
            <span className="px-4 py-2 rounded-2xl bg-gradient-to-r from-brand-600 to-accent-cyan text-white font-extrabold text-base sm:text-lg shadow-glow-blue border border-white/20 tracking-tight">
              {getQuestionNumberLabel()}
            </span>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-bold text-white text-base sm:text-lg">📍 {question.topic}</span>
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-slate-800 text-brand-300 border border-slate-700 uppercase tracking-wider">
                  {question.difficulty}
                </span>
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

        {/* Title & Instruction */}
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
          ) : question.interactive ? (
            <InteractiveDiagram activity={question.interactive} />
          ) : question.image ? (
            <QuestionImage image={question.image} alt={`${question.topic} diagram`} />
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

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          {onToggleHint && (
            <button
              onClick={onToggleHint}
              className="px-5 py-3 rounded-2xl text-sm font-extrabold transition-all flex items-center gap-2 bg-sky-950/90 hover:bg-sky-900/90 text-sky-200 border border-sky-500/50 shadow-glow-blue cursor-pointer"
            >
              <Lightbulb className="w-5 h-5 text-sky-400 shrink-0" />
              <span>{state?.isHintRevealed ? 'Hide Hint' : 'Show Hint'}</span>
            </button>
          )}

          <div className="flex items-center gap-3 ml-auto">
            {isAttempted && onRetry && (
              <button
                onClick={onRetry}
                className="px-5 py-3 rounded-2xl font-extrabold text-sm bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retry</span>
              </button>
            )}

            {onCheck && (
              <button
                onClick={onCheck}
                disabled={isAttempted && isAnsCorrect === true}
                className={`px-7 py-3 rounded-2xl font-extrabold text-sm flex items-center gap-2 transition-all shadow-glow-blue cursor-pointer ${
                  isAttempted && isAnsCorrect === true
                    ? 'opacity-80 bg-emerald-600 text-white border border-emerald-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-brand-600 via-brand-500 to-accent-cyan hover:from-brand-500 hover:to-cyan-400 text-white'
                }`}
              >
                <CheckCircle className="w-5 h-5" />
                <span>{isAttempted && isAnsCorrect === true ? 'Completed ✔' : 'Check Answer'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </DndContext>
  );
};
