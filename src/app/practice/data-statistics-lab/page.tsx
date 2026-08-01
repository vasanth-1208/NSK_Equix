import type { Metadata } from "next";
import { PracticeStaticLabPage } from "../../../features/practice/labs/PracticeStaticLabPage";

export const metadata: Metadata = {
  title: "Data & Statistics Lab | EquiX",
  description: "Explore datasets, summaries, and visualizations interactively.",
};

export default function DataStatisticsLabPage() {
  return (
    <PracticeStaticLabPage
      title="Data & Statistics Lab"
      subtitle="Enter datasets and explore statistical summaries and visualizations interactively."
      category="Data Lab"
      difficulty="Intermediate"
      time="16 min"
      objective="Read data, summarize it, and connect the patterns to a chart."
      leftSections={[
        { title: "Tools", items: ["Datasets", "Histograms", "Scatter plots", "Regression"] },
        { title: "Metrics", items: ["Mean", "Median", "Mode", "Line graphs"] },
      ]}
      rightSections={[
        { title: "Hints", items: ["Scan the center first.", "Look for clusters.", "Compare spread and trend."] },
        { title: "Checks", items: ["Summary value", "Best-fit line", "Outlier spot", "Chart match"] },
      ]}
      statusItems={[
        { label: "Mode", value: "Data lab" },
        { label: "Focus", value: "Summaries" },
        { label: "Progress", value: "0/4" },
        { label: "Status", value: "Ready" },
      ]}
    />
  );
}
