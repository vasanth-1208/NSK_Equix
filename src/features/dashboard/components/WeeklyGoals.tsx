"use client";

import { CheckCircle2, Lock, Sparkles, Trophy } from "lucide-react";
import { Card } from "../../../components/ui/Card";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { weeklyGoals } from "../constants";
import { cn } from "../../../lib/utils";

export function WeeklyGoals() {
  const completedGoals = weeklyGoals.filter((goal) => goal.complete).length;
  const progress = Math.round((completedGoals / weeklyGoals.length) * 100);

  return (
    <div className="space-y-5">
      <div>
        <Heading level={3} className="text-slate-900">
          Weekly goals
        </Heading>
        <Text variant="body">Track active milestones and see exactly what earns you the next reward.</Text>
      </div>

      <Card tilt={false} className="border border-blue-100 bg-white/85">
        <div className="space-y-5">
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-900">Goal progress</p>
                <p className="text-sm text-slate-600">
                  {completedGoals} of {weeklyGoals.length} goals completed
                </p>
              </div>
              <div className="rounded-2xl bg-white p-3 text-blue-600 shadow-sm">
                <Trophy className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 h-2 rounded-full bg-blue-100">
              <div className="h-2 rounded-full bg-gradient-to-r from-blue-600 to-sky-400" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="space-y-3">
            {weeklyGoals.map((goal) => (
              <div
                key={goal.title}
                className={cn(
                  "flex items-start gap-3 rounded-2xl border p-4 transition",
                  goal.complete ? "border-blue-100 bg-blue-50/60" : "border-blue-100 bg-white"
                )}
              >
                <div
                  className={cn(
                    "mt-0.5 rounded-full p-1.5",
                    goal.complete ? "bg-blue-600 text-white" : "bg-blue-100 text-blue-500"
                  )}
                >
                  {goal.complete ? <CheckCircle2 className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900">{goal.title}</p>
                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-blue-600 shadow-sm">
                      {goal.xp} XP
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{goal.reward}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-4">
            <div className="flex items-center gap-2 text-blue-600">
              <Sparkles className="h-4 w-4" />
              <p className="text-sm font-semibold text-slate-900">Upcoming milestone</p>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              Complete one more session to unlock a streak booster and a roadmap shortcut.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
