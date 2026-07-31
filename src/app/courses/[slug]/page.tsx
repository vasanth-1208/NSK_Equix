import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseDetailView } from "../../../features/courses/components/CourseDetailView";
import { getCourseDetailBySlug } from "../../../features/courses/course-detail-db";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "fractions") {
    return {
      title: "Fractions | EquiX",
      description: "Level-based Fractions course in the Brilliant-style layout.",
    };
  }
  if (slug === "linear-equations") {
    return {
      title: "Linear Equations | EquiX",
      description: "Interactive Linear Equations course in the Brilliant-style layout.",
    };
  }
  if (slug === "coordinate-geometry") {
    return {
      title: "Coordinate Geometry | EquiX",
      description: "Interactive Coordinate Geometry course in the Brilliant-style layout.",
    };
  }
  if (slug === "negative-numbers") {
    return {
      title: "Negative Numbers | EquiX",
      description: "Interactive Negative Numbers course in the Brilliant-style layout.",
    };
  }
  if (slug === "linear-relationships") {
    return {
      title: "Linear Relationships | EquiX",
      description: "Interactive Linear Relationships course in the Brilliant-style layout.",
    };
  }
  if (slug === "solving-equations") {
    return {
      title: "Solving Equations | EquiX",
      description: "Interactive Solving Equations course in the Brilliant-style layout.",
    };
  }
  if (slug === "exponents-and-radicals") {
    return {
      title: "Exponents and Radicals | EquiX",
      description: "Interactive Exponents and Radicals course in the Brilliant-style layout.",
    };
  }
  if (slug === "visual-algebra") {
    return {
      title: "Visual Algebra | EquiX",
      description: "Interactive Visual Algebra course in the Brilliant-style layout.",
    };
  }

  return {
    title: `${slug} | EquiX`,
    description: "Course detail page in EquiX.",
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = await getCourseDetailBySlug(slug);

  if (!detail) {
    notFound();
  }

  return (
    <CourseDetailView detail={detail} />
  );
}
