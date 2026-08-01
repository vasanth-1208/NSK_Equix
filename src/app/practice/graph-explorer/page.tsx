import type { Metadata } from "next";
import { GraphExplorerLabPage } from "../../../features/practice/labs/GraphExplorerLabPage";

export const metadata: Metadata = {
  title: "Graph Explorer | EquiX",
  description: "Plot functions, compare graphs, and inspect intercepts interactively.",
};

export default function GraphExplorerPage() {
  return <GraphExplorerLabPage />;
}
