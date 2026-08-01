import React from 'react';
import { BarChart3 } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const completionTrends = [
  { month: 'May', completion: 68 },
  { month: 'Jun', completion: 78 },
  { month: 'Jul', completion: 88.5 },
];

const difficultTopics = [
  { topic: 'Eigenvalue Diagonalization', failRate: 26, attempts: 420 },
  { topic: 'Integration by Parts', failRate: 22, attempts: 510 },
  { topic: 'Multivariable Optimization', failRate: 18, attempts: 380 },
  { topic: 'Vector Cross Product', failRate: 14, attempts: 640 },
];

const attemptStats = [
  { day: 'Mon', attempts: 450, successRate: 92 },
  { day: 'Tue', attempts: 620, successRate: 89 },
  { day: 'Wed', attempts: 780, successRate: 94 },
  { day: 'Thu', attempts: 910, successRate: 91 },
  { day: 'Fri', attempts: 840, successRate: 93 },
];

export const GradeAnalytics: React.FC = () => {
  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <BarChart3 className="w-6 h-6 text-blue-600" /> EquiX Analytics Dashboard
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
            Real-time metric visualization across student completion velocity, question attempt success rates, and topic difficulty heatmaps.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-4 rounded-[12.5px] white-card">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Students</span>
          <p className="text-2xl font-black text-slate-900 mt-1">24</p>
        </div>
        <div className="p-4 rounded-[12.5px] white-card">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Courses</span>
          <p className="text-2xl font-black text-blue-600 mt-1">2</p>
        </div>
        <div className="p-4 rounded-[12.5px] white-card">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Active Students</span>
          <p className="text-2xl font-black text-emerald-600 mt-1">18</p>
        </div>
        <div className="p-4 rounded-[12.5px] white-card">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Datasets</span>
          <p className="text-2xl font-black text-sky-600 mt-1">2</p>
        </div>
        <div className="p-4 rounded-[12.5px] white-card">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Avg Completion</span>
          <p className="text-2xl font-black text-blue-600 mt-1">88.5%</p>
        </div>
        <div className="p-4 rounded-[12.5px] white-card">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Average Score</span>
          <p className="text-2xl font-black text-emerald-600 mt-1">92.4%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-[12.5px] white-card space-y-4">
          <h3 className="text-base font-bold text-slate-900">Course Completion Trends</h3>
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={completionTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="completion" stroke="#2563eb" fill="#dbeafe" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-6 rounded-[12.5px] white-card space-y-4">
          <h3 className="text-base font-bold text-slate-900">Question Attempt Volume</h3>
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attemptStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px' }} />
                <Bar dataKey="attempts" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-[12.5px] white-card space-y-4">
        <h3 className="text-base font-bold text-slate-900">Most Difficult Topics & Failure Rate</h3>
        <div className="space-y-3">
          {difficultTopics.map((item) => (
            <div key={item.topic} className="p-3.5 bg-slate-50 rounded-[12.5px] border border-slate-200 space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-900">{item.topic}</span>
                <span className="text-sky-600 font-bold">Fail Rate: {item.failRate}% ({item.attempts} attempts)</span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-sky-500 rounded-full" style={{ width: `${item.failRate * 3}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};



