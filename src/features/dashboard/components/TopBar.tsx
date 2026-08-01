"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Flame, Search, Sparkles } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { clearAuthSession } from "../../../lib/auth-session";
import { seedUserProgress, subscribeUserProgress } from "../../../lib/user-progress";
import { useEffect, useState } from "react";

interface TopBarProps {
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  onSearchFocus: () => void;
}

export function TopBar({ searchQuery, onSearchQueryChange, onSearchFocus }: TopBarProps) {
  const router = useRouter();
  const [progress, setProgress] = useState(() => seedUserProgress());

  useEffect(() => {
    return subscribeUserProgress(() => {
      setProgress(seedUserProgress());
    });
  }, []);

  const handleLogout = async () => {
    await clearAuthSession();
    router.push("/login/student");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-blue-100 bg-white/80 backdrop-blur-xl">
      <div className="flex items-center gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-white px-4 py-3 shadow-sm">
            <Search className="h-4 w-4 text-blue-500" />
            <input
              value={searchQuery}
              onChange={(event) => onSearchQueryChange(event.target.value)}
              onFocus={onSearchFocus}
              placeholder="Search course, topic, or skill"
              aria-label="Search the dashboard"
              className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
            />
          </div>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-2 rounded-2xl border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-medium text-slate-700">
            <Flame className="h-4 w-4 text-orange-500" />
            {progress.streakDays} day streak
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-blue-100 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm">
            <Sparkles className="h-4 w-4 text-blue-500" />
            {progress.xp.toLocaleString()} XP
          </div>
          <Button variant="ghost" size="sm" className="rounded-2xl border border-blue-100 bg-white px-3 text-slate-600">
            <Bell className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-2">
            <Link
              href="/profile"
              className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-white px-3 py-2 shadow-sm transition hover:border-blue-300 hover:bg-blue-50"
              aria-label="Open profile page"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-sky-400 text-sm font-bold text-white">
                V
              </span>
              <div className="hidden text-left lg:block">
                <p className="text-sm font-semibold text-slate-900">Vasanth</p>
                <p className="text-xs text-slate-500">Premium learner</p>
              </div>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
              aria-label="Log out"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
