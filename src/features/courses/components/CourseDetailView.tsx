"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, Home, Layers3, Lock, Menu, Sparkles, X } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import type { CourseDetail } from "../course-detail-data";
import { buildAuthHref } from "../../../lib/auth-session";
import { cn } from "../../../lib/utils";

function LevelRail({
  level,
  index,
  selected,
  onSelect,
}: {
  level: CourseDetail["levels"][number];
  index: number;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={onSelect}
      className={cn(
        "flex h-[168px] w-full flex-col self-start overflow-hidden rounded-[12.5px] border bg-white px-4 py-3.5 text-left shadow-[0_18px_50px_rgba(37,99,235,0.08)] transition focus:outline-none focus:ring-2 focus:ring-blue-400/50",
        selected ? "border-blue-500/40 ring-1 ring-blue-200" : "border-slate-200 hover:border-blue-200"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className={selected ? "text-sm font-bold uppercase tracking-[0.24em] text-blue-600" : "text-sm font-bold uppercase tracking-[0.24em] text-slate-400"}>
            {level.level}
          </div>
          <div className="mt-1 text-[18px] font-semibold tracking-[-0.03em] text-slate-900">{level.title}</div>
        </div>

        <Badge variant={selected ? "primary" : "outline"} className="shrink-0">
          {selected ? "Active" : `${String(index + 1).padStart(2, "0")}`}
        </Badge>
      </div>

      <div className="mt-3 flex flex-1 content-start flex-wrap gap-2 overflow-hidden">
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

export function CourseDetailView({ detail }: { detail: CourseDetail }) {
  const [activeLevelIndex, setActiveLevelIndex] = useState(0);
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [isLevelModalOpen, setIsLevelModalOpen] = useState(false);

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
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="text-[34px] font-[700] tracking-[-0.06em] text-slate-900">EquiX</span>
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
            <Link
              href={buildAuthHref("/signup/student", `/courses/${detail.slug}`)}
              className="rounded-full border border-transparent bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(37,99,235,0.22)] transition hover:shadow-[0_14px_36px_rgba(37,99,235,0.28)]"
            >
              Start trial
            </Link>
            <div className="hidden items-center gap-2 rounded-full border border-blue-100 bg-white px-5 py-3 text-[22px] font-bold text-slate-900 md:flex">
              1 <span className="text-amber-500">⌛</span>
            </div>
            <div className="hidden items-center gap-2 rounded-full border border-blue-100 bg-white px-5 py-3 text-[22px] font-bold text-slate-900 md:flex">
              1 <span className="text-lime-500">⚡</span>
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
                    <Badge variant="secondary" className="rounded-full px-3 py-1">
                      Interactive path
                    </Badge>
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
                <div className="grid gap-3 md:grid-cols-2">
                  {detail.levels.map((level, index) => (
                    <LevelRail
                      key={level.level}
                      level={level}
                      index={index}
                      selected={index === activeLevelIndex}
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
                        return (
                          <motion.button
                            key={lesson}
                            type="button"
                            whileHover={{ x: 4 }}
                            whileTap={{ scale: 0.995 }}
                            onClick={() => setActiveLessonIndex(lessonIndex)}
                            className={cn(
                              "flex items-center justify-between rounded-[12.5px] border px-4 py-3 text-left transition focus:outline-none focus:ring-2 focus:ring-blue-400/40",
                              isSelected
                                ? "border-blue-500/30 bg-blue-50 shadow-[0_12px_30px_rgba(37,99,235,0.10)]"
                                : "border-slate-200 bg-white hover:border-blue-200 hover:bg-blue-50/60"
                            )}
                          >
                            <div className="min-w-0">
                              <div className={isSelected ? "text-sm font-bold uppercase tracking-[0.22em] text-blue-600" : "text-sm font-bold uppercase tracking-[0.22em] text-slate-400"}>
                                {detail.levels[activeLevelIndex]?.level ?? detail.levels[0].level}
                              </div>
                              <div className="mt-1 text-[16px] font-semibold tracking-[-0.02em] text-slate-900">{lesson}</div>
                            </div>
                            <div className="ml-4 shrink-0">
                              <Badge variant={isSelected ? "primary" : "outline"}>{isSelected ? "Continue" : "Start"}</Badge>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-[12.5px] border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-5 shadow-[0_18px_50px_rgba(37,99,235,0.06)]">
                    <div className="flex items-center justify-between">
                      <div className="text-lg font-semibold text-slate-900">Jump ahead</div>
                      <ChevronDown className="h-5 w-5 text-slate-400" />
                    </div>
                    <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-600">
                      {detail.levels.slice(0, 3).map((level, index) => (
                        <button
                          key={level.level}
                          type="button"
                          onClick={() => {
                            setActiveLevelIndex(index);
                            setActiveLessonIndex(0);
                          }}
                          className="rounded-full border border-slate-200 bg-white px-4 py-2 transition hover:border-blue-300 hover:text-blue-700"
                        >
                          {level.level}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-[0_18px_50px_rgba(37,99,235,0.08)]">
                    <div className="text-sm font-bold uppercase tracking-[0.22em] text-blue-600">Path details</div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {lessonTrail.slice(0, 6).map((step, index) => (
                        <div key={`${step.level}-${step.title}`} className="rounded-[12.5px] border border-slate-200 bg-slate-50 px-4 py-3">
                          <div className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Step {index + 1}</div>
                          <div className="mt-1 text-sm font-semibold text-slate-900">{step.title}</div>
                          <div className="mt-1 text-xs text-slate-500">{step.level}</div>
                        </div>
                      ))}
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
                  <div className="mt-5">
                    <Link
                      href={buildAuthHref("/signup/student", `/courses/${detail.slug}?lesson=${encodeURIComponent(activeLesson)}`)}
                      className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(37,99,235,0.22)] transition hover:bg-blue-700"
                    >
                      Start
                      <ArrowRight className="h-4 w-4" />
                    </Link>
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
