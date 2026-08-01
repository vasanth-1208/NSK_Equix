import { notFound } from "next/navigation";
import PythagorasLabPage from "../../../../../../new_pages_for_courses/prachanikal/src/components/page2_pythagoras/PythagorasPage.jsx";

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

  return <PythagorasLabPage />;
}

