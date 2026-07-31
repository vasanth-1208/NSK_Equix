import type { Metadata } from "next";
import { AppFrame } from "../../features/app-shell/AppFrame";
import { RoutePage } from "../../features/app-shell/RoutePage";

export const metadata: Metadata = {
  title: "Settings | EquiX",
  description: "Adjust account and learning preferences in EquiX.",
};

export default function SettingsPage() {
  return (
    <AppFrame>
      <RoutePage
        title="Adjust your EquiX experience"
        subtitle="Settings"
        accent="from-blue-500 via-sky-500 to-cyan-400"
        description="Manage account options, learning preferences, and interface settings from a dedicated page that stays connected to the same bar."
        bullets={["Account controls", "Learning preferences", "Interface options"]}
        ctaLabel="Go home"
        ctaHref="/dashboard"
      />
    </AppFrame>
  );
}
