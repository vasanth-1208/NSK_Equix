import type { Metadata } from "next";
import { AppFrame } from "../../features/app-shell/AppFrame";
import { SettingsPage } from "../../features/settings/SettingsPage";

export const metadata: Metadata = {
  title: "Settings | EquiX",
  description: "Manage account, learning, appearance, notifications, AI tutor, and privacy settings in EquiX.",
};

export default function SettingsRoute() {
  return (
    <AppFrame>
      <SettingsPage />
    </AppFrame>
  );
}
