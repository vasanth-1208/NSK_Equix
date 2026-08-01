import type { Metadata } from "next";
import { AppFrame } from "../../features/app-shell/AppFrame";
import { ProfilePage } from "../../features/profile/ProfilePage";

export const metadata: Metadata = {
  title: "Profile | EquiX",
  description: "Review your personal identity and account information inside EquiX.",
};

export default function ProfileRoute() {
  return (
    <AppFrame>
      <ProfilePage />
    </AppFrame>
  );
}
