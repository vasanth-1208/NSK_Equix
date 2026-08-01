"use client";

import { useMemo, useState } from "react";
import {
  Award,
  BadgeCheck,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Clock3,
  Flame,
  GraduationCap,
  Medal,
  Star,
  Trophy,
  UserCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { AppFrame } from "../app-shell/AppFrame";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Heading } from "../../components/ui/Heading";
import { Text } from "../../components/ui/Text";

const statsSeed = [
  { label: "Courses Completed", value: "6", icon: BookOpen, accent: "text-brand-600", bg: "bg-blue-50" },
  { label: "Lessons Completed", value: "184", icon: BadgeCheck, accent: "text-emerald-600", bg: "bg-emerald-50" },
  { label: "Exercises Solved", value: "1,240", icon: Zap, accent: "text-amber-600", bg: "bg-amber-50" },
  { label: "Current Streak", value: "42 days", icon: Flame, accent: "text-orange-600", bg: "bg-orange-50" },
  { label: "Certificates", value: "6", icon: Medal, accent: "text-purple-600", bg: "bg-purple-50" },
  { label: "Leaderboard Rank", value: "#4", icon: Trophy, accent: "text-sky-600", bg: "bg-sky-50" },
] as const;

const milestones = [
  { title: "First Lesson", done: true, detail: "Completed the first activity in your path." },
  { title: "Complete First Module", done: true, detail: "Finished the first full learning module." },
  { title: "Complete Learning Path", done: false, detail: "Keep moving toward a full path completion." },
  { title: "Master Coordinate Geometry", done: false, detail: "Unlock the mastery badge for the module." },
] as const;

const badges = [
  { name: "Streak Starter", category: "Momentum", icon: Flame, earned: true },
  { name: "Consistent Learner", category: "Momentum", icon: Award, earned: true },
  { name: "Quiz Finisher", category: "Assessment", icon: GraduationCap, earned: true },
  { name: "Path Builder", category: "Learning", icon: BookOpen, earned: false },
  { name: "Perfect Score", category: "Assessment", icon: Star, earned: false },
  { name: "Focus Mode", category: "Learning", icon: UserCheck, earned: false },
] as const;

const certificates = [
  { title: "Fractions Mastery", date: "Jun 21, 2026", score: "96%" },
  { title: "Linear Equations", date: "Jul 02, 2026", score: "92%" },
  { title: "Coordinate Geometry", date: "Jul 14, 2026", score: "94%" },
] as const;

const activity = [
  { title: "Completed an assessment", time: "Today • 8:42 AM" },
  { title: "Unlocked a badge", time: "Yesterday • 4:15 PM" },
  { title: "Finished a course module", time: "2 days ago • 6:05 PM" },
  { title: "Earned a certificate", time: "5 days ago • 11:20 AM" },
] as const;

function SectionTitle({ icon: Icon, title, subtitle }: { icon: LucideIcon; title: string; subtitle?: string }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-[12.5px] bg-blue-50 text-brand-600 ring-1 ring-blue-100">
          <Icon className="h-5 w-5" />
        </div>
        <Heading level={3} className="text-slate-900">
          {title}
        </Heading>
      </div>
      {subtitle ? <Text variant="body">{subtitle}</Text> : null}
    </div>
  );
}

function StatCard({ label, value, icon: Icon, accent, bg }: { label: string; value: string; icon: LucideIcon; accent: string; bg: string; }) {
  return (
    <div className="rounded-[12.5px] border border-blue-100 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{label}</p>
        <div className={`flex h-10 w-10 items-center justify-center rounded-[12.5px] ${bg}`}>
          <Icon className={`h-5 w-5 ${accent}`} />
        </div>
      </div>
      <p className="mt-4 text-2xl font-black text-slate-900">{value}</p>
    </div>
  );
}

