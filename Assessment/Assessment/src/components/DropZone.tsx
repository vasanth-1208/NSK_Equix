import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, XCircle, ArrowDownCircle } from 'lucide-react';

interface DropZoneProps {
  selectedAnswer: string | null;
  onRemoveAnswer: () => void;
  isSubmitted?: boolean;
  isCorrect?: boolean | null;
  selectedVisual?: React.ReactNode;
}

export const DropZone: React.FC<DropZoneProps> = ({
  selectedAnswer,
  onRemoveAnswer,
  isSubmitted = false,
  isCorrect = null,
  selectedVisual,
}) => {
  const { isOver, setNodeRef } = useDroppable({
    id: 'answer-dropzone',
  });

  let borderClasses = 'border-dashed border-slate-700 bg-slate-950/60';

  if (isSubmitted) {
    if (isCorrect === true) {
      borderClasses = 'border-solid border-accent-emerald bg-accent-emerald/10 shadow-glow-green';
    } else if (isCorrect === false) {
      borderClasses = 'border-solid border-accent-rose bg-accent-rose/10 shadow-glow-red animate-shake';
    }
  } else if (isOver) {
    borderClasses = 'border-solid border-brand-400 bg-brand-500/20 shadow-glow-blue scale-[1.02]';
  } else if (selectedAnswer) {
    borderClasses = 'border-solid border-brand-500/80 bg-brand-950/40 shadow-inner';
  }

  return (
    <div className="w-full my-6">
      <div className="flex items-center justify-between mb-2">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <span>Target Drop Zone</span>
          <span className="text-[10px] text-slate-500 font-normal">(Drag answer here or tap to remove)</span>
        </label>
        {selectedAnswer && !isSubmitted && (
          <button
            onClick={onRemoveAnswer}
            className="text-xs text-slate-400 hover:text-rose-400 transition-colors flex items-center gap-1 underline"
          >
            Clear Answer
          </button>
        )}
      </div>

      <div
        ref={setNodeRef}
        className={`relative min-h-[84px] w-full rounded-2xl border-2 p-3 sm:p-4 flex items-center justify-center transition-all duration-300 ${borderClasses}`}
      >
        <AnimatePresence mode="wait">
          {selectedAnswer ? (
            <motion.div
              key={selectedAnswer}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              onClick={!isSubmitted ? onRemoveAnswer : undefined}
              className={`w-full max-w-sm flex items-center justify-between px-5 py-3.5 rounded-xl border shadow-lg ${
                isSubmitted
                  ? isCorrect === true
                    ? 'bg-accent-emerald/20 border-accent-emerald text-accent-emerald'
                    : 'bg-accent-rose/20 border-accent-rose text-accent-rose'
                  : 'bg-gradient-to-r from-brand-600 to-brand-700 border-brand-400 text-white cursor-pointer hover:bg-brand-500 shadow-glow-blue'
              }`}
            >
              <div className="flex items-center gap-3">
                {isSubmitted && isCorrect === true && <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-accent-emerald" />}
                {isSubmitted && isCorrect === false && <XCircle className="w-5 h-5 flex-shrink-0 text-accent-rose" />}
                {selectedVisual || <span className="font-bold text-base sm:text-lg">{selectedAnswer}</span>}
              </div>

              {!isSubmitted && (
                <div
                  className="p-1 rounded-full bg-black/20 hover:bg-black/40 transition-colors"
                  title="Remove answer"
                >
                  <X className="w-4 h-4 text-white/80" />
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center text-center text-slate-500 py-2 gap-1"
            >
              <ArrowDownCircle className={`w-6 h-6 transition-transform duration-300 ${isOver ? 'text-brand-400 animate-bounce' : 'text-slate-600'}`} />
              <span className="text-sm font-medium text-slate-400">
                {isOver ? 'Release to place answer' : 'Drag an option here to select your answer'}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
