import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Award, Zap, BookOpen, Flame, ArrowRight, CheckCircle2, Sparkles, Search } from 'lucide-react';
import { PlatformView } from '../types/question';
import { ASSESSMENTS } from '../data/assessments';

interface StudentDashboardProps {
  onNavigate: (view: PlatformView) => void;
  onSelectAssessment: (assessmentId: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ onNavigate, onSelectAssessment }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const primaryCourses = ASSESSMENTS.slice(0, 6);
  const secondaryCourses = ASSESSMENTS.slice(6);

  const filteredPrimary = primaryCourses.filter(c =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.topic.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredSecondary = secondaryCourses.filter(c =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.topic.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Greeting Panel */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden bg-gradient-to-r from-slate-900 via-brand-950/40 to-slate-900">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-brand-500/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-brand-400" />
              EquiX Assessment Platform
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Interactive Mathematics Assessments
            </h1>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Solve interactive math challenges without page scrolling. Explore Linear Algebra, Separation, Probability, Circles, Pythagoras, Coordinate Geometry, and 24+ additional topics.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => onSelectAssessment(primaryCourses[0].id)}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl font-bold bg-gradient-to-r from-brand-600 via-accent-cyan to-brand-500 hover:from-brand-500 hover:to-cyan-400 text-white shadow-glow-blue transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Launch Assessment</span>
            </button>
            <button
              onClick={() => onNavigate('assessments')}
              className="w-full sm:w-auto px-5 py-3.5 rounded-2xl font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>View All 30+ Courses</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Search & Metrics Row */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full sm:w-auto flex-1">
          {[
            [Flame, 'Streak', '12 Days 🔥', 'text-amber-400'],
            [Award, 'XP', '2,450 XP', 'text-brand-400'],
            [CheckCircle2, 'Done', '24 Completed', 'text-emerald-400'],
            [BookOpen, 'Score', '94% Avg', 'text-purple-400'],
          ].map(([Icon, label, val, col]) => {
            const StatIcon = Icon as typeof Flame;
            return (
              <div key={label as string} className="glass-card rounded-2xl p-3 border border-slate-800 flex items-center gap-2.5 bg-slate-900/90">
                <div className={`p-2 rounded-xl bg-slate-950 ${col as string}`}>
                  <StatIcon className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">{label as string}</span>
                  <span className="text-sm font-bold text-white">{val as string}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700/80 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
          />
        </div>
      </div>

      {/* SECTION 1: PRIMARY FEATURED MODULES */}
      <div className="space-y-4">
        <div className="border-b border-slate-800 pb-3">
          <h2 className="text-lg font-extrabold text-white flex items-center gap-2 uppercase tracking-wider">
            <Sparkles className="w-5 h-5 text-brand-400" />
            <span>PRIMARY MODULES</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPrimary.map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4 flex flex-col justify-between hover:border-brand-500/50 transition-all shadow-lg bg-slate-900/90"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-500/10 text-brand-300 border border-brand-500/20">
                    Featured Module {idx + 1}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                    {course.difficulty}
                  </span>
                </div>

                <h3 className="font-extrabold text-base text-white">{course.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">{course.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-semibold">
                  {course.questionCount} Qs • {course.durationMinutes} Min
                </span>
                <button
                  onClick={() => onSelectAssessment(course.id)}
                  className="px-4 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-brand-600 to-accent-cyan hover:from-brand-500 hover:to-cyan-400 text-white shadow-glow-blue transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Start Quiz</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* SECTION 2: ADDITIONAL MATHEMATICS TOPICS */}
      <div className="space-y-4 pt-4">
        <div className="border-b border-slate-800 pb-3">
          <h2 className="text-lg font-extrabold text-white flex items-center gap-2 uppercase tracking-wider">
            <BookOpen className="w-5 h-5 text-accent-cyan" />
            <span>ADDITIONAL MATHEMATICS COURSES</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSecondary.slice(0, 12).map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.02 }}
              className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4 flex flex-col justify-between hover:border-slate-700 transition-all shadow-lg bg-slate-900/90"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {course.category || course.topic}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                    {course.difficulty}
                  </span>
                </div>

                <h3 className="font-bold text-base text-white">{course.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">{course.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-semibold">
                  {course.questionCount} Qs • {course.durationMinutes} Min
                </span>
                <button
                  onClick={() => onSelectAssessment(course.id)}
                  className="px-4 py-1.5 rounded-xl text-xs font-bold bg-brand-600 hover:bg-brand-500 text-white shadow-glow-blue transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Start Quiz</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
