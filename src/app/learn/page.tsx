import type { Metadata } from "next";
import { AppFrame } from "../../features/app-shell/AppFrame";
import { RoutePage } from "../../features/app-shell/RoutePage";

export const metadata: Metadata = {
  title: "Learning Path | EquiX",
  description: "Focus on guided learning paths inside EquiX.",
};

export default function LearnPage() {
  return (
    <AppFrame>
      <RoutePage
        title="Learn with guided, visual paths"
        subtitle="Learning Path"
        accent="from-blue-600 via-sky-500 to-cyan-400"
        description="Move through curated lessons with clear checkpoints, interactive examples, and an always-visible progress feel."
        bullets={["Concept-first lessons", "Visual walkthroughs", "Guided checkpoints"]}
        ctaLabel="Browse courses"
        ctaHref="/courses"
      />
    </AppFrame>
  );
}
