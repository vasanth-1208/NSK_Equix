import type { Metadata } from "next";
import { AppFrame } from "../../features/app-shell/AppFrame";
import { RoutePage } from "../../features/app-shell/RoutePage";

export const metadata: Metadata = {
  title: "Achievements | EquiX",
  description: "Track unlocked achievements and badges in EquiX.",
};

export default function AchievementsPage() {
  return (
    <AppFrame>
      <RoutePage
        title="Collect badges as you build skill"
        subtitle="Achievements"
        accent="from-sky-600 via-cyan-500 to-blue-400"
        description="Review unlocked badges, see what is next, and keep your progress visible as you move through the platform."
        bullets={["Unlocked badges", "Next milestones", "Progress visibility"]}
        ctaLabel="Open profile"
        ctaHref="/profile"
      />
    </AppFrame>
  );
}