function HeroChip({ label, value, icon: Icon }: { label: string; value: string; icon: LucideIcon }) {
  return (
    <div className="rounded-[12.5px] border border-blue-100 bg-slate-50 p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{label}</p>
        <div className="flex h-9 w-9 items-center justify-center rounded-[12.5px] bg-white text-brand-600 ring-1 ring-blue-100">
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <p className="mt-3 text-xl font-black text-slate-900">{value}</p>
    </div>
  );
}

export function AchievementsPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const filterOptions = ["All", "Momentum", "Learning", "Assessment"];

  const visibleBadges = useMemo(
    () => (selectedFilter === "All" ? badges : badges.filter((badge) => badge.category === selectedFilter)),
    [selectedFilter]
  );

  return (
    <AppFrame>
      <div className="space-y-6 pb-12">
        <section className="rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-2">
              <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Achievements</h1>
              <Text variant="body" className="max-w-3xl">
                Track your milestones, badges, certificates, and recent wins in one clean EquiX view.
              </Text>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:w-[420px]">
              <HeroChip label="Streak" value="42 days" icon={Flame} />
              <HeroChip label="Rank" value="#4" icon={Trophy} />
              <HeroChip label="Level" value="14" icon={Zap} />
            </div>
          </div>
        </section>

        <section className="rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
          <SectionTitle icon={Medal} title="Achievement Overview" subtitle="A quick summary of your learning wins." />
          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {statsSeed.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </section>

        <section className="rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
          <SectionTitle icon={Award} title="Badges" subtitle="Filter badges by category and see what you’ve earned." />
          <div className="mt-5 flex flex-wrap gap-2">
            {filterOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSelectedFilter(option)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${selectedFilter === option ? "border-brand-500 bg-blue-50 text-brand-700" : "border-blue-100 bg-white text-slate-600 hover:bg-blue-50"}`}
              >
                {option}
              </button>
            ))}
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {visibleBadges.map((badge) => {
              const Icon = badge.icon;
              return (
                <div key={badge.name} className="flex items-center gap-3 rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-[12.5px] ${badge.earned ? "bg-amber-50 text-amber-600" : "bg-white text-slate-400"}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-900">{badge.name}</p>
                    <p className="text-xs text-slate-500">{badge.category}</p>
                  </div>
                  <Badge variant="outline" className="rounded-full border-blue-100 bg-white text-slate-600">
                    {badge.earned ? "Earned" : "Locked"}
                  </Badge>
                </div>
              );
            })}
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
            <SectionTitle icon={Trophy} title="Milestones" subtitle="Simple progress markers for major learning wins." />
            <div className="mt-5 space-y-3">
              {milestones.map((milestone) => (
                <div key={milestone.title} className="flex items-start gap-3 rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
                  <div className={`mt-0.5 flex h-10 w-10 items-center justify-center rounded-[12.5px] ring-1 ${milestone.done ? "bg-emerald-50 text-emerald-600 ring-emerald-100" : "bg-white text-slate-400 ring-blue-100"}`}>
                    <ChevronRight className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{milestone.title}</p>
                    <p className="text-xs text-slate-500">{milestone.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <div className="rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
              <SectionTitle icon={CalendarDays} title="Recent Activity" subtitle="A short history of recent learning actions." />
              <div className="mt-5 space-y-3">
                {activity.map((item) => (
                  <div key={item.title} className="flex items-start gap-3 rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-[12.5px] bg-white text-brand-600 ring-1 ring-blue-100">
                      <Clock3 className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                      <p className="text-xs text-slate-500">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
              <SectionTitle icon={Star} title="Certificates" subtitle="Your latest certificates and shareable wins." />
              <div className="mt-5 space-y-3">
                {certificates.map((certificate) => (
                  <div key={certificate.title} className="rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
                    <p className="text-sm font-semibold text-slate-900">{certificate.title}</p>
                    <p className="mt-1 text-xs text-slate-500">Issued {certificate.date}</p>
                    <div className="mt-3 flex items-center justify-between text-xs font-semibold text-slate-600">
                      <span>Score {certificate.score}</span>
                      <Button variant="outline" className="h-8 px-3 text-xs">Preview</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </AppFrame>
  );
}
