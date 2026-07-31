"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Sidebar } from "../../dashboard/components/Sidebar";
import { TopBar } from "../../dashboard/components/TopBar";
import { courseNavItems, allPaths, featuredPaths } from "../constants";
import type { CourseDifficulty, CourseDuration, CourseSort } from "../types";
import { CourseHeader } from "./CourseHeader";
import { AISearch } from "./AISearch";
import { FilterBar } from "./FilterBar";
import { ContinueLearning } from "./ContinueLearning";
import { LearningPathCard } from "./LearningPathCard";
import { CategorySection } from "./CategorySection";
import { RecommendationGrid } from "./RecommendationGrid";
import { RecentlyUpdated } from "./RecentlyUpdated";
import { usePrefersReducedMotion } from "../../../hooks/usePrefersReducedMotion";
import { Section } from "../../../components/layout/Section";

const AllCourses = dynamic(
  () => import("./CourseGrid").then((module) => module.CourseGrid),
  {
    ssr: false,
    loading: () => <div className="rounded-[28px] border border-blue-100 bg-white/85 p-6" />,
  }
);

export function CatalogShell() {
  const [collapsed, setCollapsed] = useState(false);
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<CourseDifficulty | "All">("All");
  const [subject, setSubject] = useState<string>("All");
  const [duration, setDuration] = useState<CourseDuration | "All">("All");
  const [sort, setSort] = useState<CourseSort>("Recommended");
  const reducedMotion = usePrefersReducedMotion();
  const topRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  const jumpToPaths = useCallback(() => {
    document.getElementById("featured-paths")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const filteredPaths = useMemo(() => {
    return allPaths.filter((course) => {
      const matchesQuery =
        !query ||
        `${course.title} ${course.description} ${course.category}`.toLowerCase().includes(query.toLowerCase());
      const matchesDifficulty = difficulty === "All" || course.difficulty === difficulty;
      const matchesSubject = subject === "All" || course.category === subject;
      const durationLabel: CourseDuration = course.hours <= 2 ? "Short" : course.hours <= 4 ? "Medium" : "Long";
      const matchesDuration = duration === "All" || durationLabel === duration;
      return matchesQuery && matchesDifficulty && matchesSubject && matchesDuration;
    });
  }, [query, difficulty, subject, duration]);

  const sortedPaths = useMemo(() => {
    const items = [...filteredPaths];
    switch (sort) {
      case "Popular":
        return items.sort((left, right) => right.xp - left.xp);
      case "Newest":
        return items.sort((left, right) => Number(Boolean(right.updated)) - Number(Boolean(left.updated)));
      case "Continue Learning":
        return items.sort((left, right) => right.progress - left.progress);
      default:
        return items;
    }
  }, [filteredPaths, sort]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(219,234,254,0.9),_transparent_36%),linear-gradient(180deg,_#ffffff_0%,_#f8fbff_100%)] text-slate-900">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute right-0 top-28 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl" />
      </div>

      <div className="relative z-10 flex min-h-screen">
        <Sidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed((value) => !value)}
          onNavigate={(id) => {
            if (id === "home") {
              router.push("/");
              return;
            }
            const element = document.getElementById(String(id));
            element?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          items={courseNavItems}
          activeId="courses"
        />

        <div className="min-w-0 flex-1">
          <TopBar
            searchQuery={query}
            onSearchQueryChange={setQuery}
            onSearchFocus={() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
          />

          <main id="courses" ref={topRef} className="space-y-8 px-4 py-6 pb-24 sm:px-6 lg:px-8">
            <CourseHeader onJumpToPaths={jumpToPaths} />

            <AISearch query={query} onQueryChange={setQuery} />

            <FilterBar
              difficulty={difficulty}
              subject={subject}
              duration={duration}
              sort={sort}
              onDifficultyChange={setDifficulty}
              onSubjectChange={setSubject}
              onDurationChange={setDuration}
              onSortChange={setSort}
            />

            <Section id="continue" className="py-0">
              <ContinueLearning />
            </Section>

            <Section id="featured-paths" className="py-0">
              <div className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900">Featured learning paths</h2>
                  <p className="mt-2 text-sm text-slate-600">Premium paths with guided modules and visible momentum.</p>
                </div>
                <div className="grid gap-4 xl:grid-cols-3">
                  {featuredPaths.map((course, index) => (
                    <motion.div
                      key={course.id}
                      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: index * 0.04 }}
                    >
                      <LearningPathCard course={course} featured />
                    </motion.div>
                  ))}
                </div>
              </div>
            </Section>

            <CategorySection />

            <Section id="all-paths" className="py-0">
              <AllCourses courses={sortedPaths} />
            </Section>

            <RecommendationGrid />

            <RecentlyUpdated />
          </main>
        </div>
      </div>
    </div>
  );
}
