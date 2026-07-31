"use client";

import { CourseManagement } from "../../../features/contributor-dashboard/pages/CourseManagement";
import { useContributorDashboard } from "../../../features/contributor-dashboard/ContributorDashboardProvider";

export default function ContributorCoursesPage() {
  const { courses, setCourses } = useContributorDashboard();
  return <CourseManagement courses={courses} setCourses={setCourses} />;
}
