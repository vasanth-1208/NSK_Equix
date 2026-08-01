import type { Metadata } from "next";
import { StudentAchievementsLegacyPage } from "../../features/student-pages/StudentAchievementsLegacyPage";

export const metadata: Metadata = {
  title: "Achievements | EquiX",
  description: "Track your learning milestones and badges inside EquiX.",
};

export default function AchievementsPage() {
  return <StudentAchievementsLegacyPage />;
}
