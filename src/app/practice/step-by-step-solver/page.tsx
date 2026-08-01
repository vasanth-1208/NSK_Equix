import type { Metadata } from "next";
import { PracticeStaticLabPage } from "../../../features/practice/labs/PracticeStaticLabPage";

export const metadata: Metadata = {
  title: "Step-by-Step Solver | EquiX",
  description: "Solve mathematical problems one step at a time with instant feedback.",
};

export default function StepByStepSolverPage() {
  return (
    <PracticeStaticLabPage
      title="Step-by-Step Solver"
      subtitle="Solve problems one move at a time with validation, hints, and rich solution paths."
      category="Solver Lab"
      difficulty="Intermediate"
      time="13 min"
      objective="Break a problem into steps and check each move before continuing."
      leftSections={[
        { title: "Actions", items: ["Validate each step", "Detect mistakes", "Hints", "Undo / Redo"] },
        { title: "Paths", items: ["Solution history", "Multiple paths", "Step feedback", "Error spotting"] },
      ]}
      rightSections={[
        { title: "Hints", items: ["Isolate one term.", "Check both sides.", "Simplify after each step."] },
        { title: "Workflow", items: ["Plan", "Transform", "Verify", "Continue"] },
      ]}
      statusItems={[
        { label: "Mode", value: "Solution steps" },
        { label: "Focus", value: "Reasoning" },
        { label: "Progress", value: "0/4" },
        { label: "Status", value: "Ready" },
      ]}
    />
  );
}
