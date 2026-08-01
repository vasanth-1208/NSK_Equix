"use client";

import { EquiXBrandWordmark } from "../../../components/shared/EquiXBrandWordmark";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronDown, Home, Layers3, Lock, Menu, Sparkles, X } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import type { CourseDetail } from "../course-detail-data";
import { slugifyCourseTitle } from "../course-slug";
import { getCourseCompletedLevelSlugs, resetCourseLevelProgress, resetCourseProgress } from "../../course-learning-original/progress";

import { cn } from "../../../lib/utils";

function LevelRail({
  level,
  index,
  selected,
  completed,
  onSelect,
}: {
  level: CourseDetail["levels"][number];
  index: number;
  selected: boolean;
  completed: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -3, scale: 1.015 }}
      whileTap={{ scale: 0.99 }}
      onClick={onSelect}
      className={cn(
        "flex h-[228px] w-full flex-col self-start overflow-hidden rounded-[12.5px] border bg-white px-4 py-4 text-left shadow-[0_18px_50px_rgba(37,99,235,0.08)] transition focus:outline-none focus:ring-2 focus:ring-blue-400/50",
        completed
          ? "border-emerald-200 bg-emerald-50/20 ring-1 ring-emerald-100"
          : selected
            ? "border-blue-500/40 bg-blue-50/20 ring-1 ring-blue-200"
            : "border-slate-200 hover:border-blue-200 hover:bg-blue-50/30"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-2">
          <div className={completed ? "text-sm font-bold uppercase tracking-[0.24em] text-emerald-600" : selected ? "text-sm font-bold uppercase tracking-[0.24em] text-blue-600" : "text-sm font-bold uppercase tracking-[0.24em] text-slate-400"}>
            {level.level}
          </div>
          <div className="text-[18px] font-semibold tracking-[-0.03em] text-slate-900">{level.title}</div>
          <p className="max-w-[28ch] text-sm leading-6 text-slate-500">
            {completed
              ? "Completed. You can revisit any lesson or reset this module."
              : selected
                ? "This is your active module. Open it and keep moving."
                : `Tap to explore ${level.lessons[0]} and the lessons inside.`}
          </p>
        </div>

        <Badge
          variant={completed ? "secondary" : selected ? "primary" : "outline"}
          className={cn("shrink-0", completed ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "")}
        >
          {completed ? (
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Completed
            </span>
          ) : selected ? (
            "Active"
          ) : (
            `${String(index + 1).padStart(2, "0")}`
          )}
        </Badge>
      </div>

      <div className="mt-4 flex flex-1 content-start flex-wrap gap-2 overflow-hidden pb-2">
        {level.lessons.slice(0, 3).map((lesson, lessonIndex) => (
          <span
            key={lesson}
            className={cn(
              "max-w-full truncate rounded-full border px-3 py-1.5 text-sm transition",
              lessonIndex === 0
                ? "border-blue-500/30 bg-blue-50 text-blue-700"
                : "border-slate-200 bg-slate-50 text-slate-600"
            )}
          >
            {lesson}
          </span>
        ))}
        {level.lessons.length > 3 ? (
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-400">
            +{level.lessons.length - 3} more
          </span>
        ) : null}
      </div>

    </motion.button>
  );
}

function lessonPath(courseSlug: string, levelTitle: string, lesson: string) {
  const levelSlug = slugifyCourseTitle(levelTitle);
  if (levelSlug === "measuring-separation" || levelSlug === "pythagoras" || levelSlug === "circles") {
    return `/courses/${courseSlug}/lessons/${levelSlug}`;
  }

  return `/courses/${courseSlug}/lessons/${slugifyCourseTitle(lesson)}`;
}

