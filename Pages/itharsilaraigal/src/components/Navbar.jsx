import React from 'react';
import { Home, Award, Flame, Zap } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, userProfile }) {
  return (
    <header className="sticky top-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-brand-600 to-blue-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform">
              <span className="font-mono text-2xl font-black tracking-tighter">E<span className="text-blue-200">x</span></span>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-2xl font-black text-slate-900 tracking-tight">Equi<span className="text-brand-600">X</span></span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium tracking-wide uppercase">AI Math Platform</p>
            </div>
          </div>

          {/* Navigation Links - ONLY Home and Achievements */}
          <nav className="flex items-center space-x-1 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/80 shadow-inner">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center space-x-2 ${
                activeTab === 'home'
                  ? 'bg-white text-brand-600 shadow-sm border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </button>

            <button
              onClick={() => setActiveTab('achievements')}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center space-x-2 ${
                activeTab === 'achievements'
                  ? 'bg-white text-brand-600 shadow-sm border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Award className="w-4 h-4 text-amber-500" />
              <span>Achievements</span>
            </button>
          </nav>

          {/* Right Side: Profile & Streak Stats Only */}
          <div className="flex items-center space-x-3">
            <div className="hidden sm:flex items-center space-x-2">
              <div className="flex items-center space-x-1.5 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full border border-amber-200/70 text-xs font-bold shadow-xs">
                <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
                <span>{userProfile?.streakDays || 42} Days</span>
              </div>

              <div className="flex items-center space-x-1.5 bg-blue-50 text-brand-700 px-3 py-1.5 rounded-full border border-blue-200/70 text-xs font-bold shadow-xs">
                <Zap className="w-4 h-4 text-brand-500" />
                <span>{(userProfile?.xp || 14850).toLocaleString()} XP</span>
              </div>
            </div>

            {/* Profile Avatar Button */}
            <button
              onClick={() => setActiveTab('achievements')}
              className="relative p-0.5 rounded-full ring-2 ring-brand-500/30 hover:ring-brand-500 transition-all group"
              title="View Student Profile"
            >
              <img
                src={userProfile?.avatar || "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80"}
                alt="Student Profile"
                className="w-10 h-10 rounded-full object-cover"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
