import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Assessments | EquiX",
  description: "Interactive EquiX assessments loaded from the assessment module bundle.",
};

export default function AssessmentsPage() {
  return (
    <main className="h-screen w-full overflow-hidden bg-[#0B0F19]">
      <iframe
        src="/assessment-app/index.html"
        title="EquiX Assessments"
        className="h-full w-full border-0"
      />
    </main>
  );
}
