"use client";

import { ArrowRight, TimerReset } from "lucide-react";
import { Card } from "../../../components/ui/Card";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { continueCourse } from "../constants";
import { cn } from "../../../lib/utils";

export function ContinueLearning() {
  return (
    <Card tilt={false} className="border border-blue-100 bg-white/85 shadow-[0_18px_60px_rgba(37,99,235,0.08)]">
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-[linear-gradient(135deg,_rgba(37,99,235,0.12),_rgba(14,165,233,0.12),_rgba(255,255,255,0.95))] p-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.55),_transparent_28%)]" />
          <div className="relative flex h-full min-h-[220px] flex-col justify-between">
            <div className="flex items-center justify-between">
              <Badge variant="primary" className="bg-white/85 text-blue-700 border-blue-200">
                Featured course
              </Badge>
              <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 shadow-sm">
                Preview
              </span>
            </div>
            <div className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-lg shadow-blue-100/30">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-sky-400 text-lg font-black text-white">
                  ∑
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{continueCourse.lesson}</p>
                  <p className="text-sm text-slate-600">{continueCourse.title}</p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{continueCourse.progress}% complete</span>
                  <span>{continueCourse.estimatedTime}</span>
                </div>
                <div className="h-2 rounded-full bg-blue-100">
                  <div
                    className={cn("h-2 rounded-full bg-gradient-to-r", continueCourse.accent)}
                    style={{ width: `${continueCourse.progress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5 p-1 lg:p-2">
          <div className="space-y-3">
            <Heading level={3} className="text-slate-900">
              Continue learning
            </Heading>
            <Text variant="body">
              Resume the lesson you were already building momentum on and move straight to the next checkpoint.
            </Text>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Lesson</p>
              <p className="mt-2 text-base font-semibold text-slate-900">Harmonic synthesis</p>
              <p className="mt-1 text-sm text-slate-600">Explore how coefficients shape the final waveform.</p>
            </div>
            <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Next step</p>
              <p className="mt-2 text-base font-semibold text-slate-900">Open the quiz</p>
              <p className="mt-1 text-sm text-slate-600">Practice the concept before unlocking the next path.</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" glow>
              Resume
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline">
              <TimerReset className="h-4 w-4" />
              Review first
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
