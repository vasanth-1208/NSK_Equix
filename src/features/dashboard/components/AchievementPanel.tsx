"use client";

import { BadgeCheck, LockKeyhole, Medal } from "lucide-react";
import { Card } from "../../../components/ui/Card";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { achievements } from "../constants";
import { cn } from "../../../lib/utils";

export function AchievementPanel() {
  return (
    <div className="space-y-5">
      <div>
        <Heading level={3} className="text-slate-900">
          Achievements
        </Heading>
        <Text variant="body">Your earned badges, locked milestones, and next unlocks are all visible at a glance.</Text>
      </div>

      <Card tilt={false} className="border border-blue-100 bg-white/85">
        <div className="grid gap-3 sm:grid-cols-2">
          {achievements.map((achievement) => (
            <div
              key={achievement.title}
              className={cn(
                "rounded-2xl border p-4",
                achievement.earned ? "border-blue-100 bg-blue-50/60" : "border-blue-100 bg-white"
              )}
            >
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "rounded-2xl p-3",
                    achievement.earned ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-500"
                  )}
                >
                  {achievement.earned ? <BadgeCheck className="h-5 w-5" /> : <LockKeyhole className="h-5 w-5" />}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{achievement.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{achievement.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
