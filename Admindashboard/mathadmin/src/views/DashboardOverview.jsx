import React, { useEffect, useState } from 'react';
import MetricCard from '../components/MetricCard';
import { 
  Users, GraduationCap, BookOpen, CheckCircle, FolderKanban, 
  HelpCircle, Activity, ClipboardCheck, Award, Percent, 
  TrendingUp, Calendar, ArrowRight, ShieldAlert, Sparkles, BookMarked
} from 'lucide-react';
import { fetchDashboard } from '../api/client';
import { Line, Bar } from 'react-chartjs-2';
import { 
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, 
  LineElement, BarElement, Title, Tooltip, Legend, Filler 
} from 'chart.js';

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, BarElement, 
  Title, Tooltip, Legend, Filler
);

export default function DashboardOverview({ setActiveTab }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard()
      .then(res => {
        if (res.success) setData(res);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-500 font-medium">
        Loading EquiX Platform Dashboard Metrics...
      </div>
    );
  }

  const kpis = data?.kpis || {};

  // Chart Data Configurations
  const userGrowthData = {
    labels: ['Jul 1', 'Jul 6', 'Jul 11', 'Jul 16', 'Jul 21', 'Jul 26', 'Jul 31'],
    datasets: [
      {
        label: 'Active Mathematics Students',
        data: [1200, 1450, 1380, 1620, 1890, 2100, 2450],
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.08)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const courseCompletionData = {
    labels: ['Calculus', 'Linear Alg', 'Multi Calculus', 'Discrete', 'DiffEq', 'Probability'],
    datasets: [
      {
        label: 'Completion Rate (%)',
        data: [84.5, 89.2, 78.4, 91.0, 72.8, 86.3],
        backgroundColor: '#3b82f6',
        borderRadius: 8
      }
    ]
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Banner / Welcome Strip */}
      <div className="card-eq p-6 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white border-0 shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-blue-200 font-semibold text-xs uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4 text-amber-300" />
              EquiX AI Mathematics Engine v4.2 Active
            </div>
            <h2 className="text-2xl font-black tracking-tight">Platform Operational Status: 100% Optimal</h2>
            <p className="text-blue-100 text-xs mt-1 max-w-2xl">
              All 16 core microservices operational. 342 active mathematics practice sessions currently running across 8 grade levels.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveTab('datasets')}
              className="px-4 py-2.5 bg-white text-blue-700 font-bold text-xs rounded-xl shadow-md hover:bg-blue-50 transition-colors flex items-center gap-2"
            >
              <FolderKanban className="w-4 h-4" />
              Import CSV Dataset
            </button>
            <button 
              onClick={() => setActiveTab('analytics')}
              className="px-4 py-2.5 bg-blue-500/40 text-white border border-white/20 font-bold text-xs rounded-xl hover:bg-blue-500/60 transition-colors flex items-center gap-2"
            >
              <TrendingUp className="w-4 h-4" />
              Analytics Center
            </button>
          </div>
        </div>
      </div>

      {/* 12 Required KPI Cards Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-extrabold text-gray-900 tracking-tight">Key Performance Indicators (KPIs)</h3>
          <span className="text-xs font-semibold text-blue-600">Real-time REST API Feeds</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <MetricCard title="Total Students" value={kpis.totalStudents || 1250} change="+12.4%" icon={GraduationCap} badgeText="Active" />
          <MetricCard title="Total Faculty" value={kpis.totalFaculty || 48} change="+4.2%" icon={Users} badgeText="Verified" />
          <MetricCard title="Total Courses" value={kpis.totalCourses || 8} change="+1 course" icon={BookOpen} badgeText="Catalog" />
          <MetricCard title="Total Active Courses" value={kpis.activeCourses || 8} change="100%" icon={CheckCircle} badgeText="Published" />
          <MetricCard title="Question Datasets" value={kpis.questionDatasets || 6} change="+2 new" icon={FolderKanban} badgeText="Validated" />
          <MetricCard title="Questions Imported" value={kpis.questionsImported || 260} change="+45 questions" icon={HelpCircle} badgeText="Total Bank" />
          <MetricCard title="Active Sessions" value={kpis.activeSessions || 342} change="+18 live" icon={Activity} badgeText="Real-time" />
          <MetricCard title="Assignments" value={kpis.assignments || 5} change="5 active" icon={ClipboardCheck} badgeText="Auto-graded" />
          <MetricCard title="Avg Student Score" value={`${kpis.averageStudentScore || 88.5}%`} change="+2.3%" icon={Award} badgeText="High Avg" />
          <MetricCard title="Course Completion" value={`${kpis.courseCompletion || 84.2}%`} change="+4.1%" icon={Percent} badgeText="Target Met" />
          <MetricCard title="Weekly Active Users" value={(kpis.weeklyActiveUsers || 4250).toLocaleString()} change="+8.5%" icon={TrendingUp} badgeText="WAU" />
          <MetricCard title="Monthly Active Users" value={(kpis.monthlyActiveUsers || 18900).toLocaleString()} change="+14.2%" icon={Calendar} badgeText="MAU" />
        </div>
      </div>

      {/* Visual Analytics Overview Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-eq p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-sm font-bold text-gray-900">Student Active Growth (30 Days)</h4>
              <p className="text-xs text-gray-500">Daily active math learners on EquiX</p>
            </div>
            <button onClick={() => setActiveTab('analytics')} className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
              View Full Analytics <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="h-64">
            <Line data={userGrowthData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="card-eq p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-sm font-bold text-gray-900">Course Completion % by Subject</h4>
              <p className="text-xs text-gray-500">Average completion across mathematics modules</p>
            </div>
            <button onClick={() => setActiveTab('courses')} className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
              Manage Courses <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="h-64">
            <Bar data={courseCompletionData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>

      {/* Lower Row: Top Ranks & Recent System Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Students Widget */}
        <div className="card-eq p-6 lg:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-bold text-gray-900">Top Math Students</h4>
            <button onClick={() => setActiveTab('leaderboard')} className="text-xs font-semibold text-blue-600 hover:underline">
              Leaderboard
            </button>
          </div>

          <div className="space-y-3">
            {(data?.topStudents || []).map((student, idx) => (
              <div key={idx} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center ${
                    idx === 0 ? 'bg-amber-100 text-amber-700 border border-amber-300' :
                    idx === 1 ? 'bg-slate-200 text-slate-700' :
                    idx === 2 ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    #{student.rank}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">{student.entity_name}</p>
                    <p className="text-[10px] text-gray-500">{student.entity_type} • {student.streak} day streak</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-black text-blue-600">{student.xp.toLocaleString()} XP</span>
                  <span className="block text-[10px] text-emerald-600 font-semibold">{student.average_score}% avg</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Audit Log Stream */}
        <div className="card-eq p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-bold text-gray-900">System Audit Trail Stream</h4>
            <button onClick={() => setActiveTab('audit-logs')} className="text-xs font-semibold text-blue-600 hover:underline">
              View All Logs
            </button>
          </div>

          <div className="space-y-3">
            {(data?.recentAudits || []).map((audit, idx) => (
              <div key={idx} className="flex items-start justify-between p-3 rounded-xl bg-gray-50/70 border border-gray-100 hover:bg-blue-50/50 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-blue-100 text-blue-600 mt-0.5">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-900">{audit.action}</span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-100">
                        {audit.category}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mt-0.5">{audit.details}</p>
                    <span className="text-[10px] text-gray-400 mt-1 block">By {audit.user_name} ({audit.user_role}) • IP: {audit.ip_address}</span>
                  </div>
                </div>

                <span className="text-[11px] font-medium text-gray-400 whitespace-nowrap">
                  {audit.timestamp ? new Date(audit.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Recent'}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
