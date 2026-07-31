import type { Metadata } from "next";
import { CatalogShell } from "../../features/courses";

export const metadata: Metadata = {
  title: "Courses | EquiX",
  description: "Browse EquiX learning paths, recommendations, and guided course modules.",
};

export default function CoursesPage() {
  return <CatalogShell />;
}

