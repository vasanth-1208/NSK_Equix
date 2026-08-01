import React from 'react';
import { motion } from 'framer-motion';
import { Play, Award, Zap, BookOpen, Flame, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PlatformView } from '../types/question';
import { ASSESSMENTS } from '../data/assessments';

interface StudentDashboardProps {
  onNavigate: (view: PlatformView) => void;
  onSelectAssessment: (assessmentId: string) => void;
}

const badgeStyles = [
  'bg-brand-500/20 text-brand-300 border-brand-500/30',
  'bg-accent-purple/20 text-accent-purple border-accent-purple/30',
  'bg-accent-emerald/20 text-accent-emerald border-accent-emerald/30',
];

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ onNavigate, onSelectAssessment }) => (
  <div className="space-y-8 pb-12">
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden bg-gradient-to-r from-slate-900 via-brand-950/40 to-slate-900">
      <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-brand-500/10 blur-3xl pointer-events-none" />
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 text-xs font-bold uppercase tracking-wider"><Zap className="w-3.5 h-3.5" />Welcome Back, Alex!</div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">Ready to Master Mathematics Today?</h1>
          <p className="text-slate-400 text-sm sm:text-base">Test your skills with fresh drag-and-drop assessments and track your topic mastery.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <button onClick={() => onSelectAssessment(ASSESSMENTS[0].id)} className="w-full sm:w-auto px-6 py-3.5 rounded-2xl font-bold bg-gradient-to-r from-brand-600 to-accent-cyan hover:from-brand-500 hover:to-cyan-400 text-white shadow-glow-blue transition-all flex items-center justify-center gap-2"><Play className="w-4 h-4 fill-current" />Quick Start Random Quiz</button>
          <button onClick={() => onNavigate('assessments')} className="w-full sm:w-auto px-5 py-3.5 rounded-2xl font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition-all flex items-center justify-center gap-2">View All Exams<ArrowRight className="w-4 h-4" /></button>
        </div>
      </div>
    </motion.div>
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {[[Flame, 'Day Streak', '7 Days 🔥', 'text-amber-400'], [Award, 'Total XP', '1,450 XP', 'text-brand-400'], [CheckCircle2, 'Assessments', '12 Completed', 'text-accent-emerald'], [BookOpen, 'Mastery Score', '88% Avg', 'text-accent-purple']].map(([Icon, label, value, color]) => { const StatIcon = Icon as typeof Flame; return <div key={label as string} className="glass-card rounded-2xl p-4 border border-slate-800 flex items-center gap-3"><div className={`p-3 rounded-xl bg-slate-900 ${color as string}`}><StatIcon className="w-5 h-5" /></div><div><span className="text-xs text-slate-400 font-semibold block">{label as string}</span><span className="text-xl font-bold text-white">{value as string}</span></div></div>; })}
    </div>
    <div className="space-y-4">
      <div className="flex items-center justify-between"><h2 className="text-lg font-bold text-white flex items-center gap-2"><BookOpen className="w-5 h-5 text-brand-400" />Enrolled Mathematics Modules</h2><button onClick={() => onNavigate('assessments')} className="text-xs font-semibold text-brand-400 hover:text-brand-300 flex items-center gap-1">See All<ArrowRight className="w-3.5 h-3.5" /></button></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {ASSESSMENTS.map((assessment, index) => <div key={assessment.id} className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4 flex flex-col justify-between hover:border-brand-500/50 transition-all"><div className="space-y-2"><span className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border ${badgeStyles[index]}`}>{assessment.topic}</span><h3 className="font-bold text-base text-white">{assessment.title}</h3><p className="text-xs text-slate-400">{assessment.description}</p></div><div className="pt-3 border-t border-slate-800 flex items-center justify-between"><span className="text-xs text-slate-400 font-medium">{assessment.questionCount} Questions • {assessment.durationMinutes} Min</span><button onClick={() => onSelectAssessment(assessment.id)} className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-brand-600 hover:bg-brand-500 text-white shadow-glow-blue transition-all">Start Quiz</button></div></div>)}
      </div>
    </div>
  </div>
);