export function CourseDetailView({ detail }: { detail: CourseDetail }) {
  const searchParams = useSearchParams();
  const [activeLevelIndex, setActiveLevelIndex] = useState(0);
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [isLevelModalOpen, setIsLevelModalOpen] = useState(false);
  const [completedLevelSlugs, setCompletedLevelSlugs] = useState<string[]>([]);
  const completedLevelSet = useMemo(() => new Set(completedLevelSlugs), [completedLevelSlugs]);

  const lessonTrail = useMemo(
    () =>
      detail.levels.flatMap((level) =>
        level.lessons.map((lesson) => ({
          level: level.level,
          title: lesson,
        }))
      ),
    [detail.levels]
  );

  const activeLevel = detail.levels[activeLevelIndex] ?? detail.levels[0];
  const activeLesson = activeLevel?.lessons[activeLessonIndex] ?? detail.featuredLesson;
  const activeLevelSlug = slugifyCourseTitle(activeLevel?.title ?? "");

  useEffect(() => {
    const refreshProgress = () => {
      setCompletedLevelSlugs(getCourseCompletedLevelSlugs(detail.slug));
    };

    refreshProgress();
    window.addEventListener("storage", refreshProgress);
    window.addEventListener("focus", refreshProgress);
    return () => {
      window.removeEventListener("storage", refreshProgress);
      window.removeEventListener("focus", refreshProgress);
    };
  }, [detail.slug]);

  useEffect(() => {
    const lessonParam = searchParams.get("lesson");
    if (!lessonParam) return;

    for (let levelIndex = 0; levelIndex < detail.levels.length; levelIndex += 1) {
      const lessonIndex = detail.levels[levelIndex].lessons.findIndex(
        (lesson) => lesson.toLowerCase() === lessonParam.toLowerCase()
      );
      if (lessonIndex >= 0) {
        setActiveLevelIndex(levelIndex);
        setActiveLessonIndex(lessonIndex);
        return;
      }
    }
  }, [detail.levels, searchParams]);

  useEffect(() => {
    if (!isLevelModalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsLevelModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLevelModalOpen]);

  return (
    <div className="h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_#ffffff_0%,_#f4f8ff_45%,_#eaf3ff_100%)] text-slate-900">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-blue-100/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[74px] max-w-[1600px] items-center gap-6 px-4 sm:px-6 lg:px-8">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <img src="/equix-logo.png" alt="EquiX Logo" className="h-9 w-9 object-contain" />
            <EquiXBrandWordmark size="lg" showDot={false} />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link href="/dashboard" className="flex items-center gap-2 text-[18px] text-slate-500 hover:text-slate-900">
              <Home className="h-5 w-5" />
              Home
            </Link>
            <Link href="/courses" className="relative flex items-center gap-2 text-[18px] font-semibold text-slate-900">
              <Lock className="h-5 w-5 text-slate-500" />
              Courses
              <span className="absolute -bottom-[23px] left-0 h-0.5 w-full bg-blue-600" />
            </Link>
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 md:flex">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>{completedLevelSet.size}/{detail.levels.length} completed</span>
            </div>
            <div className="hidden items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 md:flex">
              <Sparkles className="h-4 w-4 text-blue-500" />
              <span>{Math.round((completedLevelSet.size / detail.levels.length) * 100)}% progress</span>
            </div>
            <button type="button" className="rounded-full border border-blue-100 bg-white p-3 text-slate-700 shadow-sm md:hidden">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="absolute inset-x-0 bottom-0 top-[94px] overflow-hidden">
        <div className="mx-auto flex h-full max-w-[1600px] gap-8 px-4 sm:px-6 lg:px-8">
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="sticky top-[94px] h-fit w-[35%] min-w-[420px] max-w-[560px] self-start"
          >
            <div className="flex flex-col rounded-[12.5px] border border-blue-100 bg-white/95 p-8 shadow-[0_24px_70px_rgba(37,99,235,0.08)] sm:p-10">
              <div className="flex flex-col gap-8">
                <div className="space-y-8">
                  <div className="flex items-start justify-between gap-6">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[12.5px] bg-blue-50 p-3 shadow-[0_20px_40px_rgba(37,99,235,0.12)]">
                      <Image src={detail.iconUrl} alt={detail.title} fill className="object-contain p-2" sizes="96px" />
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge variant="secondary" className="rounded-full px-3 py-1">
                        Interactive path
                      </Badge>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Are you sure you want to reset the full ${detail.title} course? This will clear all saved module progress.`)) {
                            resetCourseProgress(detail.slug);
                            setCompletedLevelSlugs([]);
                          }
                        }}
                        className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
                      >
                        Reset course
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-3">
                      <h1 className="text-[40px] font-bold tracking-[-0.05em] text-slate-900 sm:text-[46px]">{detail.title}</h1>
                      <p className="max-w-[580px] text-[22px] font-medium leading-[1.45] text-slate-600">{detail.description}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-5 text-slate-900">
                      <span className="inline-flex items-center gap-2 text-[18px] font-semibold">
                        <Layers3 className="h-5 w-5 text-blue-600" />
                        {detail.lessonsCount}
                      </span>
                      <span className="inline-flex items-center gap-2 text-[18px] font-semibold">
                        <Sparkles className="h-5 w-5 text-sky-500" />
                        {detail.exercisesCount}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          <div className="h-full min-w-0 flex-1">
            <div
              className="h-full rounded-[12.5px] border border-blue-100 bg-white/80 shadow-[0_18px_50px_rgba(37,99,235,0.06)]"
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
            >
              <div className="h-full overflow-y-auto px-4 py-4 pr-3 [overscroll-behavior:contain] [scrollbar-gutter:stable] touch-pan-y">
                <div className="grid gap-4 md:grid-cols-2">
                  {detail.levels.map((level, index) => (
                    <LevelRail
                      key={level.level}
                      level={level}
                      index={index}
                      selected={index === activeLevelIndex}
                      completed={completedLevelSet.has(slugifyCourseTitle(level.title))}
                      onSelect={() => {
                        setActiveLevelIndex(index);
                        setActiveLessonIndex(0);
                        setIsLevelModalOpen(true);
                      }}
                    />
                  ))}
                </div>

                <div className="mt-4 space-y-4">
                  <div className="rounded-[12.5px] border border-blue-100 bg-white/95 p-5 shadow-[0_18px_50px_rgba(37,99,235,0.08)]">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-bold uppercase tracking-[0.22em] text-blue-600">Learning path</div>
                        <div className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-slate-900">Choose a lesson and keep moving</div>
                      </div>
                      <ChevronDown className="h-5 w-5 text-slate-400" />
                    </div>

                <div className="mt-5 grid gap-3">
                  {(detail.levels[activeLevelIndex] ?? detail.levels[0]).lessons.map((lesson, lessonIndex) => {
                    const isSelected = lessonIndex === activeLessonIndex;
                    const currentLevel = detail.levels[activeLevelIndex] ?? detail.levels[0];
                    const currentLevelSlug = slugifyCourseTitle(currentLevel.title);
                    const isLevelCompleted = completedLevelSet.has(currentLevelSlug);
                    const isCompleted = isLevelCompleted;
                    return (
                      <motion.div
                        key={lesson}
                            whileHover={{ x: 4 }}
                            whileTap={{ scale: 0.995 }}
                            className={cn(
                              "flex items-center justify-between gap-4 rounded-[12.5px] border px-4 py-3 transition",
                              isSelected
                                ? "border-blue-500/30 bg-blue-50 shadow-[0_12px_30px_rgba(37,99,235,0.10)]"
                                : "border-slate-200 bg-white hover:border-blue-200 hover:bg-blue-50/60"
                            )}
                          >
                            <button
                              type="button"
                              onClick={() => setActiveLessonIndex(lessonIndex)}
                              className="min-w-0 flex-1 text-left focus:outline-none"
                            >
                              <div className={isCompleted ? "text-sm font-bold uppercase tracking-[0.22em] text-emerald-600" : isSelected ? "text-sm font-bold uppercase tracking-[0.22em] text-blue-600" : "text-sm font-bold uppercase tracking-[0.22em] text-slate-400"}>
                                {detail.levels[activeLevelIndex]?.level ?? detail.levels[0].level}
                              </div>
                              <div className="mt-1 text-[16px] font-semibold tracking-[-0.02em] text-slate-900">{lesson}</div>
                            </button>
                            <Link
                              href={lessonPath(detail.slug, detail.levels[activeLevelIndex]?.title ?? detail.levels[0].title, lesson)}
                              className={cn(
                                "shrink-0 inline-flex items-center justify-center rounded-full px-3.5 py-1.5 text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-400/40",
                                isCompleted
                                  ? "bg-emerald-600 text-white shadow-[0_10px_28px_rgba(16,185,129,0.22)] hover:bg-emerald-700"
                                  : isSelected
                                  ? "bg-blue-600 text-white shadow-[0_10px_28px_rgba(37,99,235,0.22)] hover:bg-blue-700"
                                  : "border border-blue-200 bg-white text-blue-600 hover:border-blue-300 hover:bg-blue-50"
                              )}
                            >
                              {isCompleted ? "Completed" : isSelected ? "Continue" : "Start"}
                            </Link>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-[12.5px] border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-5 shadow-[0_18px_50px_rgba(37,99,235,0.06)]">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-lg font-semibold text-slate-900">Jump ahead</div>
                        <div className="mt-1 text-sm text-slate-500">
                          {detail.levels.length} total level{detail.levels.length === 1 ? "" : "s"} in this course
                        </div>
                      </div>
                      <ChevronDown className="h-5 w-5 text-slate-400" />
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {detail.levels.map((level, index) => (
                        <button
                          key={level.level}
                          type="button"
                          onClick={() => {
                            setActiveLevelIndex(index);
                            setActiveLessonIndex(0);
                          }}
                          className={cn(
                            "rounded-[12.5px] border px-4 py-3 text-left transition",
                            index === activeLevelIndex
                              ? "border-blue-500/30 bg-blue-50 text-blue-700"
                              : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                          )}
                        >
                          <div className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">
                            {String(index + 1).padStart(2, "0")}
                          </div>
                          <div className="mt-1 text-sm font-semibold text-inherit">{level.level}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-[0_18px_50px_rgba(37,99,235,0.08)]">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-bold uppercase tracking-[0.22em] text-blue-600">Path details</div>
                        <div className="mt-1 text-lg font-semibold tracking-[-0.03em] text-slate-900">
                          {activeLevel?.title ?? detail.title}
                        </div>
                      </div>
                      <div className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        {activeLevel?.lessons.length ?? 0} steps
                      </div>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {(activeLevel?.lessons ?? []).map((step, index) => {
                        const isActiveStep = index === activeLessonIndex;
                        return (
                          <button
                            key={`${activeLevel?.level ?? "level"}-${step}`}
                            type="button"
                            onClick={() => setActiveLessonIndex(index)}
                            className={cn(
                              "rounded-[12.5px] border px-4 py-3 text-left transition",
                              isActiveStep
                                ? "border-blue-500/30 bg-blue-50 shadow-[0_12px_30px_rgba(37,99,235,0.10)]"
                                : "border-slate-200 bg-slate-50 hover:border-blue-200 hover:bg-blue-50/50"
                            )}
                          >
                            <div className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                              Step {index + 1}
                            </div>
                            <div className={cn("mt-1 text-sm font-semibold", isActiveStep ? "text-blue-700" : "text-slate-900")}>
                              {step}
                            </div>
                            <div className="mt-1 text-xs text-slate-500">
                              {activeLevel?.level ?? ""}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isLevelModalOpen ? (
            <motion.div
              className="fixed inset-0 z-[60] bg-slate-900/20 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsLevelModalOpen(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 18 }}
                transition={{ duration: 0.2 }}
                onClick={(event) => event.stopPropagation()}
                className="absolute left-1/2 top-1/2 w-[min(92vw,720px)] -translate-x-1/2 -translate-y-1/2 rounded-[12.5px] border border-blue-100 bg-white p-6 shadow-[0_30px_90px_rgba(15,23,42,0.18)] sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-bold uppercase tracking-[0.22em] text-blue-600">{activeLevel.level}</div>
                    <h2 className="mt-2 text-3xl font-bold tracking-[-0.04em] text-slate-900">{activeLevel.title}</h2>
                    <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">{detail.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsLevelModalOpen(false)}
                    className="rounded-full border border-slate-200 bg-white p-2 text-slate-500 transition hover:text-slate-900"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {activeLevel.lessons.map((lesson, lessonIndex) => (
                    <button
                      key={lesson}
                      type="button"
                      onClick={() => setActiveLessonIndex(lessonIndex)}
                      className={cn(
                        "rounded-full border px-4 py-2 text-sm transition",
                        lessonIndex === activeLessonIndex
                          ? "border-blue-500/30 bg-blue-50 text-blue-700"
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-200 hover:bg-blue-50/60"
                      )}
                    >
                      {lesson}
                    </button>
                  ))}
                </div>

                <div className="mt-6 rounded-[12.5px] border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5">
                  <div className="text-sm font-bold uppercase tracking-[0.22em] text-blue-600">Featured lesson</div>
                  <div className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-slate-900">{activeLesson}</div>
                  <div className="mt-1 text-sm text-slate-500">Selected from {activeLevel.title}</div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href={lessonPath(detail.slug, activeLevel.title, activeLesson)}
                      className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_10px_30px_rgba(37,99,235,0.22)] transition hover:bg-blue-700"
                    >
                      Start
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Are you sure you want to reset the ${activeLevel.title} module? This will clear saved progress for this module only.`)) {
                          resetCourseLevelProgress(detail.slug, activeLevelSlug);
                          setCompletedLevelSlugs(getCourseCompletedLevelSlugs(detail.slug));
                          setActiveLessonIndex(0);
                          setIsLevelModalOpen(false);
                        }
                      }}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
                    >
                      Reset module
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>
    </div>
  );
}






















