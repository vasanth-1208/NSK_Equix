"use client";

import { CourseCard } from "./CourseCard";
import type { LearningPath } from "../types";

export function CourseGrid({ courses }: { courses: LearningPath[] }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">All learning paths</h2>
        <p className="mt-2 text-sm text-slate-600">Browse everything available in the EquiX catalog.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}

