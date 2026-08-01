import type { Metadata } from "next";
import { PracticeStaticLabPage } from "../../../features/practice/labs/PracticeStaticLabPage";

export const metadata: Metadata = {
  title: "Probability Simulator | EquiX",
  description: "Experiment with randomness and probability through simulations.",
};

export default function ProbabilitySimulatorPage() {
  return (
    <PracticeStaticLabPage
      title="Probability Simulator"
      subtitle="Experiment with randomness through coins, dice, cards, spins, and random walks."
      category="Chance Lab"
      difficulty="Advanced"
      time="18 min"
      objective="Compare theoretical and experimental probability using repeated simulations."
      leftSections={[
        { title: "Experiments", items: ["Coin toss", "Dice simulator", "Live stats", "Theoretical vs experimental"] },
        { title: "Activities", items: ["Card deck", "Spinner", "Random walk", "Probability experiments"] },
      ]}
      rightSections={[
        { title: "Hints", items: ["Run more trials.", "Compare ratios.", "Watch the trend stabilize."] },
        { title: "Measures", items: ["Success rate", "Distribution", "Expected value", "Frequency"] },
      ]}
      statusItems={[
        { label: "Mode", value: "Simulation" },
        { label: "Focus", value: "Randomness" },
        { label: "Progress", value: "0/4" },
        { label: "Status", value: "Ready" },
      ]}
    />
  );
}
