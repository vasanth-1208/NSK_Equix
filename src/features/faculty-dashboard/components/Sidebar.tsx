"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dispatch, SetStateAction } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Database,
  FileText,
  LayoutDashboard,
  Settings,
  Sparkles,
  Trophy,
  User,
  Users,
} from "lucide-react";
import { contributorBrand } from "../constants";

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: Dispatch<SetStateAction<boolean>>;
  isMobileOpen: boolean;
  setIsMobileOpen: Dispatch<SetStateAction<boolean>>;
}

const navItems = [
  { name: "Dashboard", path: "/contributor/dashboard", icon: LayoutDashboard },
  { name: "Courses", path: "/contributor/courses", icon: BookOpen },
  { name: "Question Datasets", path: "/contributor/datasets", icon: Database },
  { name: "Students", path: "/contributor/students", icon: Users },
  { name: "Analytics", path: "/contributor/analytics", icon: BarChart3 },
  { name: "Leaderboard", path: "/contributor/leaderboard", icon: Trophy },
  { name: "Reports", path: "/contributor/reports", icon: FileText },
  { name: "Settings", path: "/contributor/settings", icon: Settings },
  { name: "Profile", path: "/contributor/profile", icon: User },
];

export function Sidebar({
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen,
}: SidebarProps) {
  const pathname = usePathname();
  const MotionLink = motion(Link);

  return (
    <>
      {isMobileOpen && (
        <div onClick={() => setIsMobileOpen(false)} className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden" />
      )}

      <aside
        className={`sticky top-0 z-50 hidden h-screen flex-col border-r border-blue-100 bg-white/80 backdrop-blur-xl transition-all duration-300 lg:flex ${
          isCollapsed ? "w-[88px]" : "w-[280px]"
        } ${isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="flex min-h-0 flex-1 flex-col space-y-6 p-4">
          <div className={`flex items-center gap-3 rounded-[12.5px] border border-blue-100 bg-white p-3 shadow-sm ${isCollapsed ? "justify-center" : ""}`}>
            <Link href="/contributor/dashboard" className="flex items-center gap-3 overflow-hidden">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[12.5px] bg-gradient-to-br from-blue-600 to-sky-400 text-white shadow-lg shadow-blue-500/20">
                <span className="font-display text-lg font-black">E</span>
              </div>
              {!isCollapsed && (
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {contributorBrand.productName}
                  </p>
                  <p className="text-xs text-slate-500">{contributorBrand.dashboardName}</p>
                </div>
              )}
            </Link>

            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden h-7 w-7 items-center justify-center rounded-[12.5px] text-slate-400 transition-colors hover:bg-blue-50 hover:text-blue-700 lg:flex"
              title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
              {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          </div>

          <nav className="min-h-0 flex-1 space-y-1.5 overflow-y-auto p-3 pr-2 no-scrollbar">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.path || pathname.startsWith(`${item.path}/`);

              return (
                <MotionLink
                  key={item.path}
                  href={item.path}
                  onClick={() => setIsMobileOpen(false)}
                  whileHover={{ x: isCollapsed ? 0 : 4 }}
                  className={`group flex w-full items-center gap-3 rounded-[12.5px] px-3 py-3 text-left text-sm font-medium transition hover:bg-blue-50 hover:text-slate-900 ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600"
                  } ${isCollapsed ? "justify-center px-0" : ""}`}
                  title={isCollapsed ? item.name : undefined}
                >
                  <Icon className="h-4 w-4 flex-shrink-0 text-blue-500" />
                  {!isCollapsed && <span className="whitespace-nowrap tracking-wide">{item.name}</span>}
                </MotionLink>
              );
            })}
          </nav>
        </div>

        <div className="p-4" />
      </aside>
    </>
  );
}
