import React from 'react';
import { Award, Zap, Clock, CheckCircle2, AlertTriangle, BookOpen, RotateCcw, Trophy, Sparkles, ShieldCheck, Star } from 'lucide-react';

export function ScoreSummary({
  answeredStates,
  questions,
  totalXp,
  totalStars,
  onReset,
  selectedTopic
}) {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let attemptedCount = 0;

  questions.forEach(q => {
    const st = answeredStates[q.id];
    if (st?.attempted) attemptedCount++;
    if (st?.isCorrect) correctCount++;
  });

  const accuracyPct = Math.round((correctCount / totalQuestions) * 100);

  // Categories depending on topic
  const masteryCategories = selectedTopic === 'measuringSeparation'
    ? [
        { key: 'distanceCalculation', name: '1D & 2D Distance Calculation', qIds: [1, 6] },
        { key: 'unitsAndFormulas', name: 'Units & Separation Formulas', qIds: [2, 5] },
        { key: 'coordinatePlotting', name: 'Coordinate Plane Measurement', qIds: [3] },
        { key: 'algebraicTerminology', name: 'Variables & Constants', qIds: [4] },
        { key: 'shapeMeasurement', name: 'Area & Perimeter Builders', qIds: [7] },
        { key: 'volumeSimulation', name: '3D Volume & Capacity', qIds: [8] },
        { key: 'realWorldNavigation', name: 'City Route Pathfinding', qIds: [9] },
        { key: 'megaMission', name: 'Robot Mega Mission', qIds: [10] }
      ]
    : [
        { key: 'algebraicSimplification', name: 'Algebraic Simplification', qIds: [1, 4, 9] },
        { key: 'slopeInterceptProperties', name: 'Slope & Intercept Relations', qIds: [2, 5] },
        { key: 'graphPlotting', name: 'Graph Plotting & Coordinates', qIds: [3, 7] },
        { key: 'equationBalance', name: 'Equation Isolation & Balance', qIds: [6] },
        { key: 'inequalities', name: 'Linear Inequalities', qIds: [8] },
        { key: 'realWorldApplications', name: 'Real-World Modeling', qIds: [10] }
      ];

  const masteryResults = masteryCategories.map(cat => {
    let catCorrect = 0;
    cat.qIds.forEach(id => {
      if (answeredStates[id]?.isCorrect) catCorrect++;
    });
    const pct = Math.round((catCorrect / cat.qIds.length) * 100);
    return { ...cat, pct, total: cat.qIds.length, correct: catCorrect };
  });

  const strengths = masteryResults.filter(m => m.pct >= 80);
  const weakAreas = masteryResults.filter(m => m.pct < 80);

  const badgeTitle = selectedTopic === 'measuringSeparation' ? 'Separation Master 📍' : 'Linear Master 🎖️';
  const topicTitle = selectedTopic === 'measuringSeparation' ? 'Measuring Separation' : 'Linear Algebra';

  return (
    <div id="assessment-summary" className="glass-card p-6 md:p-10 my-10 border-2 border-blue-400 ring-4 ring-blue-500/10 shadow-2xl relative overflow-hidden animate-fade-in">
      {/* Decorative Background Accents */}
      <div className="absolute -right-10 -top-10 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute -left-10 -bottom-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl" />

      {/* Header Banner */}
      <div className="flex flex-col items-center text-center gap-3 pb-8 border-b border-slate-200/80">
        <div className="relative">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-blue-700 via-blue-600 to-cyan-400 flex items-center justify-center text-white shadow-xl shadow-blue-500/30 animate-float">
            <Trophy className="w-10 h-10 text-amber-300" />
          </div>
          <span className="absolute -bottom-2 -right-2 bg-amber-400 text-amber-950 p-1.5 rounded-full shadow-md">
            <Sparkles className="w-4 h-4" />
          </span>
        </div>

        <div>
          <span className="badge badge-purple mb-2">Assessment Completed</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            {topicTitle} Mastery Results
          </h2>
          <p className="text-slate-500 text-sm mt-1 max-w-md mx-auto">
            Great effort! Here is your interactive conceptual performance breakdown.
          </p>
        </div>
      </div>

      {/* Stat Metric Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 p-4 rounded-2xl border border-blue-200 flex flex-col items-center text-center">
          <Award className="w-6 h-6 text-blue-600 mb-1" />
          <span className="text-xs font-extrabold uppercase text-blue-600 tracking-wider">XP Earned</span>
          <span className="text-2xl md:text-3xl font-extrabold text-blue-900 font-mono mt-1">{totalXp} XP</span>
        </div>

        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100/50 p-4 rounded-2xl border border-yellow-200 flex flex-col items-center text-center">
          <Star className="w-6 h-6 text-yellow-500 fill-yellow-400 mb-1" />
          <span className="text-xs font-extrabold uppercase text-yellow-700 tracking-wider">Stars Earned</span>
          <span className="text-2xl md:text-3xl font-extrabold text-yellow-950 font-mono mt-1">{totalStars} ⭐</span>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 p-4 rounded-2xl border border-emerald-200 flex flex-col items-center text-center">
          <Zap className="w-6 h-6 text-emerald-600 mb-1" />
          <span className="text-xs font-extrabold uppercase text-emerald-600 tracking-wider">Accuracy</span>
          <span className="text-2xl md:text-3xl font-extrabold text-emerald-900 font-mono mt-1">{accuracyPct}%</span>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 p-4 rounded-2xl border border-amber-200 flex flex-col items-center text-center">
          <ShieldCheck className="w-6 h-6 text-amber-600 mb-1" />
          <span className="text-xs font-extrabold uppercase text-amber-600 tracking-wider">Badge Unlocked</span>
          <span className="text-xs font-bold text-amber-900 mt-2 bg-amber-200/60 px-2 py-1 rounded-md">
            {badgeTitle}
          </span>
        </div>
      </div>

      {/* Concept Mastery Breakdown */}
      <div className="my-8 bg-slate-50 p-6 rounded-2xl border border-slate-200">
        <h3 className="text-base font-extrabold text-slate-800 mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-blue-600" />
          Concept Mastery Breakdown
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {masteryResults.map((m) => (
            <div key={m.key} className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
                <span>{m.name}</span>
                <span className="font-mono text-blue-600">{m.pct}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    m.pct >= 80 ? 'bg-emerald-500' : m.pct >= 50 ? 'bg-amber-400' : 'bg-rose-400'
                  }`}
                  style={{ width: `${m.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strengths & Weak Areas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
        {/* Strengths */}
        <div className="bg-emerald-50/60 p-5 rounded-2xl border border-emerald-200">
          <h4 className="text-sm font-extrabold text-emerald-950 flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Demonstrated Strengths
          </h4>
          {strengths.length > 0 ? (
            <ul className="space-y-1.5 text-xs text-emerald-900 font-medium">
              {strengths.map(s => (
                <li key={s.key} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {s.name} ({s.pct}%)
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-emerald-700 italic">Keep practicing to build topic strengths!</p>
          )}
        </div>

        {/* Weak Areas & Suggested Revision */}
        <div className="bg-amber-50/60 p-5 rounded-2xl border border-amber-200">
          <h4 className="text-sm font-extrabold text-amber-950 flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            Suggested Revision Areas
          </h4>
          {weakAreas.length > 0 ? (
            <ul className="space-y-1.5 text-xs text-amber-900 font-medium">
              {weakAreas.map(w => (
                <li key={w.key} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  Review: {w.name}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-emerald-700 font-bold">Outstanding! You mastered all concepts in this topic!</p>
          )}
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-slate-200/80">
        <button
          onClick={onReset}
          className="btn-primary w-full sm:w-auto justify-center"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Retake Assessment</span>
        </button>
      </div>
    </div>
  );
}
