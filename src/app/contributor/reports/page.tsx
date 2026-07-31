"use client";

import { Reports } from "../../../features/contributor-dashboard/pages/Reports";
import { useContributorDashboard } from "../../../features/contributor-dashboard/ContributorDashboardProvider";

export default function ContributorReportsPage() {
  const { students, courses } = useContributorDashboard();
  return <Reports students={students} courses={courses} />;
}
