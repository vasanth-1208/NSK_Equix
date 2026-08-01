import { notFound } from "next/navigation";
import MeasuringSeparationLabPage from "../../../../../../new_pages_for_courses/prachanikal/src/components/page1_separation/MeasuringSeparationPage.jsx";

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

  return <MeasuringSeparationLabPage />;
}

