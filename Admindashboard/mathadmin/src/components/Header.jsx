import React, { useState } from 'react';
import { Search, Menu, Settings, LogOut, X, ArrowUpRight } from 'lucide-react';

export default function Header({ title, setSidebarOpen, activeTab, setActiveTab }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Instant Search Suggestions across entity types
  const searchIndex = [
    { type: 'Student', title: 'Sophia Chen', subtitle: 'STU-2001 • Grade 12', target: 'students' },
    { type: 'Student', title: 'Marcus Vance', subtitle: 'STU-2002 • Grade 11', target: 'students' },
    { type: 'Faculty', title: 'Dr. Terence Tao', subtitle: 'Applied Mathematics', target: 'faculty' },
    { type: 'Faculty', title: 'Dr. Robert Langlands', subtitle: 'Pure Mathematics', target: 'faculty' },
    { type: 'Course', title: 'Advanced Calculus & Real Analysis', subtitle: 'MATH-101', target: 'courses' },
    { type: 'Course', title: 'Linear Algebra & Vector Spaces', subtitle: 'MATH-102', target: 'courses' },
    { type: 'Dataset', title: 'Calculus - Integration Techniques & Series', subtitle: '60 Questions', target: 'datasets' },
    { type: 'Report', title: 'Monthly Learning Analytics PDF', subtitle: 'System Generated', target: 'reports' }
  ];

  const filteredResults = searchQuery.trim() === '' 
    ? [] 
    : searchIndex.filter(item => 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
      );

  return (
    <header className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-gray-200 z-30 px-6 py-4 transition-all">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Left Side: Title & Description */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl lg:hidden border border-gray-200"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
              {title || 'Dashboard Overview'}
            </h1>
            <p className="text-xs text-gray-500 font-medium hidden sm:block">
              Manage the entire EquiX learning platform from one centralized dashboard.
            </p>
          </div>
        </div>

        {/* Right Side: Search, Profile & Controls (NO notification bell!) */}
        <div className="flex items-center gap-3">
          
          {/* Global Search Bar */}
          <div className="relative flex-1 sm:w-72">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Global search students, courses..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearchResults(true);
                }}
                onFocus={() => setShowSearchResults(true)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-8 py-2 text-xs font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Live Search Results Dropdown */}
            {showSearchResults && filteredResults.length > 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl border border-gray-200 shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-3 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  Search Matches ({filteredResults.length})
                </div>
                {filteredResults.map((res, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setActiveTab(res.target);
                      setShowSearchResults(false);
                      setSearchQuery('');
                    }}
                    className="w-full px-3.5 py-2 hover:bg-blue-50 text-left flex items-center justify-between group transition-colors"
                  >
                    <div>
                      <p className="text-xs font-semibold text-gray-900 group-hover:text-blue-600">{res.title}</p>
                      <p className="text-[11px] text-gray-500">{res.type} • {res.subtitle}</p>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-blue-600" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Admin Profile Display & Direct Actions */}
          <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
            <button 
              onClick={() => setActiveTab('admin-profile')}
              className="flex items-center gap-2.5 p-1.5 hover:bg-gray-100/80 rounded-xl transition-all"
            >
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" 
                alt="Admin"
                className="w-8 h-8 rounded-full object-cover border border-blue-500" 
              />
              <div className="text-left hidden md:block">
                <span className="block text-xs font-bold text-gray-900 leading-tight">Bala</span>
                <span className="block text-[10px] text-blue-600 font-semibold">Admin</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveTab('settings')}
              title="System Settings"
              className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
            >
              <Settings className="w-4 h-4" />
            </button>

            <button 
              onClick={async () => {
                try {
                  await fetch("/api/auth/session", { method: "DELETE" });
                } catch (error) {
                  console.warn("Unable to clear auth session", error);
                }
                window.location.href = "/login/administrator";
              }}
              title="Logout"
              className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </header>
  );
}
