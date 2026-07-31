"use client";

import { ArrowRight, Sparkles, Target } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "../../../components/ui/Button";
import { Card } from "../../../components/ui/Card";
import { Badge } from "../../../components/ui/Badge";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { cn } from "../../../lib/utils";

export function WelcomeHero() {
  return (
    <Card tilt={false} hoverGlow={false} className="overflow-hidden border border-blue-100 bg-white/85 p-0 shadow-[0_24px_80px_rgba(37,99,235,0.1)]">
      <div className="relative overflow-hidden px-6 py-7 sm:px-8 sm:py-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(191,219,254,0.55),_transparent_35%),linear-gradient(135deg,_rgba(239,246,255,0.95),_rgba(255,255,255,0.95))]" />
        <div className="absolute -left-10 top-10 h-36 w-36 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute right-10 top-4 h-28 w-28 rounded-full bg-sky-200/50 blur-3xl" />

        <div className="relative space-y-6">
          <Badge variant="primary" className="bg-white/90 text-blue-700 border-blue-200">
            <Sparkles className="mr-1 h-3.5 w-3.5" />
            Personalized dashboard
          </Badge>

          <div className="max-w-2xl space-y-4">
            <Heading level={1} variant="primary">
              Good morning, Vasanth.
            </Heading>
            <Text variant="lead" className="max-w-xl text-slate-600">
              Your learning path is ready. Continue where you left off, unlock today’s goal, and keep your momentum
              moving.
            </Text>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-blue-100 bg-white/85 p-4 shadow-sm">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Daily goal</p>
              <p className="mt-2 text-base font-semibold text-slate-900">Finish 1 lesson</p>
              <p className="mt-1 text-sm text-slate-600">Earn 120 XP and preserve your streak.</p>
            </div>
            <div className="rounded-2xl border border-blue-100 bg-white/85 p-4 shadow-sm">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Motivation</p>
              <p className="mt-2 text-base font-semibold text-slate-900">You’re 72% through this week.</p>
              <p className="mt-1 text-sm text-slate-600">A small session now keeps tomorrow lighter.</p>
            </div>
            <div className="rounded-2xl border border-blue-100 bg-white/85 p-4 shadow-sm">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Focus</p>
              <p className="mt-2 text-base font-semibold text-slate-900">Fourier intuition</p>
              <p className="mt-1 text-sm text-slate-600">One more lesson unlocks the next checkpoint.</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" glow>
              Continue learning
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline">
              <Target className="h-4 w-4" />
              View roadmap
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
