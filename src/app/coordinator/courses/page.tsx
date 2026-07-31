"use client";

import { CourseManagement } from "../../../features/coordinator-dashboard/pages/CourseManagement";
import { useCoordinatorDashboard } from "../../../features/coordinator-dashboard/CoordinatorDashboardProvider";

export default function CoordinatorCoursesPage() {
  const { courses, setCourses } = useCoordinatorDashboard();
  return <CourseManagement courses={courses} setCourses={setCourses} />;
}
