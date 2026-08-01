import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { seedUserProgress, subscribeUserProgress } from '../utils/userProgress';

interface NavbarProps {
}

export const Navbar: React.FC<NavbarProps> = ({
}) => {
  const [progress, setProgress] = React.useState(() => seedUserProgress());

  React.useEffect(() => {
    return subscribeUserProgress(() => {
      setProgress(seedUserProgress());
    });
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-[#f4f6fb] px-4 sm:px-6 py-3.5 shadow-[0_1px_0_rgba(15,23,42,0.03)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="flex items-center gap-3 sm:gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-[2px] border border-slate-100 bg-white shadow-sm">
            <img src="/equix-logo.png" alt="EquiX Logo" className="h-10 w-10 object-contain" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2.5">
              <span className="font-extrabold text-[1.55rem] tracking-tight text-[#1e3a8a]">
                EquiX
              </span>
              <span className="hidden sm:inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.28em] text-blue-600 shadow-[0_1px_0_rgba(59,130,246,0.08)]">
                Assessment
              </span>
            </div>
            <p className="text-[13px] font-medium text-slate-500">
              Mathematics Learning & Assessment System
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden md:flex items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-[#f8fbff] px-4 py-2 text-sm font-semibold text-slate-700 shadow-[0_1px_0_rgba(15,23,42,0.03)]">
              <span className="text-orange-500">⚡</span>
              <span>{progress.streakDays} day streak</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-[0_1px_0_rgba(15,23,42,0.03)]">
              <span className="text-blue-600">✦</span>
              <span>{progress.xp.toLocaleString()} XP</span>
            </div>
          </div>

          <button
            onClick={() => window.top?.location.assign('/dashboard')}
            className="inline-flex h-11 items-center gap-2 rounded-[14px] border border-slate-200 bg-white px-4 sm:px-5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-blue-200 hover:text-blue-700"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back to home</span>
          </button>
        </div>
      </div>
    </header>
  );
};
