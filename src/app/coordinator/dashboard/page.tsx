"use client";

import { DashboardHome } from "../../../features/coordinator-dashboard/pages/DashboardHome";
import { useCoordinatorDashboard } from "../../../features/coordinator-dashboard/CoordinatorDashboardProvider";

export default function CoordinatorDashboardPage() {
  const { courses, students, datasets } = useCoordinatorDashboard();
  return <DashboardHome courses={courses} students={students} datasets={datasets} />;
}
