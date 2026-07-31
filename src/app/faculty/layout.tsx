import type { ReactNode } from "react";
import { ContributorDashboardProvider } from "../../features/contributor-dashboard/ContributorDashboardProvider";
import { ContributorDashboardShell } from "../../features/contributor-dashboard/ContributorDashboardShell";

export default function ContributorLayout({ children }: { children: ReactNode }) {
  return (
    <ContributorDashboardProvider>
      <ContributorDashboardShell>{children}</ContributorDashboardShell>
    </ContributorDashboardProvider>
  );
}
