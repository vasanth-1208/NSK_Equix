"use client";

import { BookOpen, Sparkles, Target } from "lucide-react";
import { Card } from "../../../components/ui/Card";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { activities } from "../constants";
import { cn } from "../../../lib/utils";
import type { DashboardIconKey } from "../types";
import { Flame, LucideIcon } from "lucide-react";

const iconMap: Record<DashboardIconKey, LucideIcon> = {
  home: Target,
  courses: BookOpen,
  learn: BookOpen,
  practice: Target,
  challenges: Sparkles,
  ai: Sparkles,
  leaderboard: Target,
  achievements: Sparkles,
  profile: BookOpen,
  settings: Target,
  search: Sparkles,
  bell: Sparkles,
  streak: Flame,
  xp: Sparkles,
  book: BookOpen,
  timer: Target,
  sparkles: Sparkles,
  calculator: BookOpen,
  code: BookOpen,
  brain: Sparkles,
  atom: Target,
  flask: Sparkles,
  dna: Sparkles,
  chart: Target,
  shield: Target,
  lightbulb: Sparkles,
  target: Target,
};

export function ActivityFeed() {
  return (
    <div className="space-y-5">
      <div>
        <Heading level={3} className="text-slate-900">
          Activity feed
        </Heading>
        <Text variant="body">Recent learning actions, streak updates, and discovery events from your dashboard.</Text>
      </div>

      <Card tilt={false} className="border border-blue-100 bg-white/85">
        <div className="max-h-[520px] space-y-3 overflow-auto pr-1">
          {activities.map((activity) => {
            const Icon = iconMap[activity.icon];
            return (
              <div key={activity.title} className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-white p-4">
                <div className={cn("rounded-2xl p-3", activity.accent)}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-900">{activity.title}</p>
                    <span className="shrink-0 text-xs text-slate-400">{activity.time}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{activity.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
