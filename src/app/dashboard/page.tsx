import type { Metadata } from "next";
import { AppFrame } from "../../features/app-shell/AppFrame";
import { RoutePage } from "../../features/app-shell/RoutePage";

export const metadata: Metadata = {
  title: "Home | EquiX",
  description: "EquiX home hub with shared navigation to all learning pages.",
};

export default function HomePage() {
  return (
    <AppFrame>
      <RoutePage
        title="Welcome to EquiX"
        subtitle="Home"
        accent="from-blue-600 via-sky-500 to-cyan-400"
        description="Use the shared navigation bar to move between your learning hub, courses, practice, assessments, achievements, and progress pages."
        bullets={["Shared navigation", "Separate sub pages", "Light mode only"]}
        ctaLabel="Open courses"
        ctaHref="/courses"
      />
    </AppFrame>
  );
}
