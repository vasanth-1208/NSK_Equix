"use client";

import { ArrowRight, BookOpen, Clock3, Layers3 } from "lucide-react";
import { Card } from "../../../components/ui/Card";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Text } from "../../../components/ui/Text";
import { ProgressBadge } from "./ProgressBadge";
import { cn } from "../../../lib/utils";
import type { LearningPath } from "../types";

interface CourseCardProps {
  course: LearningPath;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card tilt={false} className="h-full overflow-hidden border border-blue-100 bg-white/85 p-0 transition">
      <div className={cn("h-32 bg-gradient-to-br transition duration-500 group-hover:scale-[1.02]", course.accent)} />
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-blue-600">{course.category}</p>
            <p className="text-lg font-semibold text-slate-900">{course.title}</p>
          </div>
          <Badge variant="outline" className="border-blue-100 bg-blue-50 text-slate-600">
            {course.difficulty}
          </Badge>
        </div>

        <Text variant="body">{course.description}</Text>

        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1">
            <BookOpen className="h-3.5 w-3.5" />
            {course.lessons} lessons
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1">
            <Clock3 className="h-3.5 w-3.5" />
            {course.hours} hours
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1">
            <Layers3 className="h-3.5 w-3.5" />
            {course.xp} XP
          </span>
        </div>

        <ProgressBadge progress={course.progress} label="Course progress" />

        <Button variant="outline" className="w-full justify-center">
          {course.progress > 0 ? "Continue" : "Start"}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}

