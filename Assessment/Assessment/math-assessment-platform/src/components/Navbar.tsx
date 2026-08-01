import React from 'react';
import { Sparkles, User, LayoutDashboard, FileSpreadsheet, BarChart2 } from 'lucide-react';
import { Timer } from './Timer';
import { PlatformView } from '../types/question';

interface NavbarProps {
  currentView: PlatformView;
  onNavigate: (view: PlatformView) => void;
  formattedTime?: string;
  secondsLeft?: number;
  isTimerRunning?: boolean;
  onPauseToggle?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  formattedTime,
  secondsLeft,
  isTimerRunning = false,
  onPauseToggle,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-4 sm:px-6 py-3 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('dashboard')}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-accent-cyan flex items-center justify-center shadow-glow-blue">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                EquiX
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-400 border border-brand-500/30 hidden sm:inline-block">
                Platform
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              Mathematics Learning & Assessment
            </p>
          </div>
        </div>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => onNavigate('dashboard')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${currentView === 'dashboard'
                ? 'bg-brand-600 text-white shadow-glow-blue'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => onNavigate('assessments')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${currentView === 'assessments' || currentView === 'quiz' || currentView === 'result'
                ? 'bg-brand-600 text-white shadow-glow-blue'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Assessments</span>
          </button>

          <button
            onClick={() => onNavigate('analytics')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${currentView === 'analytics'
                ? 'bg-brand-600 text-white shadow-glow-blue'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            <span>Analytics</span>
          </button>
        </nav>

        {/* Center Timer (if in quiz view) */}
        {currentView === 'quiz' && formattedTime !== undefined && secondsLeft !== undefined && onPauseToggle && (
          <div className="flex items-center">
            <Timer
              formattedTime={formattedTime}
              secondsLeft={secondsLeft}
              isRunning={isTimerRunning}
              onPauseToggle={onPauseToggle}
            />
          </div>
        )}

        {/* Student Profile */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-xs font-semibold text-slate-200">Alex Rivers</span>
            <span className="text-[10px] text-accent-emerald font-medium">Grade 10 • Advanced Math</span>
          </div>
          <div className="relative cursor-pointer" onClick={() => onNavigate('dashboard')}>
            <div className="w-9 h-9 rounded-full bg-slate-800 border-2 border-brand-500/60 p-0.5 overflow-hidden shadow-inner flex items-center justify-center">
              <User className="w-5 h-5 text-brand-400" />
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-accent-emerald ring-2 ring-slate-900" />
          </div>
        </div>
      </div>
    </header>
  );
};
