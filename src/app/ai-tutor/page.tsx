import type { Metadata } from "next";
import { AppFrame } from "../../features/app-shell/AppFrame";
import { RoutePage } from "../../features/app-shell/RoutePage";

export const metadata: Metadata = {
  title: "AI Tutor | EquiX",
  description: "Personal AI tutor experience inside EquiX.",
};

export default function AiTutorPage() {
  return (
    <AppFrame>
      <RoutePage
        title="Ask the AI tutor for help anytime"
        subtitle="AI Tutor"
        accent="from-indigo-600 via-blue-500 to-sky-400"
        description="Use the tutor to explain concepts, compare approaches, and generate the next best learning step from the page you are on."
        bullets={["Concept explanations", "Next-step guidance", "Adaptive help"]}
        ctaLabel="Open courses"
        ctaHref="/courses"
      />
    </AppFrame>
  );
}
