import type { Metadata } from "next";
import { PracticeStaticLabPage } from "../../../features/practice/labs/PracticeStaticLabPage";

export const metadata: Metadata = {
  title: "Geometry Builder | EquiX",
  description: "Construct and explore geometric shapes, lines, and transformations interactively.",
};

export default function GeometryBuilderPage() {
  return (
    <PracticeStaticLabPage
      title="Geometry Builder"
      subtitle="Construct lines, circles, triangles, and transformations with precision tools."
      category="Construction Lab"
      difficulty="Intermediate"
      time="14 min"
      objective="Build geometric figures from simple tools and check each construction visually."
      leftSections={[
        { title: "Tools", items: ["Draw points", "Draw lines", "Construct circles", "Measure angles"] },
        { title: "Actions", items: ["Parallel lines", "Perpendicular lines", "Triangle builds", "Shape transforms"] },
      ]}
      rightSections={[
        { title: "Hints", items: ["Use the ruler first.", "Check angle relationships.", "Trace each construction."] },
        { title: "Checks", items: ["Line alignment", "Circle radius", "Triangle side length", "Transformation match"] },
      ]}
      statusItems={[
        { label: "Mode", value: "Construction" },
        { label: "Focus", value: "Shapes" },
        { label: "Progress", value: "0/4" },
        { label: "Status", value: "Ready" },
      ]}
    />
  );
}
