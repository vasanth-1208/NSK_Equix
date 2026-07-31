"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Button } from "../../../components/ui/Button";
import { Card } from "../../../components/ui/Card";
import { cn } from "../../../lib/utils";
import type { DashboardIconKey, DashboardSectionId } from "../types";
import {
  Award,
  BookOpen,
  Brain,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Home,
  LayoutDashboard,
  Lightbulb,
  LucideIcon,
  Settings,
  Sparkles,
  Target,
  UserRound,
  Wrench,
  Zap,
  Network,
} from "lucide-react";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onNavigate: (id: DashboardSectionId) => void;
  items: { id: DashboardSectionId | string; label: string; icon: DashboardIconKey }[];
  activeId: DashboardSectionId | string;
}

const iconMap: Record<DashboardIconKey, LucideIcon> = {
  home: Home,
  courses: BookOpen,
  learn: BookOpen,
  practice: Target,
  challenges: Sparkles,
  ai: Brain,
  leaderboard: LayoutDashboard,
  achievements: Award,
  profile: UserRound,
  settings: Settings,
  search: Lightbulb,
  bell: Zap,
  streak: Network,
  xp: Sparkles,
  book: BookOpen,
  timer: Zap,
  sparkles: Sparkles,
  calculator: Calculator,
  code: Wrench,
  brain: Brain,
  atom: Network,
  flask: Sparkles,
  dna: Network,
  chart: LayoutDashboard,
  shield: Target,
  lightbulb: Lightbulb,
  target: Target,
};

export function Sidebar({ collapsed, onToggle, onNavigate, items, activeId }: SidebarProps) {
  const compactNav = useMemo(() => items, [items]);

  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-screen flex-col justify-between border-r border-blue-100 bg-white/80 backdrop-blur-xl lg:flex",
        collapsed ? "w-[88px]" : "w-[280px]"
      )}
    >
      <div className="space-y-6 p-4">
        <div className={cn("flex items-center gap-3 rounded-2xl border border-blue-100 bg-white p-3 shadow-sm", collapsed && "justify-center")}>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-sky-400 text-white shadow-lg shadow-blue-500/20">
            <span className="font-display text-lg font-black">E</span>
          </div>
          {!collapsed && (
            <div>
              <p className="text-sm font-semibold text-slate-900">EquiX</p>
              <p className="text-xs text-slate-500">Learning Dashboard</p>
            </div>
          )}
        </div>

        <nav className="space-y-2">
          {compactNav.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.button
                key={item.id}
                type="button"
                whileHover={{ x: collapsed ? 0 : 4 }}
              onClick={() => onNavigate(item.id as DashboardSectionId)}
              className={cn(
                "group flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-slate-900",
                  item.id === activeId && "bg-blue-50 text-blue-700"
              )}
            >
                <Icon className="h-4 w-4 text-blue-500" />
                {!collapsed && <span>{item.label}</span>}
              </motion.button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-4 p-4">
        {!collapsed && (
          <Card tilt={false} hoverGlow={false} className="border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-4">
            <p className="text-sm font-semibold text-slate-900">Today’s goal</p>
            <p className="mt-2 text-sm text-slate-600">Finish one lesson and keep the 18-day streak alive.</p>
            <div className="mt-4 rounded-full bg-blue-100 p-1">
              <div className="h-2 w-[72%] rounded-full bg-blue-600" />
            </div>
          </Card>
        )}

        <Button variant="glass" className="w-full justify-center" onClick={onToggle}>
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          {!collapsed && "Collapse"}
        </Button>
      </div>
    </aside>
  );
}
