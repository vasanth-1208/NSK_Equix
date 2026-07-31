import type { Metadata } from "next";
import { AppFrame } from "../../features/app-shell/AppFrame";
import { RoutePage } from "../../features/app-shell/RoutePage";

export const metadata: Metadata = {
  title: "Profile | EquiX",
  description: "Review your learning profile inside EquiX.",
};

export default function ProfilePage() {
  return (
    <AppFrame>
      <RoutePage
        title="Keep your learning profile in one place"
        subtitle="Profile"
        accent="from-cyan-600 via-blue-500 to-sky-400"
        description="Check your identity, progress, and learning preferences without leaving the main navigation flow."
        bullets={["Progress snapshot", "Saved preferences", "Account overview"]}
        ctaLabel="Open settings"
        ctaHref="/settings"
      />
    </AppFrame>
  );
}
