"use client";

import { ArrowRight, Clock3 } from "lucide-react";
import { Card } from "../../../components/ui/Card";
import { Button } from "../../../components/ui/Button";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { recentlyUpdatedPaths } from "../constants";
import { cn } from "../../../lib/utils";

export function RecentlyUpdated() {
  return (
    <section className="space-y-5">
      <div>
        <Heading level={3} className="text-slate-900">
          Recently updated
        </Heading>
        <Text variant="body">Fresh and refreshed paths that are worth opening next.</Text>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2">
        {recentlyUpdatedPaths.map((course) => (
          <Card key={course.id} tilt={false} className="min-w-[320px] max-w-[320px] border border-blue-100 bg-white/85">
            <div className={cn("h-24 rounded-3xl bg-gradient-to-br", course.accent)} />
            <div className="mt-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-blue-600">{course.category}</p>
                  <p className="text-lg font-semibold text-slate-900">{course.title}</p>
                </div>
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs text-slate-500">{course.updated}</span>
              </div>
              <Text variant="body">{course.description}</Text>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Clock3 className="h-3.5 w-3.5" />
                {course.hours} hours · {course.lessons} lessons
              </div>
              <Button variant="outline" className="w-full justify-center">
                Open update
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

