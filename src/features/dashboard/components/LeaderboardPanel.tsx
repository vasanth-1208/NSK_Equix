"use client";

import { Award, Crown, Medal } from "lucide-react";
import { Card } from "../../../components/ui/Card";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";

const leaderboardRows = [
  { name: "Aarav", role: "You", xp: 1240, accent: "bg-blue-600 text-white", icon: Crown },
  { name: "Maya", role: "Mathematics", xp: 1180, accent: "bg-sky-100 text-sky-600", icon: Medal },
  { name: "Kabir", role: "AI Tutor", xp: 1135, accent: "bg-cyan-100 text-cyan-600", icon: Award },
];

export function LeaderboardPanel() {
  return (
    <section id="leaderboard" className="space-y-5">
      <div>
        <Heading level={3} className="text-slate-900">
          Leaderboard
        </Heading>
        <Text variant="body">Compare your momentum with the most active learners this week.</Text>
      </div>

      <Card tilt={false} className="border border-blue-100 bg-white/85">
        <div className="space-y-3">
          {leaderboardRows.map((row, index) => {
            const Icon = row.icon;
            return (
              <div key={row.name} className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-white p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-900">{row.name}</p>
                  <p className="text-sm text-slate-500">{row.role}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-900">{row.xp} XP</p>
                  <p className="text-xs text-slate-400">Rank {index + 1}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </section>
  );
}

