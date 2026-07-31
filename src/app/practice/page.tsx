import type { Metadata } from "next";
import { AppFrame } from "../../features/app-shell/AppFrame";
import { RoutePage } from "../../features/app-shell/RoutePage";

export const metadata: Metadata = {
  title: "Practice | EquiX",
  description: "Practice exercises and drills inside EquiX.",
};

export default function PracticePage() {
  return (
    <AppFrame>
      <RoutePage
        title="Practice with short drills and instant feedback"
        subtitle="Practice Lab"
        accent="from-sky-600 via-blue-500 to-cyan-400"
        description="Work through focused exercises that sharpen speed, recall, and confidence without leaving the main learning flow."
        bullets={["Quick drills", "Immediate feedback", "Streak-friendly"]}
        ctaLabel="Start learning"
        ctaHref="/learn"
      />
    </AppFrame>
  );
}
