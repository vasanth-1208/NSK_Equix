"use client";

import { StudentManagement } from "../../../features/coordinator-dashboard/pages/StudentManagement";
import { useCoordinatorDashboard } from "../../../features/coordinator-dashboard/CoordinatorDashboardProvider";

export default function CoordinatorStudentsPage() {
  const { students } = useCoordinatorDashboard();
  return <StudentManagement students={students} />;
}
