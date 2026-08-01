import { notFound } from "next/navigation";
import { CourseLearningApp } from "../../../../../features/course-learning-original/CourseLearningApp";

export const metadata = {
  title: "Circles & Geometry | EquiX",
  description: "Interactive Coordinate Geometry lesson for Circles.",
};

export default async function CirclesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug !== "coordinate-geometry") {
    notFound();
  }

  return <CourseLearningApp initialActivePage="circles" />;
}

