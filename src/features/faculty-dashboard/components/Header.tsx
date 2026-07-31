"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  HelpCircle,
  Key,
  LogOut,
  Menu,
  Settings,
  User,
  Search,
} from "lucide-react";
import { contributorBrand } from "../constants";
import { clearAuthSession } from "../../../lib/auth-session";

interface HeaderProps {
  onMobileOpen: () => void;
}

export function Header({ onMobileOpen }: HeaderProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const facultyInfo = {
    name: contributorBrand.memberName,
    role: contributorBrand.memberRole,
    initials: contributorBrand.avatarInitial,
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/contributor/courses?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const triggerToast = (message: string) => {
    setToastMessage(message);
    setIsDropdownOpen(false);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleLogout = async () => {
    await clearAuthSession();
    setIsDropdownOpen(false);
    router.push("/login/student");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white px-4 py-4 shadow-2xs transition-all sm:px-6 lg:px-8 sm:py-5">
      <div className="grid w-full gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-6">
        <div className="min-w-0 items-start gap-3 sm:flex sm:items-center">
          <button
            onClick={onMobileOpen}
            className="mt-1 rounded-[12.5px] p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 lg:hidden"
            title="Open Navigation"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0 space-y-0.5">
            <h1 className="text-[1.35rem] font-semibold leading-tight tracking-[-0.03em] text-slate-900 sm:text-[1.7rem]">
              Welcome back to {contributorBrand.productName} {contributorBrand.dashboardName}
            </h1>
            <p className="max-w-4xl text-xs leading-relaxed text-slate-600 sm:text-sm">
              Manage courses, monitor student learning progress, upload question datasets, and analyze performance.
            </p>
          </div>
        </div>

        <div className="flex w-full items-center justify-between gap-3 sm:gap-4 lg:w-auto lg:flex-nowrap lg:justify-end lg:gap-3">
          <form onSubmit={handleSearch} className="relative w-full min-w-0 flex-1 sm:w-40 lg:w-44 xl:w-52">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search courses, datasets, students..."
              className="w-full rounded-[12.5px] border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-xs text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/10"
            />
          </form>

          <div className="relative shrink-0" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen((value) => !value)}
              className="group flex items-center gap-2 rounded-[12.5px] border border-slate-200 bg-white p-1.5 text-left shadow-2xs transition-all hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 sm:px-2.5 sm:py-2"
              aria-expanded={isDropdownOpen}
            >
              {!imgError ? (
                <img
                  src={facultyInfo.avatarUrl}
                  alt={facultyInfo.name}
                  onError={() => setImgError(true)}
                  className="h-9 w-9 flex-shrink-0 rounded-full border-2 border-[#2563EB] object-cover shadow-2xs"
                />
              ) : (
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border-2 border-[#2563EB] bg-[#2563EB] text-xs font-extrabold text-white shadow-2xs">
                  {facultyInfo.initials}
                </div>
              )}

              <div className="hidden overflow-hidden pr-1 xl:block">
                <p className="truncate text-xs font-bold text-slate-900 transition-colors group-hover:text-[#2563EB]">
                  {facultyInfo.name}
                </p>
                <p className="truncate text-[10px] font-medium text-slate-500">{facultyInfo.role}</p>
              </div>

              <ChevronDown
                className={`hidden h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:text-slate-600 xl:block ${isDropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 z-50 mt-2 w-56 animate-in fade-in slide-in-from-top-2 rounded-[12.5px] border border-slate-200 bg-white py-2 shadow-xl duration-150">
                <div className="border-b border-slate-100 px-4 py-2.5 sm:hidden">
                  <p className="text-xs font-bold text-slate-900">{facultyInfo.name}</p>
                  <p className="text-[10px] font-medium text-slate-500">{facultyInfo.role}</p>
                </div>

                <div className="py-1">
                  <Link
                    href="/contributor/profile"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex w-full items-center gap-2.5 px-4 py-2 text-xs font-semibold text-[#374151] transition-colors hover:bg-blue-50/70 hover:text-[#2563EB]"
                  >
                    <User className="h-4 w-4 text-slate-400" />
                    My Profile
                  </Link>

                  <Link
                    href="/contributor/settings"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex w-full items-center gap-2.5 px-4 py-2 text-xs font-semibold text-[#374151] transition-colors hover:bg-blue-50/70 hover:text-[#2563EB]"
                  >
                    <Settings className="h-4 w-4 text-slate-400" />
                    Account Settings
                  </Link>

                  <button
                    onClick={() => triggerToast("Password update modal opened")}
                    className="flex w-full items-center gap-2.5 px-4 py-2 text-xs font-semibold text-[#374151] transition-colors hover:bg-blue-50/70 hover:text-[#2563EB]"
                  >
                    <Key className="h-4 w-4 text-slate-400" />
                    Change Password
                  </button>

                  <button
                    onClick={() => triggerToast("Help & Support center requested")}
                    className="flex w-full items-center gap-2.5 px-4 py-2 text-xs font-semibold text-[#374151] transition-colors hover:bg-blue-50/70 hover:text-[#2563EB]"
                  >
                    <HelpCircle className="h-4 w-4 text-slate-400" />
                    Help & Support
                  </button>
                </div>

                <div className="mt-1 border-t border-slate-100 pt-1">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2.5 px-4 py-2 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50"
                  >
                    <LogOut className="h-4 w-4 text-rose-500" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {toastMessage && (
          <div className="absolute right-6 top-20 z-50 rounded-[12.5px] border border-blue-100 bg-white px-4 py-2.5 text-xs font-medium text-slate-900 shadow-lg shadow-blue-100 animate-in fade-in slide-in-from-top-2 duration-200">
          {toastMessage}
        </div>
      )}
    </header>
  );
}
