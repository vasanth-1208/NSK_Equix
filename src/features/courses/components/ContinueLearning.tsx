"use client";

import { ArrowRight, TimerReset } from "lucide-react";
import { Card } from "../../../components/ui/Card";
import { Button } from "../../../components/ui/Button";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { ProgressBadge } from "./ProgressBadge";
import { continueLearningPaths } from "../constants";
import { cn } from "../../../lib/utils";

export function ContinueLearning() {
  return (
    <section className="space-y-5">
      <div>
        <Heading level={3} className="text-slate-900">
          Continue learning
        </Heading>
        <Text variant="body">Return to the learning paths already in motion and keep momentum high.</Text>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {continueLearningPaths.map((course) => (
          <Card key={course.id} tilt={false} className="overflow-hidden border border-blue-100 bg-white/85 p-0">
            <div className={cn("h-36 bg-gradient-to-br", course.accent)} />
            <div className="space-y-4 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-blue-600">{course.category}</p>
                  <p className="text-lg font-semibold text-slate-900">{course.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{course.description}</p>
                </div>
                <span className="rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-medium text-slate-600">
                  {course.difficulty}
                </span>
              </div>

              <ProgressBadge progress={course.progress} label="Path progress" />

              <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                <span>{course.lessons} lessons</span>
                <span>{course.hours} hours</span>
                <span>{course.xp} XP earned</span>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button variant="primary" className="flex-1 justify-center">
                  Resume
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="outline" className="flex-1 justify-center">
                  <TimerReset className="h-4 w-4" />
                  Review
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

