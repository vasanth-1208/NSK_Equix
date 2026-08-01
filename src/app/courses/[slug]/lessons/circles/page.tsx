import { notFound } from "next/navigation";
import CirclesLabPage from "../../../../../../new_pages_for_courses/prachanikal/src/components/page3_circles/CirclesPage.jsx";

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

  return <CirclesLabPage />;
}

