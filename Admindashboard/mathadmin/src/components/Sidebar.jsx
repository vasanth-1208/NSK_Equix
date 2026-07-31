import React from 'react';
import { 
  Home, Users, GraduationCap, BookOpen, FolderKanban, 
  ClipboardCheck, BarChart3, Trophy, MessageSquare, Megaphone, 
  FileText, Database, ShieldCheck, Settings, FileSpreadsheet, UserCheck, 
  X, ChevronRight, Calculator
} from 'lucide-react';

export const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'students', label: 'Students', icon: GraduationCap },
  { id: 'faculty', label: 'Faculty', icon: Users },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'datasets', label: 'Question Datasets', icon: FolderKanban },
  { id: 'assessments', label: 'Assessments', icon: ClipboardCheck },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  { id: 'feedback', label: 'Feedback', icon: MessageSquare },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'database', label: 'Database', icon: Database },
  { id: 'user-management', label: 'User Management', icon: ShieldCheck },
  { id: 'settings', label: 'System Settings', icon: Settings },
  { id: 'audit-logs', label: 'Audit Logs', icon: FileSpreadsheet },
  { id: 'admin-profile', label: 'Admin Profile', icon: UserCheck }
];

export default function Sidebar({ activeTab, setActiveTab, sidebarOpen, setSidebarOpen }) {
  return (
    <>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 lg:hidden backdrop-blur-xs"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`
        fixed top-0 left-0 bottom-0 w-[260px] bg-white border-r border-gray-200 z-50 flex flex-col justify-between transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Top Brand Header */}
        <div>
          <div className="h-20 px-6 flex items-center justify-between border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <Calculator className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-gray-900">Equi<span className="text-blue-600">X</span></span>
                <span className="block text-[10px] font-semibold text-blue-600 tracking-wider uppercase">Math Admin Suite</span>
              </div>
            </div>
            
            <button 
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 text-gray-400 hover:text-gray-600 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Menu List */}
          <nav className="p-4 space-y-1.5 overflow-y-auto max-h-[calc(100vh-160px)]">
            <div className="px-3 pb-2 text-[11px] font-bold text-gray-400 tracking-wider uppercase">
              Main Menu
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`
                    w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200
                    ${isActive 
                      ? 'bg-blue-50 text-blue-600 font-semibold shadow-xs border border-blue-100' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
                  `}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {isActive && <ChevronRight className="w-4 h-4 text-blue-600" />}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Admin Status */}
        <div className="p-4 border-t border-gray-100 bg-gray-50/50">
          <div className="flex items-center gap-3 p-2 rounded-xl bg-white border border-gray-200/80 shadow-xs">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" 
              alt="Alex Mercer"
              className="w-9 h-9 rounded-full object-cover border border-blue-200" 
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-gray-900 truncate">Alex Mercer</p>
              <p className="text-[11px] text-gray-500 truncate">Super Administrator</p>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-xs shadow-emerald-500/50" />
          </div>
        </div>
      </aside>
    </>
  );
}
