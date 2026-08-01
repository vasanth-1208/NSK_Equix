import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { motion } from 'framer-motion';
import { GripVertical } from 'lucide-react';

interface DragDropOptionProps {
  optionText: string;
  isPlaced?: boolean;
  isDisabled?: boolean;
  visual?: React.ReactNode;
}

export const DragDropOption: React.FC<DragDropOptionProps> = ({
  optionText,
  isPlaced = false,
  isDisabled = false,
  visual,
}) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: optionText,
    disabled: isDisabled || isPlaced,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`touch-none select-none cursor-grab active:cursor-grabbing focus:outline-none ${
        isPlaced ? 'opacity-40 cursor-not-allowed pointer-events-none' : ''
      }`}
    >
      <motion.div
        whileHover={!isDisabled && !isPlaced ? { scale: 1.03, y: -2 } : {}}
        whileTap={!isDisabled && !isPlaced ? { scale: 0.97 } : {}}
        className={`relative flex items-center gap-3 px-4 py-3.5 rounded-xl border transition-all duration-200 ${
          isDragging
            ? 'z-50 bg-brand-600/90 border-brand-400 text-white shadow-glow-blue scale-105'
            : isPlaced
            ? 'bg-slate-900/50 border-slate-800 text-slate-500'
            : 'bg-slate-900/90 hover:bg-slate-800/90 border-slate-700/80 hover:border-brand-500/50 text-slate-100 shadow-md'
        }`}
      >
        <GripVertical className="w-4 h-4 text-slate-500 flex-shrink-0" />
        {visual || <span className="font-semibold text-sm sm:text-base tracking-wide text-slate-100">{optionText}</span>}
      </motion.div>
    </div>
  );
};
