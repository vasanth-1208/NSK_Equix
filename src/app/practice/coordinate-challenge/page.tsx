import type { Metadata } from "next";
import { CoordinateChallengeLabPage } from "../../../features/practice/labs/CoordinateChallengeLabPage";

export const metadata: Metadata = {
  title: "Coordinate Challenge | EquiX",
  description: "Practice coordinate geometry through points, distances, and midpoints.",
};

export default function CoordinateChallengePage() {
  return <CoordinateChallengeLabPage />;
}
