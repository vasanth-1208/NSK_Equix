"use client";

import { StudentManagement } from "../../../features/contributor-dashboard/pages/StudentManagement";
import { useContributorDashboard } from "../../../features/contributor-dashboard/ContributorDashboardProvider";

export default function ContributorStudentsPage() {
  const { students } = useContributorDashboard();
  return <StudentManagement students={students} />;
}
