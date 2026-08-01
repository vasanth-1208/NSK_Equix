import { notFound } from "next/navigation";
import { CourseLearningApp } from "../../../../../features/course-learning-original/CourseLearningApp";

export const metadata = {
  title: "Pythagoras' Theorem | EquiX",
  description: "Interactive Coordinate Geometry lesson for Pythagoras.",
};

export default async function PythagorasPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug !== "coordinate-geometry") {
    notFound();
  }

  return <CourseLearningApp initialActivePage="pythagoras" />;
}

