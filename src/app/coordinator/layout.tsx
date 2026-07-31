import type { ReactNode } from "react";
import { CoordinatorDashboardProvider } from "../../features/coordinator-dashboard/CoordinatorDashboardProvider";
import { CoordinatorDashboardShell } from "../../features/coordinator-dashboard/CoordinatorDashboardShell";

export default function CoordinatorLayout({ children }: { children: ReactNode }) {
  return (
    <CoordinatorDashboardProvider>
      <CoordinatorDashboardShell>{children}</CoordinatorDashboardShell>
    </CoordinatorDashboardProvider>
  );
}
