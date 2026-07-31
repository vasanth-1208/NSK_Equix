"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card } from "../../../components/ui/Card";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { dashboardStats } from "../constants";
import { cn } from "../../../lib/utils";
import { useInView } from "react-intersection-observer";
import type { DashboardIconKey } from "../types";
import { BookOpen, Sparkles, Target, Flame, LucideIcon } from "lucide-react";
import { usePrefersReducedMotion } from "../../../hooks/usePrefersReducedMotion";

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

function AnimatedCount({ value, reducedMotion }: { value: number; reducedMotion: boolean }) {
  const [currentValue, setCurrentValue] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setCurrentValue(value);
      return;
    }

    let frame = 0;
    const duration = 900;
    const start = performance.now();

    const update = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      setCurrentValue(Math.round(value * progress));
      if (progress < 1) {
        frame = window.requestAnimationFrame(update);
      }
    };

    frame = window.requestAnimationFrame(update);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, reducedMotion, value]);

  return <span ref={ref}>{currentValue}</span>;
}

export function ProgressCards() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {dashboardStats.map((stat, index) => {
        const Icon = iconMap[stat.icon];
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
          >
            <Card tilt={false} className="h-full border border-blue-100 bg-white/85 shadow-[0_14px_40px_rgba(37,99,235,0.06)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="mt-2 text-3xl font-bold text-slate-900">
                    <AnimatedCount value={stat.value} reducedMotion={reducedMotion} />
                    <span className="ml-1 text-base font-semibold text-slate-500">{stat.suffix}</span>
                  </p>
                  <p className="mt-2 text-sm text-slate-600">{stat.helper}</p>
                </div>
                <div className="rounded-2xl bg-blue-50 p-3 text-blue-600">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
