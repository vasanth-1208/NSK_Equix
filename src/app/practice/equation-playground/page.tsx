import type { Metadata } from "next";
import { EquationPlaygroundLabPage } from "../../../features/practice/labs/EquationPlaygroundLabPage";

export const metadata: Metadata = {
  title: "Equation Playground | EquiX",
  description: "Practice algebra by creating, simplifying, expanding, and solving equations interactively.",
};

export default function EquationPlaygroundPage() {
  return <EquationPlaygroundLabPage />;
}
