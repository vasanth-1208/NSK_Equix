import type { Metadata } from "next";
import { LearningPathPage } from "../../features/learning-path/LearningPathPage";

export const metadata: Metadata = {
  title: "Learning Path | EquiX",
  description: "Track your current module, roadmap, milestones, and next recommendation inside EquiX.",
};

export default function LearnPage() {
  return <LearningPathPage />;
}
