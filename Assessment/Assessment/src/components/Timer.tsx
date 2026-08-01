import React from 'react';
import { Clock, Pause, Play } from 'lucide-react';

interface TimerProps {
  formattedTime: string;
  secondsLeft: number;
  isRunning: boolean;
  onPauseToggle: () => void;
}

export const Timer: React.FC<TimerProps> = ({
  formattedTime,
  secondsLeft,
  isRunning,
  onPauseToggle,
}) => {
  const isWarning = secondsLeft <= 60;
  const isCritical = secondsLeft <= 20;

  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 ${
      isCritical
        ? 'bg-rose-950/60 border-rose-500/80 text-rose-300 shadow-glow-red animate-pulse'
        : isWarning
        ? 'bg-amber-950/50 border-amber-500/60 text-amber-300'
        : 'bg-slate-900/80 border-slate-700/60 text-brand-300'
    }`}>
      <Clock className={`w-4 h-4 ${isCritical ? 'animate-spin' : ''}`} />
      <span className="font-mono text-sm sm:text-base font-bold tracking-wider">
        {formattedTime}
      </span>
      <button
        onClick={onPauseToggle}
        className="p-1 hover:bg-slate-800 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/50"
        title={isRunning ? 'Pause Timer' : 'Resume Timer'}
        aria-label={isRunning ? 'Pause Timer' : 'Resume Timer'}
      >
        {isRunning ? <Pause className="w-3.5 h-3.5 text-slate-400 hover:text-white" /> : <Play className="w-3.5 h-3.5 text-brand-400 hover:text-white" />}
      </button>
    </div>
  );
};
