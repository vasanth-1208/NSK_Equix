import React from 'react';
import { Check, Lock, ChevronRight } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

export const LessonTracker = ({ 
  lessons, 
  activeLessonIndex, 
  setActiveLessonIndex, 
  completedLessons = [] 
}) => {
  return (
    <div className="w-full bg-white/80 backdrop-blur-md border-b border-slate-200 py-3 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto no-scrollbar space-x-3">
        {lessons.map((lesson, idx) => {
          const isActive = idx === activeLessonIndex;
          const isCompleted = completedLessons.includes(idx);
          const isLocked = idx > 0 && !completedLessons.includes(idx - 1) && !isCompleted && !isActive;

          return (
            <div key={idx} className="flex items-center space-x-2 shrink-0">
              <button
                onClick={() => {
                  if (!isLocked) {
                    setActiveLessonIndex(idx);
                    audioSynth.playClick();
                  }
                }}
                disabled={isLocked}
                className={`group flex items-center space-x-2 px-3.5 py-2 rounded-2xl text-xs font-bold transition-all duration-200 ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20 scale-[1.02]'
                    : isCompleted
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                    : isLocked
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed opacity-60'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-brand-600'
                }`}
              >
                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${
                  isActive
                    ? 'bg-white text-brand-600'
                    : isCompleted
                    ? 'bg-emerald-600 text-white'
                    : isLocked
                    ? 'bg-slate-300 text-slate-500'
                    : 'bg-slate-200 text-slate-700'
                }`}>
                  {isCompleted ? <Check className="w-3 h-3 stroke-[3]" /> : isLocked ? <Lock className="w-3 h-3" /> : idx + 1}
                </div>
                
                <span className="whitespace-nowrap">{lesson.title}</span>
              </button>

              {idx < lessons.length - 1 && (
                <ChevronRight className="w-4 h-4 text-slate-300 shrink-0" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LessonTracker;
