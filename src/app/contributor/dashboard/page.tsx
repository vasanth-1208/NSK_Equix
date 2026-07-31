"use client";

import { DashboardHome } from "../../../features/contributor-dashboard/pages/DashboardHome";
import { useContributorDashboard } from "../../../features/contributor-dashboard/ContributorDashboardProvider";

export default function ContributorDashboardPage() {
  const { courses, students, datasets } = useContributorDashboard();
  return <DashboardHome courses={courses} students={students} datasets={datasets} />;
}
