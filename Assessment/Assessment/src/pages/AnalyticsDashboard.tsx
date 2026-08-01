import React from 'react';
import { BarChart2, TrendingUp, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import { PlatformView } from '../types/question';

interface AnalyticsDashboardProps {
  onNavigate: (view: PlatformView) => void;
  onSelectAssessment: (assessmentId: string) => void;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({
  onNavigate,
  onSelectAssessment,
}) => {
  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
          <BarChart2 className="w-7 h-7 text-brand-400" />
          <span>EquiX Performance & Topic Analytics</span>
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Detailed topic mastery heatmaps, score progression trends, and targeted recommendations across all 5 assessment topics.
        </p>
      </div>

      {/* Top Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Overall Mathematics Mastery</span>
            <TrendingUp className="w-4 h-4 text-accent-emerald" />
          </div>
          <span className="text-3xl font-extrabold text-white">92%</span>
          <p className="text-xs text-accent-emerald font-medium">+8% increase across all modules</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Strongest Topic</span>
            <CheckCircle2 className="w-4 h-4 text-brand-400" />
          </div>
          <span className="text-2xl font-extrabold text-brand-300">Circles & Arc Geometry</span>
          <p className="text-xs text-slate-400 font-medium">95% Accuracy across 10 modules</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Next Recommended</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <span className="text-2xl font-extrabold text-amber-300">Probability Lab</span>
          <p className="text-xs text-amber-400/90 font-medium">10 Visual Practice Activities</p>
        </div>
      </div>

      {/* Topic Mastery Heatmap */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-5">
        <h3 className="font-bold text-base text-white">Topic Mastery Heatmap</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-slate-900/90 p-4 rounded-xl border border-emerald-500/40 space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-200">Circles</span>
              <span className="text-emerald-400">95%</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-400 h-full rounded-full" style={{ width: '95%' }} />
            </div>
          </div>

          <div className="bg-slate-900/90 p-4 rounded-xl border border-brand-500/40 space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-200">Measuring Separation</span>
              <span className="text-brand-400">92%</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-brand-400 h-full rounded-full" style={{ width: '92%' }} />
            </div>
          </div>

          <div className="bg-slate-900/90 p-4 rounded-xl border border-cyan-500/40 space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-200">Linear Algebra</span>
              <span className="text-cyan-400">88%</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-cyan-400 h-full rounded-full" style={{ width: '88%' }} />
            </div>
          </div>

          <div className="bg-slate-900/90 p-4 rounded-xl border border-purple-500/40 space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-200">Probability Lab</span>
              <span className="text-purple-400">86%</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-purple-400 h-full rounded-full" style={{ width: '86%' }} />
            </div>
          </div>

          <div className="bg-slate-900/90 p-4 rounded-xl border border-amber-500/40 space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-200">Pythagoras</span>
              <span className="text-amber-400">84%</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-amber-400 h-full rounded-full" style={{ width: '84%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Practice Recommendation CTA */}
      <div className="glass-card p-6 rounded-2xl border border-amber-500/40 bg-gradient-to-r from-slate-900 via-amber-950/20 to-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <h4 className="font-bold text-white text-base">Recommended Assessment: Probability Lab</h4>
          <p className="text-xs text-slate-400">
            Challenge yourself with 10 visual probability activities including spinners, dice, card decks, and traffic records.
          </p>
        </div>
        <button
          onClick={() => onSelectAssessment('assess-probability')}
          className="px-5 py-2.5 rounded-xl font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-glow-amber transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
        >
          <span>Start Probability Quiz</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
