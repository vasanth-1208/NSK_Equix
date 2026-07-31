import type { Metadata } from "next";
import { AppFrame } from "../../features/app-shell/AppFrame";
import { RoutePage } from "../../features/app-shell/RoutePage";

export const metadata: Metadata = {
  title: "Assessments | EquiX",
  description: "Assessment mode for deeper problem solving.",
};

export default function ChallengesPage() {
  return (
    <AppFrame>
      <RoutePage
        title="Take on assessments that build real momentum"
        subtitle="Assessment Mode"
        accent="from-cyan-600 via-sky-500 to-blue-500"
        description="Try mixed question sets, unlock harder tracks, and keep progressing with visible milestones and rewards."
        bullets={["Timed sets", "Mixed difficulty", "Milestone rewards"]}
        ctaLabel="Open practice"
        ctaHref="/practice"
      />
    </AppFrame>
  );
}
