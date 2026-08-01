import type { Metadata } from "next";
import { PracticeStaticLabPage } from "../../../features/practice/labs/PracticeStaticLabPage";

export const metadata: Metadata = {
  title: "Number Line Explorer | EquiX",
  description: "Interact with a dynamic number line for integers, fractions, decimals, and inequalities.",
};

export default function NumberLineExplorerPage() {
  return (
    <PracticeStaticLabPage
      title="Number Line Explorer"
      subtitle="Move along a dynamic number line and explore integers, fractions, and inequalities."
      category="Number Lab"
      difficulty="Foundational"
      time="9 min"
      objective="Build number sense on a number line and connect values to distance and order."
      leftSections={[
        { title: "Tools", items: ["Drag numbers", "Absolute value", "Interval notation", "Inequalities"] },
        { title: "Practice", items: ["Integers", "Fractions", "Decimals", "Ordering values"] },
      ]}
      rightSections={[
        { title: "Hints", items: ["Compare left and right.", "Count steps carefully.", "Watch open and closed bounds."] },
        { title: "Checks", items: ["Correct placement", "Order comparison", "Boundary choice", "Distance value"] },
      ]}
      statusItems={[
        { label: "Mode", value: "Number line" },
        { label: "Focus", value: "Order" },
        { label: "Progress", value: "0/4" },
        { label: "Status", value: "Ready" },
      ]}
    />
  );
}
