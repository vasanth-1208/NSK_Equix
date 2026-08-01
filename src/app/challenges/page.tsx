import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Challenges | EquiX",
  description: "Interactive EquiX challenges loaded from the assessment module bundle.",
};

export default function ChallengesPage() {
  return (
    <main className="h-screen w-full overflow-hidden bg-[#0B0F19]">
      <iframe
        src="/assessment-app/index.html"
        title="EquiX Challenges"
        className="h-full w-full border-0"
      />
    </main>
  );
}
