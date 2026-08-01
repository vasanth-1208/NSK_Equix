import type { Metadata } from "next";
import { StudentHomeLegacyPage } from "../../features/student-pages/StudentHomeLegacyPage";

export const metadata: Metadata = {
  title: "Home | EquiX",
  description: "EquiX home hub with shared navigation to all learning pages.",
};

export default function HomePage() {
  return <StudentHomeLegacyPage />;
}
