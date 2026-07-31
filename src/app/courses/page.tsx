import type { Metadata } from "next";
import { AppFrame } from "../../features/app-shell/AppFrame";
import { CourseCatalogView } from "../../features/courses/components/CourseCatalogView";
import { getCourseCatalog } from "../../features/courses/catalog-db";

export const metadata: Metadata = {
  title: "Courses | EquiX",
  description: "Browse EquiX learning paths, recommendations, and guided course modules.",
};

export default async function CoursesPage() {
  const catalog = await getCourseCatalog();

  return (
    <AppFrame>
      <CourseCatalogView catalog={catalog} />
    </AppFrame>
  );
}
