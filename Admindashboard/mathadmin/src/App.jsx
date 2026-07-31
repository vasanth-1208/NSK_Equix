import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

import DashboardOverview from './views/DashboardOverview';
import StudentManagement from './views/StudentManagement';
import FacultyManagement from './views/FacultyManagement';
import CourseManagement from './views/CourseManagement';
import DatasetManagement from './views/DatasetManagement';
import AssessmentManagement from './views/AssessmentManagement';
import AnalyticsView from './views/AnalyticsView';
import LeaderboardView from './views/LeaderboardView';
import FeedbackView from './views/FeedbackView';
import AnnouncementsView from './views/AnnouncementsView';
import ReportsView from './views/ReportsView';
import DatabaseMonitor from './views/DatabaseMonitor';
import UserManagementView from './views/UserManagementView';
import SystemSettingsView from './views/SystemSettingsView';
import AuditLogsView from './views/AuditLogsView';
import AdminProfileView from './views/AdminProfileView';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const titleMap = {
    dashboard: 'Dashboard Overview',
    students: 'Student Management',
    faculty: 'Faculty Management',
    courses: 'Course Management',
    datasets: 'Question Datasets',
    assessments: 'Assessment & Auto-Grading',
    analytics: 'Interactive Platform Analytics',
    leaderboard: 'Global Leaderboard',
    feedback: 'User Feedback & Tickets',
    announcements: 'Platform Announcements',
    reports: 'Executive Reports Exporter',
    database: 'Database Monitor & Storage',
    'user-management': 'User Management & Permissions',
    settings: 'System Settings',
    'audit-logs': 'Audit Logs Trail',
    'admin-profile': 'Admin Profile'
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardOverview setActiveTab={setActiveTab} />;
      case 'students': return <StudentManagement />;
      case 'faculty': return <FacultyManagement />;
      case 'courses': return <CourseManagement />;
      case 'datasets': return <DatasetManagement />;
      case 'assessments': return <AssessmentManagement />;
      case 'analytics': return <AnalyticsView />;
      case 'leaderboard': return <LeaderboardView />;
      case 'feedback': return <FeedbackView />;
      case 'announcements': return <AnnouncementsView />;
      case 'reports': return <ReportsView />;
      case 'database': return <DatabaseMonitor />;
      case 'user-management': return <UserManagementView />;
      case 'settings': return <SystemSettingsView />;
      case 'audit-logs': return <AuditLogsView />;
      case 'admin-profile': return <AdminProfileView />;
      default: return <DashboardOverview setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 flex">
      {/* Fixed 260px Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
      />

      {/* Main Content Area (Offset by 260px on large screens) */}
      <div className="flex-1 lg:pl-[260px] flex flex-col min-w-0">
        <Header 
          title={titleMap[activeTab]} 
          setSidebarOpen={setSidebarOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <main className="p-6 flex-1 overflow-x-hidden">
          {renderActiveView()}
        </main>
      </div>
    </div>
  );
}
