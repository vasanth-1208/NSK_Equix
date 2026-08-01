import React, { useState, useEffect } from 'react';
import { Award, Clock, Volume2, VolumeX, RotateCcw, CheckCircle2, Sparkles, Star } from 'lucide-react';

export function Header({
  totalXp,
  totalStars,
  answeredCount,
  totalQuestions,
  onReset,
  soundEnabled,
  setSoundEnabled,
  questions,
  answeredStates,
  selectedTopic,
  onTopicChange
}) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const progressPct = Math.round((answeredCount / totalQuestions) * 100);

  const scrollToQuestion = (id) => {
    const el = document.getElementById(`question-card-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-blue-100 px-4 py-3 shadow-md transition-all">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Logo & Topic Switcher */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 via-blue-600 to-cyan-500 flex items-center justify-center text-white font-extrabold text-xl shadow-lg shadow-blue-500/30">
            Eq
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-lg text-slate-900 tracking-tight">EquiX Assessment</h1>

              {/* Topic Selector Pill */}
              <select
                value={selectedTopic}
                onChange={(e) => onTopicChange(e.target.value)}
                className="bg-blue-100 text-blue-900 font-extrabold text-xs px-2.5 py-1 rounded-xl border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer shadow-sm"
              >
                <option value="linearAlgebra">Linear Algebra</option>
                <option value="measuringSeparation">📍 Measuring Separation</option>
              </select>
            </div>
            <p className="text-xs text-slate-500 font-medium">Interactive Conceptual Mastery Engine</p>
          </div>
        </div>

        {/* Question Jump Pills */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-full border border-slate-200">
          {questions.map((q) => {
            const isDone = answeredStates[q.id]?.isCorrect;
            const isAttempted = answeredStates[q.id]?.attempted;
            return (
              <button
                key={q.id}
                onClick={() => scrollToQuestion(q.id)}
                className={`w-7 h-7 rounded-full text-xs font-bold transition-all flex items-center justify-center ${
                  isDone
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : isAttempted
                    ? 'bg-amber-400 text-white'
                    : 'bg-white text-slate-600 hover:bg-blue-50 hover:text-blue-600 border border-slate-200'
                }`}
                title={`Jump to Question ${q.id}`}
              >
                {q.id}
              </button>
            );
          })}
        </div>

        {/* Stats & Quick Actions */}
        <div className="flex items-center gap-3 text-sm font-semibold">
          {/* XP Pill */}
          <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 shadow-sm text-xs">
            <Award className="w-4 h-4 text-amber-500" />
            <span>{totalXp} XP</span>
          </div>

          {/* Stars Pill */}
          <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-yellow-50 border border-yellow-200 text-yellow-900 shadow-sm text-xs">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-400" />
            <span>{totalStars} ⭐</span>
          </div>

          {/* Progress Tracker */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-xs">
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
            <span>{answeredCount} / {totalQuestions}</span>
          </div>

          {/* Time Elapsed */}
          <div className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 text-xs">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span className="font-mono">{formatTime(elapsedSeconds)}</span>
          </div>

          {/* Audio & Reset Buttons */}
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors"
            title={soundEnabled ? "Mute sound" : "Enable sound"}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-blue-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>

          <button
            onClick={onReset}
            className="p-2 rounded-xl border border-slate-200 hover:bg-rose-50 hover:border-rose-200 text-slate-600 hover:text-rose-600 transition-colors"
            title="Reset Assessment"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
