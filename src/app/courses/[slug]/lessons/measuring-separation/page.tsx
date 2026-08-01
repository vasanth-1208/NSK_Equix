import { notFound } from "next/navigation";
import { CourseLearningApp } from "../../../../../features/course-learning-original/CourseLearningApp";

export const metadata = {
  title: "Measuring Separation | EquiX",
  description: "Interactive Coordinate Geometry lesson for Measuring Separation.",
};

export default async function MeasuringSeparationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug !== "coordinate-geometry") {
    notFound();
  }

  return <CourseLearningApp initialActivePage="separation" />;
}

