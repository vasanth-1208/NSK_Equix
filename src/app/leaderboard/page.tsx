import type { Metadata } from "next";
import { AppFrame } from "../../features/app-shell/AppFrame";
import { RoutePage } from "../../features/app-shell/RoutePage";

export const metadata: Metadata = {
  title: "Leaderboard | EquiX",
  description: "Track rankings and learning momentum in EquiX.",
};

export default function LeaderboardPage() {
  return (
    <AppFrame>
      <RoutePage
        title="See how your learning momentum stacks up"
        subtitle="Leaderboard"
        accent="from-blue-600 via-indigo-500 to-sky-400"
        description="Follow weekly rankings, compare progress, and celebrate the people keeping pace with you."
        bullets={["Weekly rankings", "XP tracking", "Friendly competition"]}
        ctaLabel="View achievements"
        ctaHref="/achievements"
      />
    </AppFrame>
  );
}
