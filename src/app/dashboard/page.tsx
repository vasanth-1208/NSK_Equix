import type { Metadata } from "next";
import { DashboardShell } from "../../features/dashboard";

export const metadata: Metadata = {
  title: "Dashboard | EquiX",
  description: "Premium interactive EquiX learning dashboard for signed-in users.",
};

export default function DashboardPage() {
  return <DashboardShell />;
}

