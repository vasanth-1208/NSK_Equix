import type { Metadata } from "next";
import { PracticeLabPage } from "../../features/practice/PracticeLabPage";

export const metadata: Metadata = {
  title: "Practice Lab | EquiX",
  description: "Interactive mathematics and STEM practice labs inside EquiX.",
};

export default function PracticePage() {
  return <PracticeLabPage />;
}
