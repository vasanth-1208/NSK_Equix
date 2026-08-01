import React, { useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  MouseSensor,
  TouchSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { motion } from 'framer-motion';
import { BookOpen, Tag } from 'lucide-react';
import { Question } from '../types/question';
import { QuestionImage } from './QuestionImage';
import { InteractiveDiagram } from './InteractiveDiagram';
import { VisualAnswerOption } from './VisualAnswerOption';
import { ProbabilityLabQuestion } from './ProbabilityLabQuestion';
import { DragDropOption } from './DragDropOption';
import { DropZone } from './DropZone';

interface QuestionCardProps {
  question: Question;
  selectedAnswer: string | null;
  onSelectAnswer: (answer: string | null) => void;
  onRemoveAnswer: () => void;
  isSubmitted?: boolean;
  isCorrect?: boolean | null;
  onInteractiveCorrect: (answer: string) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedAnswer,
  onSelectAnswer,
  onRemoveAnswer,
  isSubmitted = false,
  isCorrect = null,
  onInteractiveCorrect,
}) => {
  const [isIncorrectDrop, setIsIncorrectDrop] = useState(false);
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
      if (question.interactive) {
        if (String(active.id) === question.correctAnswer) {
          onInteractiveCorrect(String(active.id));
        } else {
          setIsIncorrectDrop(true);
          window.setTimeout(() => setIsIncorrectDrop(false), 650);
        }
        return;
      }
      onSelectAnswer(String(active.id));
    }
  };

  if (question.probabilityActivity) {
    return (
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <motion.div key={question.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="w-full glass-card rounded-2xl p-5 sm:p-7 border border-slate-800 shadow-xl relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800/80"><div className="flex items-center gap-2"><BookOpen className="w-4 h-4 text-brand-400" /><span className="font-bold text-sm text-slate-200 tracking-wide">{question.topic}</span></div><span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800/90 text-slate-300 border border-slate-700 uppercase tracking-wider"><Tag className="w-3 h-3 text-brand-400 inline mr-1" />{question.difficulty}</span></div>
          <ProbabilityLabQuestion activity={question.probabilityActivity} onCorrect={onInteractiveCorrect} isSubmitted={isSubmitted} />
        </motion.div>
      </DndContext>
    );
  }

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <motion.div
        key={question.id}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.3 }}
        className="w-full glass-card rounded-2xl p-5 sm:p-7 border border-slate-800 shadow-xl relative overflow-hidden"
      >
        {/* Topic & Difficulty */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800/80">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-brand-400" />
            <span className="font-bold text-sm text-slate-200 tracking-wide">
              {question.topic}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800/90 text-slate-300 border border-slate-700 flex items-center gap-1 uppercase tracking-wider">
              <Tag className="w-3 h-3 text-brand-400" />
              {question.difficulty}
            </span>
          </div>
        </div>

        {question.interactive ? (
          <InteractiveDiagram activity={question.interactive} />
        ) : question.image ? (
          <QuestionImage image={question.image} alt={`${question.topic} diagram for this question`} />
        ) : null}

        {/* Question Prompt */}
        <h2 className="text-lg sm:text-xl font-bold text-slate-100 mb-4 leading-relaxed">
          {question.question}
        </h2>

        {isIncorrectDrop && <div className="mb-4 px-4 py-2 rounded-xl border border-accent-rose/60 bg-accent-rose/10 text-sm text-rose-300 animate-shake" role="status">Try again — that option does not fit.</div>}

        {/* Target Drop Zone */}
        <DropZone
          selectedAnswer={selectedAnswer}
          selectedVisual={selectedAnswer && question.interactive ? <VisualAnswerOption activity={question.interactive} value={selectedAnswer} /> : undefined}
          onRemoveAnswer={onRemoveAnswer}
          isSubmitted={isSubmitted}
          isCorrect={isCorrect}
        />

        {/* Shuffled Options Container */}
        <div className="mt-6">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 block">
            Draggable Answer Choices (Shuffled)
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {question.options.map((optionText) => {
              const isPlaced = selectedAnswer === optionText;
              return (
                <DragDropOption
                  key={optionText}
                  optionText={optionText}
                  isPlaced={isPlaced}
                  isDisabled={isSubmitted}
                  visual={question.interactive ? <VisualAnswerOption activity={question.interactive} value={optionText} /> : undefined}
                />
              );
            })}
          </div>
        </div>
      </motion.div>
    </DndContext>
  );
};
