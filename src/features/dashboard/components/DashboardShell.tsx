"use client";

import dynamic from "next/dynamic";
import { useMemo, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "../../../components/layout/Container";
import { Section } from "../../../components/layout/Section";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { WelcomeHero } from "./WelcomeHero";
import { AIAssistant } from "./AIAssistant";
import { ContinueLearning } from "./ContinueLearning";
import { ProgressCards } from "./ProgressCards";
import { RecommendationGrid } from "./RecommendationGrid";
import { CategoryGrid } from "./CategoryGrid";
import { WeeklyGoals } from "./WeeklyGoals";
import { AchievementPanel } from "./AchievementPanel";
import { LeaderboardPanel } from "./LeaderboardPanel";
import { dashboardNavItems } from "../constants";
import type { DashboardSectionId } from "../types";
import { usePrefersReducedMotion } from "../../../hooks/usePrefersReducedMotion";
import { cn } from "../../../lib/utils";
import { BookOpen, Home, Sparkles, Trophy, UserRound } from "lucide-react";

const ActivityFeed = dynamic(
  () => import("./ActivityFeed").then((module) => module.ActivityFeed),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-3xl border border-blue-100 bg-white/85 p-6 shadow-[0_18px_60px_rgba(37,99,235,0.08)]">
        <div className="h-5 w-40 rounded-full bg-blue-100" />
        <div className="mt-4 space-y-3">
          <div className="h-20 rounded-2xl bg-blue-50" />
          <div className="h-20 rounded-2xl bg-blue-50" />
          <div className="h-20 rounded-2xl bg-blue-50" />
        </div>
      </div>
    ),
  }
);

export function DashboardShell() {
  const [collapsed, setCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const reducedMotion = usePrefersReducedMotion();
  const assistantRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  const scrollToSection = useCallback((id: string) => {
    if (id === "courses") {
      router.push("/courses");
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [router]);

  const handleSearchFocus = useCallback(() => {
    assistantRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const mobileNav = useMemo(
    () => [
      { id: "home" as const, label: "Home", icon: Home },
      { id: "continue-learning" as const, label: "Learn", icon: BookOpen },
      { id: "ai-assistant" as const, label: "AI", icon: Sparkles },
      { id: "weekly-goals" as const, label: "Goals", icon: Trophy },
      { id: "progress" as const, label: "Profile", icon: UserRound },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(219,234,254,0.9),_transparent_36%),linear-gradient(180deg,_#ffffff_0%,_#f8fbff_100%)] text-slate-900">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute right-0 top-32 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-cyan-100/40 blur-3xl" />
      </div>

      <div className="relative z-10 flex min-h-screen">
        <Sidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed((value) => !value)}
          onNavigate={scrollToSection}
          items={dashboardNavItems}
          activeId="home"
        />

        <div className="min-w-0 flex-1">
          <TopBar
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            onSearchFocus={handleSearchFocus}
          />

          <main className="space-y-8 px-4 py-6 pb-28 sm:px-6 lg:px-8">
            <div id="home" className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
              <WelcomeHero />
              <div ref={assistantRef}>
                <AIAssistant query={searchQuery} onQueryChange={setSearchQuery} />
              </div>
            </div>

            <Section id="continue-learning" className="py-0">
              <ContinueLearning />
            </Section>

            <Section id="progress" className="py-0">
              <ProgressCards />
            </Section>

            <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
              <Section id="leaderboard" className="py-0">
                <LeaderboardPanel />
              </Section>
              <Section id="recommendations" className="py-0">
                <RecommendationGrid filter={searchQuery} />
              </Section>
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
              <Section id="categories" className="py-0">
                <CategoryGrid />
              </Section>
              <Section id="weekly-goals" className="py-0">
                <WeeklyGoals />
              </Section>
            </div>

            <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
              <Section id="achievements" className="py-0">
                <AchievementPanel />
              </Section>
              <Section id="activity" className="py-0">
                <ActivityFeed />
              </Section>
            </div>
          </main>
        </div>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-blue-100 bg-white/90 backdrop-blur-xl lg:hidden">
        <div className="grid grid-cols-5 gap-1 px-2 py-2">
          {mobileNav.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-[11px] font-medium text-slate-500 transition hover:bg-blue-50 hover:text-slate-900"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
