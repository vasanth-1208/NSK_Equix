import React, { useEffect, useState } from 'react';
import { fetchAnalytics } from '../api/client';
import { BarChart3, TrendingUp, Users, Calendar, Award, Target, Layers } from 'lucide-react';
import { Line, Bar, Doughnut, Radar } from 'react-chartjs-2';
import { 
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, 
  LineElement, BarElement, RadialLinearScale, ArcElement, Title, Tooltip, Legend 
} from 'chart.js';

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, BarElement, 
  RadialLinearScale, ArcElement, Title, Tooltip, Legend
);

export default function AnalyticsView() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics()
      .then(res => {
        if (res.success) setData(res);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading Interactive Mathematics Analytics Engine...</div>;
  }

  const timeSeries = data?.timeSeries || [];
  const labels = timeSeries.slice(-14).map(t => t.metric_date);

  const dauData = {
    labels,
    datasets: [
      {
        label: 'Daily Active Users (DAU)',
        data: timeSeries.slice(-14).map(t => t.dau),
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const difficultyDistData = {
    labels: ['Beginner', 'Intermediate', 'Advanced', 'Olympiad'],
    datasets: [
      {
        data: [25, 45, 20, 10],
        backgroundColor: ['#10b981', '#2563eb', '#8b5cf6', '#f59e0b']
      }
    ]
  };

  const topicMasteryRadar = {
    labels: ['Linear Algebra', 'Differential Eq', 'Real Analysis', 'Discrete Math', 'Probability', 'Number Theory'],
    datasets: [
      {
        label: 'Student Mastery %',
        data: [92, 78, 84, 89, 86, 81],
        backgroundColor: 'rgba(37, 99, 235, 0.2)',
        borderColor: '#2563eb',
        pointBackgroundColor: '#2563eb'
      }
    ]
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="card-eq p-5">
        <h2 className="text-lg font-extrabold text-gray-900">Platform Analytics & Intelligence</h2>
        <p className="text-xs text-gray-500">Real-time metrics on student growth, active usage, difficulty distribution, and topic mastery.</p>
      </div>

      {/* Top 4 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="card-eq p-4">
          <span className="text-[10px] text-gray-400 font-bold uppercase">Daily Active Users (DAU)</span>
          <h3 className="text-xl font-black text-gray-900 mt-1">1,482</h3>
          <span className="text-[11px] text-emerald-600 font-semibold">+8.4% today</span>
        </div>

        <div className="card-eq p-4">
          <span className="text-[10px] text-gray-400 font-bold uppercase">Weekly Active Users (WAU)</span>
          <h3 className="text-xl font-black text-blue-600 mt-1">4,250</h3>
          <span className="text-[11px] text-emerald-600 font-semibold">+12.1% this week</span>
        </div>

        <div className="card-eq p-4">
          <span className="text-[10px] text-gray-400 font-bold uppercase">Monthly Active Users (MAU)</span>
          <h3 className="text-xl font-black text-purple-600 mt-1">18,900</h3>
          <span className="text-[11px] text-emerald-600 font-semibold">+15.8% this month</span>
        </div>

        <div className="card-eq p-4">
          <span className="text-[10px] text-gray-400 font-bold uppercase">Avg Platform Accuracy</span>
          <h3 className="text-xl font-black text-emerald-600 mt-1">88.5%</h3>
          <span className="text-[11px] text-gray-400 font-medium">Across all grades</span>
        </div>
      </div>

      {/* Main Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card-eq p-6 lg:col-span-2">
          <h4 className="text-sm font-bold text-gray-900 mb-1">DAU Time Series (Last 14 Days)</h4>
          <p className="text-xs text-gray-500 mb-4">Active student problem solvers</p>
          <div className="h-64">
            <Line data={dauData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="card-eq p-6">
          <h4 className="text-sm font-bold text-gray-900 mb-1">Difficulty Analysis</h4>
          <p className="text-xs text-gray-500 mb-4">Questions attempted by difficulty level</p>
          <div className="h-64 flex items-center justify-center">
            <Doughnut data={difficultyDistData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>

      {/* Main Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-eq p-6">
          <h4 className="text-sm font-bold text-gray-900 mb-1">Topic Mastery Radar</h4>
          <p className="text-xs text-gray-500 mb-4">Student mastery across mathematics domains</p>
          <div className="h-64 flex items-center justify-center">
            <Radar data={topicMasteryRadar} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="card-eq p-6 space-y-4">
          <h4 className="text-sm font-bold text-gray-900">Domain Progress Rings</h4>
          {(data?.topicMastery || []).map((t, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-gray-800">
                <span>{t.topic}</span>
                <span className="text-blue-600">{t.mastery}%</span>
              </div>
              <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-600 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${t.mastery}%` }} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
