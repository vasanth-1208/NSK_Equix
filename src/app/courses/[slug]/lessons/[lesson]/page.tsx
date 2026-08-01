import { notFound } from "next/navigation";
import { CourseLearningApp } from "../../../../../features/course-learning-original/CourseLearningApp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; lesson: string }>;
}) {
  const { slug, lesson } = await params;

  if (slug !== "coordinate-geometry") {
    return {
      title: "Course | EquiX",
      description: "EquiX lesson page.",
    };
  }

  const lessonToPage: Record<string, "separation" | "pythagoras" | "circles"> = {
    "measuring-separation": "separation",
    pythagoras: "pythagoras",
    circles: "circles",
  };

  const activePage = lessonToPage[lesson];
  const title =
    activePage === "separation"
      ? "Measuring Separation | EquiX"
      : activePage === "pythagoras"
        ? "Pythagoras' Theorem | EquiX"
        : activePage === "circles"
          ? "Circles & Geometry | EquiX"
          : "Course | EquiX";

  return {
    title,
    description: "EquiX lesson page.",
  };
}

export default async function CourseLessonPage({
  params,
}: {
  params: Promise<{ slug: string; lesson: string }>;
}) {
  const { slug, lesson } = await params;

  if (slug !== "coordinate-geometry") {
    notFound();
  }

  const lessonToPage: Record<string, "separation" | "pythagoras" | "circles"> = {
    "measuring-separation": "separation",
    pythagoras: "pythagoras",
    circles: "circles",
  };

  const initialActivePage = lessonToPage[lesson];
  if (!initialActivePage) {
    notFound();
  }

  return <CourseLearningApp initialActivePage={initialActivePage} />;
}
