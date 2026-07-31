"use client";

import { Reports } from "../../../features/coordinator-dashboard/pages/Reports";
import { useCoordinatorDashboard } from "../../../features/coordinator-dashboard/CoordinatorDashboardProvider";

export default function CoordinatorReportsPage() {
  const { students, courses } = useCoordinatorDashboard();
  return <Reports students={students} courses={courses} />;
}
