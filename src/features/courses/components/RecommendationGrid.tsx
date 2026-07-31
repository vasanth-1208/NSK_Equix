"use client";

import dynamic from "next/dynamic";
import { ArrowRight, Sparkles } from "lucide-react";
import { Card } from "../../../components/ui/Card";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { recommendedPaths } from "../constants";
import { cn } from "../../../lib/utils";
import { CourseCard } from "./CourseCard";

const LazyDetails = dynamic(
  () => Promise.resolve(({ label }: { label: string }) => <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs text-slate-500">{label}</span>),
  { ssr: false }
);

export function RecommendationGrid() {
  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Heading level={3} className="text-slate-900">
            Recommended for you
          </Heading>
          <Text variant="body">Personalized paths based on recent progress, interests, and weak spots.</Text>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {recommendedPaths.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}

