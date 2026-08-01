import type { Metadata } from "next";
import { PracticeStaticLabPage } from "../../../features/practice/labs/PracticeStaticLabPage";

export const metadata: Metadata = {
  title: "Parameter Visualizer | EquiX",
  description: "Explore how sliders change equations and graphs in real time.",
};

export default function ParameterVisualizerPage() {
  return (
    <PracticeStaticLabPage
      title="Parameter Visualizer"
      subtitle="Move sliders and watch equations transform in real time across multiple families."
      category="Control Lab"
      difficulty="Intermediate"
      time="11 min"
      objective="See how changing parameters affects the shape and position of graphs."
      leftSections={[
        { title: "Sliders", items: ["a coefficient", "b coefficient", "c constant", "Animation playback"] },
        { title: "Examples", items: ["y = mx + c", "Quadratics", "Circle radius", "Trig functions"] },
      ]}
      rightSections={[
        { title: "Hints", items: ["Increase one value at a time.", "Watch the vertex move.", "Compare before and after."] },
        { title: "Observations", items: ["Steeper slope", "Shifted graph", "Wider parabola", "Changed intercept"] },
      ]}
      statusItems={[
        { label: "Mode", value: "Slider lab" },
        { label: "Variables", value: "3" },
        { label: "Progress", value: "0/4" },
        { label: "Status", value: "Ready" },
      ]}
    />
  );
}
