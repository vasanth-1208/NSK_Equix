"use client";

import { ArrowRight, BookOpen, Layers3, Clock3 } from "lucide-react";
import { Card } from "../../../components/ui/Card";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { ProgressBadge } from "./ProgressBadge";
import { cn } from "../../../lib/utils";
import type { LearningPath } from "../types";

interface LearningPathCardProps {
  course: LearningPath;
  featured?: boolean;
}

export function LearningPathCard({ course, featured = false }: LearningPathCardProps) {
  return (
    <Card tilt={false} className={cn("h-full border border-blue-100 bg-white/85", featured && "shadow-[0_24px_70px_rgba(37,99,235,0.1)]")}>
      <div className="space-y-4">
        <div className={cn("rounded-3xl bg-gradient-to-br p-5 text-white", course.accent)}>
          <div className="flex items-center justify-between gap-3">
            <Badge variant="outline" className="border-white/30 bg-white/10 text-white">
              {course.category}
            </Badge>
            {course.updated && (
              <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white">
                Updated {course.updated}
              </span>
            )}
          </div>
          <div className="mt-10 space-y-2">
            <Heading level={4} className="text-white">
              {course.title}
            </Heading>
            <p className="max-w-xl text-sm leading-relaxed text-white/90">{course.description}</p>
          </div>
        </div>

        <div className="space-y-4">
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
            <span className="rounded-full border border-blue-100 bg-white px-2.5 py-1 font-medium text-slate-600">
              {course.difficulty}
            </span>
          </div>

          <ProgressBadge progress={course.progress} label="Learning progress" />

          <div className="space-y-3 rounded-2xl border border-blue-100 bg-blue-50/40 p-4">
            {course.modules.map((module) => (
              <div key={module.title} className="space-y-2 rounded-2xl border border-white bg-white p-3 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-900">{module.title}</p>
                  <span className="text-xs text-slate-500">
                    {module.completedLessons}/{module.lessons.length} complete
                  </span>
                </div>
                <div className="h-2 rounded-full bg-blue-100">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-blue-600 to-sky-400"
                    style={{ width: `${(module.completedLessons / module.lessons.length) * 100}%` }}
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {module.lessons.map((lesson) => (
                    <span key={lesson} className="rounded-full bg-blue-50 px-2.5 py-1 text-xs text-slate-500">
                      {lesson}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <Button variant="primary" className="w-full justify-center">
            {course.progress > 0 ? "Continue path" : "Start path"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}

