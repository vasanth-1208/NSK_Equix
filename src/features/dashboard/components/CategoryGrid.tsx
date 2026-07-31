"use client";

import { motion } from "framer-motion";
import { Card } from "../../../components/ui/Card";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { categories } from "../constants";
import { cn } from "../../../lib/utils";
import type { DashboardIconKey } from "../types";
import {
  Atom,
  Brain,
  Calculator,
  Code2,
  FlaskConical,
  GitBranch,
  LineChart,
  Lightbulb,
  LucideIcon,
  Sparkles,
} from "lucide-react";

const iconMap: Record<DashboardIconKey, LucideIcon> = {
  home: Calculator,
  courses: Calculator,
  learn: Calculator,
  practice: Lightbulb,
  challenges: Sparkles,
  ai: Brain,
  leaderboard: LineChart,
  achievements: Sparkles,
  profile: GitBranch,
  settings: Code2,
  search: Lightbulb,
  bell: Sparkles,
  streak: Sparkles,
  xp: Sparkles,
  book: Calculator,
  timer: Lightbulb,
  sparkles: Sparkles,
  calculator: Calculator,
  code: Code2,
  brain: Brain,
  atom: Atom,
  flask: FlaskConical,
  dna: GitBranch,
  chart: LineChart,
  shield: Lightbulb,
  lightbulb: Lightbulb,
  target: Sparkles,
};

export function CategoryGrid() {
  return (
    <div className="space-y-5">
      <div>
        <Heading level={3} className="text-slate-900">
          Categories
        </Heading>
        <Text variant="body">Jump into the subject that matches your current learning momentum.</Text>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((category, index) => {
          const Icon = iconMap[category.icon];
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
            >
              <Card tilt={false} className="h-full border border-blue-100 bg-white/85 p-0">
                <div className="flex items-start gap-4 p-5">
                  <div className={cn("rounded-2xl bg-gradient-to-br p-3 text-white shadow-lg", category.accent)}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-slate-900">{category.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{category.summary}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
