import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  BookOpen,
  UserCheck,
  Database,
  Award,
  TrendingUp,
  ArrowUpRight
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import type { Course, Student, QuestionDataset } from '../types';

interface DashboardHomeProps {
  courses: Course[];
  students: Student[];
  datasets: QuestionDataset[];
}

const completionTrends = [
  { month: 'Jan', completion: 62 },
  { month: 'Feb', completion: 70 },
  { month: 'Mar', completion: 76 },
  { month: 'Apr', completion: 82 },
  { month: 'May', completion: 85 },
  { month: 'Jun', completion: 88 },
  { month: 'Jul', completion: 92 },
];

const questionAttemptStats = [
  { day: 'Mon', attempts: 450, successRate: 92 },
  { day: 'Tue', attempts: 620, successRate: 89 },
  { day: 'Wed', attempts: 780, successRate: 94 },
  { day: 'Thu', attempts: 910, successRate: 91 },
  { day: 'Fri', attempts: 840, successRate: 93 },
];

export const DashboardHome: React.FC<DashboardHomeProps> = ({ courses, students, datasets }) => {
  const totalStudents = students.length;
  const totalCourses = courses.length;
  const activeStudents = students.filter(s => s.completionPercentage > 30).length;
  const totalDatasets = datasets.length;
  const averageCompletion = (students.reduce((acc, s) => acc + s.completionPercentage, 0) / (totalStudents || 1)).toFixed(1);
  const averageScore = (students.reduce((acc, s) => acc + s.averageScore, 0) / (totalStudents || 1)).toFixed(1);

  const kpiCards = [
    { title: 'Total Students', value: totalStudents, change: '+18% growth', icon: Users, color: 'bg-blue-50 text-[#2563EB] border-blue-100' },
    { title: 'Total Courses', value: totalCourses, change: 'Active Courses', icon: BookOpen, color: 'bg-blue-50 text-[#2563EB] border-blue-100' },
    { title: 'Active Students', value: activeStudents, change: '92% active today', icon: UserCheck, color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
    { title: 'Question Datasets', value: totalDatasets, change: 'Available datasets', icon: Database, color: 'bg-sky-50 text-sky-600 border-sky-100' },
    { title: 'Avg Completion', value: `${averageCompletion}%`, change: '+5.4% velocity', icon: TrendingUp, color: 'bg-blue-50 text-[#2563EB] border-blue-100' },
    { title: 'Average Score', value: `${averageScore}%`, change: '+3.2% vs last term', icon: Award, color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
  ];

  return (
    <div className="space-y-6 pb-12 w-full max-w-full">
      {/* KPI Cards Grid - Full Viewport Fluid Width */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4 w-full">
        {kpiCards.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              className="p-5 rounded-[12.5px] white-card transition-all duration-200 hover:shadow-md hover:border-blue-200 w-full bg-white border border-slate-200"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{kpi.title}</span>
                <div className={`p-2 rounded-[12.5px] border ${kpi.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">{kpi.value}</h3>
                <p className="text-xs font-semibold text-[#2563EB] mt-1 flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5" /> {kpi.change}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 w-full">
        {/* Course Completion Trends */}
        <div className="xl:col-span-2 p-6 rounded-[12.5px] white-card space-y-4 w-full bg-white border border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Course Completion Trends (%)</h3>
              <p className="text-xs text-slate-600">Average student completion rate over time</p>
            </div>
            <span className="px-3 py-1 bg-blue-50 text-[#2563EB] rounded-full text-xs font-bold border border-blue-100">
              Live Stream
            </span>
          </div>
          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={completionTrends}>
                <defs>
                  <linearGradient id="colorTrend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} />
                <Area type="monotone" dataKey="completion" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorTrend)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Question Attempt Statistics */}
        <div className="p-6 rounded-[12.5px] white-card space-y-4 flex flex-col justify-between w-full bg-white border border-slate-200">
          <div>
            <h3 className="text-base font-bold text-slate-900">Question Attempt Statistics</h3>
            <p className="text-xs text-slate-600">Daily question volume & success rate</p>
          </div>
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={questionAttemptStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px' }} />
                <Bar dataKey="attempts" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Students & Datasets Summary */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 w-full">
        {/* Top Performing Students */}
        <div className="p-6 rounded-[12.5px] white-card space-y-4 w-full bg-white border border-slate-200">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">Top Performing Students</h3>
            <span className="text-xs text-blue-600 font-semibold cursor-pointer hover:underline">View all students</span>
          </div>
          <div className="space-y-3">
            {students.slice(0, 3).map((std) => (
              <div key={std.id} className="p-3.5 rounded-[12.5px] bg-slate-50 border border-slate-100 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img src={std.avatarUrl} alt={std.name} className="w-10 h-10 rounded-full object-cover border-2 border-[#2563EB]" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{std.name}</h4>
                    <p className="text-[11px] text-slate-500 font-mono">{std.registerNumber}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-extrabold text-xs text-[#2563EB] block">{std.averageScore}% Score</span>
                  <span className="text-[10px] text-emerald-600 font-bold">{std.xpPoints} XP</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Question Datasets Summary */}
        <div className="p-6 rounded-[12.5px] white-card space-y-4 w-full bg-white border border-slate-200">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">Active Question Datasets</h3>
            <span className="text-xs text-blue-600 font-semibold cursor-pointer hover:underline">Manage datasets</span>
          </div>
          <div className="space-y-3">
            {datasets.slice(0, 3).map((ds) => (
              <div key={ds.id} className="p-3.5 rounded-[12.5px] bg-slate-50 border border-slate-100 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-[12.5px] bg-blue-100 text-[#2563EB]">
                    <Database className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-mono text-slate-900">{ds.datasetName}</h4>
                    <p className="text-[11px] text-slate-600">Topic: {ds.topic} • {ds.totalQuestions} questions</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {ds.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};



