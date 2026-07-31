import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Menu,
  User,
  Settings,
  Key,
  HelpCircle,
  LogOut,
  ChevronDown
} from 'lucide-react';

interface HeaderProps {
  setIsMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Header: React.FC<HeaderProps> = ({ setIsMobileOpen }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const facultyInfo = {
    name: 'Dr. Aris Thorne',
    role: 'Senior Faculty',
    initials: 'AT',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setIsDropdownOpen(false);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4 shadow-2xs transition-all">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 w-full">
        {/* Left Side: Mobile Menu Button + Welcome Message & Description */}
        <div className="flex items-start sm:items-center gap-3">
          <button
            onClick={() => setIsMobileOpen(true)}
            className="lg:hidden mt-1 sm:mt-0 p-2 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            title="Open Navigation"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#000000] tracking-tight leading-tight">
              Welcome back!
            </h1>
            <p className="text-xs sm:text-sm text-[#374151] font-normal mt-0.5 max-w-2xl leading-relaxed">
              Manage courses, monitor student learning progress, upload question datasets, and analyze performance from one centralized dashboard.
            </p>
          </div>
        </div>

        {/* Right Side: Search Bar & Faculty Profile Card */}
        <div className="flex items-center justify-between lg:justify-end gap-3 sm:gap-4 w-full lg:w-auto">
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="relative flex-1 sm:w-72 lg:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses, datasets, students..."
              className="w-full bg-slate-50 text-slate-900 text-xs pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/10 transition-all placeholder:text-slate-400"
            />
          </form>

          {/* Faculty Profile Card with Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-3 p-1.5 sm:px-3 sm:py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all text-left shadow-2xs group focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
              aria-expanded={isDropdownOpen}
            >
              {/* Circular Avatar with Fallback */}
              {!imgError ? (
                <img
                  src={facultyInfo.avatarUrl}
                  alt={facultyInfo.name}
                  onError={() => setImgError(true)}
                  className="w-9 h-9 rounded-full object-cover border-2 border-[#2563EB] shadow-2xs flex-shrink-0"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-[#2563EB] text-white font-extrabold text-xs flex items-center justify-center border-2 border-[#2563EB] shadow-2xs flex-shrink-0">
                  {facultyInfo.initials}
                </div>
              )}

              {/* Faculty Info Text */}
              <div className="hidden sm:block overflow-hidden pr-1">
                <p className="text-xs font-bold text-[#000000] truncate group-hover:text-[#2563EB] transition-colors">
                  {facultyInfo.name}
                </p>
                <p className="text-[10px] font-medium text-slate-500 truncate">
                  {facultyInfo.role}
                </p>
              </div>

              <ChevronDown className={`w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-transform duration-200 hidden sm:block ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Profile Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl border border-slate-200 shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                {/* Mobile Faculty Summary in Dropdown */}
                <div className="px-4 py-2.5 border-b border-slate-100 sm:hidden">
                  <p className="text-xs font-bold text-[#000000]">{facultyInfo.name}</p>
                  <p className="text-[10px] font-medium text-slate-500">{facultyInfo.role}</p>
                </div>

                <div className="py-1">
                  <button
                    onClick={() => {
                      setIsDropdownOpen(false);
                      navigate('/profile');
                    }}
                    className="w-full px-4 py-2 text-xs font-semibold text-[#374151] hover:text-[#2563EB] hover:bg-blue-50/70 flex items-center gap-2.5 transition-colors"
                  >
                    <User className="w-4 h-4 text-slate-400 group-hover:text-[#2563EB]" />
                    My Profile
                  </button>

                  <button
                    onClick={() => {
                      setIsDropdownOpen(false);
                      navigate('/settings');
                    }}
                    className="w-full px-4 py-2 text-xs font-semibold text-[#374151] hover:text-[#2563EB] hover:bg-blue-50/70 flex items-center gap-2.5 transition-colors"
                  >
                    <Settings className="w-4 h-4 text-slate-400 group-hover:text-[#2563EB]" />
                    Account Settings
                  </button>

                  <button
                    onClick={() => triggerToast('Password update modal opened')}
                    className="w-full px-4 py-2 text-xs font-semibold text-[#374151] hover:text-[#2563EB] hover:bg-blue-50/70 flex items-center gap-2.5 transition-colors"
                  >
                    <Key className="w-4 h-4 text-slate-400" />
                    Change Password
                  </button>

                  <button
                    onClick={() => triggerToast('Help & Support center requested')}
                    className="w-full px-4 py-2 text-xs font-semibold text-[#374151] hover:text-[#2563EB] hover:bg-blue-50/70 flex items-center gap-2.5 transition-colors"
                  >
                    <HelpCircle className="w-4 h-4 text-slate-400" />
                    Help & Support
                  </button>
                </div>

                <div className="pt-1 mt-1 border-t border-slate-100">
                  <button
                    onClick={() => triggerToast('Signed out of EquiX Faculty Dashboard')}
                    className="w-full px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2.5 transition-colors"
                  >
                    <LogOut className="w-4 h-4 text-rose-500" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Notification Toast for Menu Actions */}
      {toastMessage && (
        <div className="absolute right-6 top-20 z-50 bg-[#000000] text-white text-xs font-medium px-4 py-2.5 rounded-xl shadow-lg border border-slate-800 animate-in fade-in slide-in-from-top-2 duration-200">
          {toastMessage}
        </div>
      )}
    </header>
  );
};
