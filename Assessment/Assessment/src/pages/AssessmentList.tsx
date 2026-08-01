import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, HelpCircle, Search, Filter, Sparkles, BookOpen } from 'lucide-react';
import { ASSESSMENTS } from '../data/assessments';

interface AssessmentListProps {
  onSelectAssessment: (assessmentId: string) => void;
}

export const AssessmentList: React.FC<AssessmentListProps> = ({ onSelectAssessment }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  const primaryCourses = ASSESSMENTS.slice(0, 6);
  const secondaryCourses = ASSESSMENTS.slice(6);

  const algebraCourses = secondaryCourses.filter(c => c.category === 'Algebra');
  const geometryCourses = secondaryCourses.filter(c => c.category === 'Geometry & Measurement');
  const probCourses = secondaryCourses.filter(c => c.category === 'Statistics & Probability');
  const numberCourses = secondaryCourses.filter(c => c.category === 'Arithmetic & Foundations' || c.category === 'Foundational Math');
  const advancedCourses = secondaryCourses.filter(c => c.category === 'Advanced Math' || c.category === 'Applied Math');

  const filterCourse = (c: any) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty = selectedDifficulty === 'all' || c.difficulty === selectedDifficulty;
    return matchesSearch && matchesDifficulty;
  };

  const renderGridSection = (title: string, icon: React.ReactNode, list: any[]) => {
    const filtered = list.filter(filterCourse);
    if (filtered.length === 0) return null;

    return (
      <div className="space-y-4 pt-4">
        <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-white flex items-center gap-2 uppercase tracking-wider">
            {icon}
            <span>{title}</span>
          </h2>
          <span className="text-xs text-slate-400 font-mono font-bold">{filtered.length} Courses</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(idx * 0.02, 0.3) }}
              className="glass-card rounded-2xl p-5 border border-slate-800 flex flex-col justify-between space-y-4 transition-all shadow-lg bg-slate-900/90 hover:border-brand-500/50"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-800 text-brand-300 border border-slate-700">
                    {item.topic}
                  </span>

                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 uppercase border border-slate-700">
                    {item.difficulty}
                  </span>
                </div>

                <h3 className="font-bold text-base text-white">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">{item.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-slate-400 font-semibold">
                  <div className="flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5 text-brand-400" />
                    <span>{item.questionCount} Qs</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-accent-cyan" />
                    <span>{item.durationMinutes} Min</span>
                  </div>
                </div>

                <button
                  onClick={() => onSelectAssessment(item.id)}
                  className="px-4 py-1.5 rounded-xl text-xs font-extrabold bg-brand-600 hover:bg-brand-500 text-white shadow-glow-blue transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Start Quiz</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Full EquiX Mathematics Catalog
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Mathematics Course Catalog
          </h1>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 glass-card p-4 rounded-2xl border border-slate-800">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search math courses (e.g. Linear Algebra, Probability)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
          />
        </div>

        <div className="flex items-center gap-3">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
          >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
      </div>

      {/* Categorized Sections */}
      {renderGridSection('PRIMARY FEATURED MODULES', <Sparkles className="w-5 h-5 text-brand-400" />, primaryCourses)}
      {renderGridSection('ALGEBRA', <BookOpen className="w-5 h-5 text-brand-400" />, algebraCourses)}
      {renderGridSection('GEOMETRY & MEASUREMENT', <BookOpen className="w-5 h-5 text-cyan-400" />, geometryCourses)}
      {renderGridSection('PROBABILITY & STATISTICS', <BookOpen className="w-5 h-5 text-amber-400" />, probCourses)}
      {renderGridSection('NUMBER SYSTEMS & ARITHMETIC', <BookOpen className="w-5 h-5 text-emerald-400" />, numberCourses)}
      {renderGridSection('ADVANCED & APPLIED MATHEMATICS', <BookOpen className="w-5 h-5 text-purple-400" />, advancedCourses)}
    </div>
  );
};
