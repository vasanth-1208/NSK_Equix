import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Database,
  Users,
  BarChart3,
  Trophy,
  FileText,
  Settings,
  User,
  Sparkles,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  isMobileOpen: boolean;
  setIsMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen,
}) => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Courses', path: '/courses', icon: BookOpen },
    { name: 'Question Datasets', path: '/datasets', icon: Database },
    { name: 'Students', path: '/students', icon: Users },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Leaderboard', path: '/leaderboard', icon: Trophy },
    { name: 'Reports', path: '/reports', icon: FileText },
    { name: 'Settings', path: '/settings', icon: Settings },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen bg-white border-r border-slate-200 flex flex-col justify-between transition-all duration-300 ${
          isCollapsed ? 'w-20' : 'w-64'
        } ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top Brand Header */}
        <div>
          <div className="h-16 px-4 flex items-center justify-between border-b border-slate-100">
            <NavLink to="/" className="flex items-center gap-3 overflow-hidden">
              <div className="w-10 h-10 rounded-2xl bg-[#2563EB] flex items-center justify-center text-white font-extrabold shadow-sm flex-shrink-0">
                <Sparkles className="w-5 h-5 fill-current" />
              </div>
              {!isCollapsed && (
                <span className="font-black text-xl tracking-tight text-[#000000] whitespace-nowrap">
                  Equi<span className="text-[#2563EB]">X</span>
                </span>
              )}
            </NavLink>

            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:flex items-center justify-center w-7 h-7 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="p-3 space-y-1.5 overflow-y-auto max-h-[calc(100vh-140px)] no-scrollbar">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileOpen(false)}
                className={({ isActive }: { isActive: boolean }) =>
                  `flex items-center gap-3.5 px-3.5 py-3 rounded-2xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  } ${isCollapsed ? 'justify-center px-0' : ''}`
                }
                title={isCollapsed ? item.name : undefined}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!isCollapsed && <span className="whitespace-nowrap tracking-wide">{item.name}</span>}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom Profile Section */}
        <div className="p-3 border-t border-slate-100">
          <NavLink
            to="/profile"
            className={`flex items-center gap-3 p-2 rounded-2xl hover:bg-slate-100 transition-colors ${
              isCollapsed ? 'justify-center' : ''
            }`}
          >
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
              alt="Dr. Aris Thorne"
              className="w-9 h-9 rounded-full border-2 border-[#2563EB] object-cover flex-shrink-0"
            />
            {!isCollapsed && (
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-[#000000] truncate">Dr. Aris Thorne</p>
                <p className="text-[10px] text-[#2563EB] font-semibold truncate">Senior Faculty</p>
              </div>
            )}
          </NavLink>
        </div>
      </aside>
    </>
  );
};
