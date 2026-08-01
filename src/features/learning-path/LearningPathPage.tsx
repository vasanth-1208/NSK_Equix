"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Crown,
  Lock,
  MapPinned,
  PlayCircle,
  Target,
  Trophy,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { AppFrame } from "../app-shell/AppFrame";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Heading } from "../../components/ui/Heading";
import { Text } from "../../components/ui/Text";
import {
  coordinateGeometryDetail,
  linearEquationsDetail,
  negativeNumbersDetail,
  type CourseDetail,
} from "../courses/course-detail-data";
import { cn } from "../../lib/utils";
import { slugifyCourseTitle } from "../courses/course-slug";

type LearningModule = {
  id: string;
  slug: string;
  detail: CourseDetail;
  progress: number;
  status: "complete" | "in-progress" | "locked";
  nextGoal: string;
};

const learningModules: LearningModule[] = [
  {
    id: "negative-numbers",
    slug: "negative-numbers",
    detail: negativeNumbersDetail,
    progress: 100,
    status: "complete",
    nextGoal: "Review the path before moving on.",
  },
  {
    id: "coordinate-geometry",
    slug: "coordinate-geometry",
    detail: coordinateGeometryDetail,
    progress: 38,
    status: "in-progress",
    nextGoal: 'Finish "Measuring Separation".',
  },
  {
    id: "linear-equations",
    slug: "linear-equations",
    detail: linearEquationsDetail,
    progress: 0,
    status: "locked",
    nextGoal: "Unlock after Coordinate Geometry.",
  },
  {
    id: "functions",
    slug: "functions",
    detail: {
      slug: "functions",
      title: "Functions",
      description: "Understand input-output relationships and graph patterns with confidence.",
      iconUrl: "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Introduction_to_Functions-apEPPm.png?width=204",
      lessonsCount: "48 Lessons",
      exercisesCount: "640 Exercises",
      levels: [],
      featuredLesson: "Function Basics",
      nextLesson: "Linear Equations",
      nextLessonDescription: "Unlock once the linear path is available.",
    },
    progress: 0,
    status: "locked",
    nextGoal: "Unlock after Linear Equations.",
  },
];

const milestones = [
  { title: "First Lesson", done: true, icon: Trophy },
  { title: "Complete First Module", done: true, icon: Crown },
  { title: "Complete Learning Path", done: false, icon: Zap },
  { title: "Master Coordinate Geometry", done: false, icon: Target },
];

function SectionHeader({ icon: Icon, title, subtitle }: { icon: LucideIcon; title: string; subtitle?: string }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-[12.5px] bg-blue-50 text-brand-600 ring-1 ring-blue-100">
          <Icon className="h-5 w-5" />
        </div>
        <Heading level={3} className="text-slate-900">
          {title}
        </Heading>
      </div>
      {subtitle ? <Text variant="body">{subtitle}</Text> : null}
    </div>
  );
}

function HeroStat({ label, value, icon: Icon }: { label: string; value: string; icon: LucideIcon }) {
  return (
    <div className="rounded-[18px] border border-white/70 bg-white/90 p-4 shadow-[0_14px_40px_rgba(37,99,235,0.10)] backdrop-blur-sm">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-slate-500">{label}</p>
        <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-gradient-to-br from-blue-50 to-white text-brand-600 ring-1 ring-blue-100">
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <p className="mt-3 text-[28px] font-black tracking-[-0.04em] text-slate-900">{value}</p>
    </div>
  );
}

function DetailStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{label}</p>
      <p className="mt-1 text-lg font-bold text-slate-900">{value}</p>
    </div>
  );
}

export function LearningPathPage() {
  const [selectedModuleId, setSelectedModuleId] = useState("coordinate-geometry");

  const selectedModule = useMemo(
    () => learningModules.find((module) => module.id === selectedModuleId) ?? learningModules[1],
    [selectedModuleId]
  );

  const currentLevel = selectedModule.detail.levels[0];
  const currentLesson = currentLevel?.lessons[0] ?? selectedModule.detail.featuredLesson;
  const upcomingLesson = currentLevel?.lessons[1] ?? selectedModule.detail.nextLesson;
  const nextModule = learningModules[(learningModules.findIndex((module) => module.id === selectedModule.id) + 1) % learningModules.length];
  const nextModuleIndex = learningModules.findIndex((module) => module.id === nextModule.id);
  const secondModule = learningModules[(nextModuleIndex + 1) % learningModules.length];
  const progress = selectedModule.progress;

  return (
    <AppFrame>
      <div className="space-y-6 pb-12">
        <section className="relative overflow-hidden rounded-[28px] border border-blue-100/70 bg-[linear-gradient(135deg,_rgba(255,255,255,0.98)_0%,_rgba(246,250,255,0.96)_45%,_rgba(236,244,255,0.98)_100%)] p-6 shadow-[0_24px_90px_rgba(37,99,235,0.10)] sm:p-8">
          <div className="absolute -left-8 top-8 h-28 w-28 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute right-8 top-8 h-24 w-24 rounded-full bg-sky-200/40 blur-3xl" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="rounded-full border-blue-100 bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-brand-700">
                  Guided learning path
                </Badge>
                <Badge variant="outline" className="rounded-full border-blue-100 bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500">
                  Current track
                </Badge>
              </div>

              <div className="space-y-4">
                <Heading level={1} className="text-4xl font-black tracking-[-0.05em] text-slate-900 sm:text-5xl lg:text-6xl">
                  Mathematics Journey
                </Heading>
                <Text variant="body" className="max-w-2xl text-[18px] leading-8 text-slate-600">
                  Follow a guided roadmap through each module, track progress, and resume the right lesson at the right time.
                </Text>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="rounded-full border border-blue-100 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                  Selected: <span className="text-slate-900">{selectedModule.detail.title}</span>
                </div>
                <div className="rounded-full border border-blue-100 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                  Progress: <span className="text-slate-900">{progress}%</span>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:w-[500px]">
              <HeroStat label="Overall Progress" value="38%" icon={Zap} />
              <HeroStat label="Current Level" value={currentLevel?.level ?? "Level 1"} icon={BookOpen} />
              <HeroStat label="Current Module" value={selectedModule.detail.title} icon={Target} />
              <HeroStat label="Next Milestone" value="Finish Measuring Separation" icon={Trophy} />
            </div>
          </div>
        </section>

        <section className="rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeader
            icon={MapPinned}
            title="Learning Roadmap"
            subtitle="Select a module to update the current lesson panel and module details."
          />
          <div className="mt-5 grid gap-4">
            {learningModules.map((module, index) => {
              const isActive = module.id === selectedModule.id;
              const isLocked = module.status === "locked";
              const statusLabel = module.status === "complete" ? "Complete" : module.status === "in-progress" ? "In Progress" : "Locked";
              const href = `/courses/${module.slug}`;

              return (
                <Link
                  key={module.id}
                  href={href}
                  onClick={() => setSelectedModuleId(module.id)}
                  className={cn(
                    "group flex items-center gap-4 rounded-[12.5px] border bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5",
                    isActive ? "border-brand-300 ring-1 ring-brand-100" : "border-blue-100 hover:border-brand-200",
                    isLocked && "opacity-95"
                  )}
                >
                  <div className={cn("flex h-12 w-12 items-center justify-center rounded-[12.5px] ring-1", isActive ? "bg-brand-600 text-white ring-brand-200" : module.status === "complete" ? "bg-emerald-50 text-emerald-600 ring-emerald-100" : module.status === "locked" ? "bg-slate-100 text-slate-400 ring-slate-200" : "bg-blue-50 text-brand-600 ring-blue-100")}>
                    {module.status === "complete" ? <CheckCircle2 className="h-5 w-5" /> : module.status === "locked" ? <Lock className="h-5 w-5" /> : <PlayCircle className="h-5 w-5" />}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">{index + 1}</p>
                      <Badge variant="outline" className={cn("rounded-full border-blue-100 bg-white text-slate-600", isActive && "border-brand-200 text-brand-700")}>{statusLabel}</Badge>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-3">
                      <Heading level={4} className="text-slate-900">
                        {module.detail.title}
                      </Heading>
                      <span className="text-sm text-slate-500">{module.detail.lessonsCount}</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{module.detail.description}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="hidden h-16 w-px bg-blue-100 sm:block" />
                    <div className="flex flex-col items-end gap-2 text-right">
                      <span className="text-xs font-semibold text-slate-500">{module.progress}%</span>
                      <div className="h-2 w-28 rounded-full bg-blue-100">
                        <div className={cn("h-2 rounded-full", isLocked ? "bg-slate-300" : "bg-gradient-to-r from-blue-600 to-sky-400")} style={{ width: `${Math.max(module.progress, 8)}%` }} />
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <div className="grid gap-6 md:grid-cols-[1.15fr_0.85fr]">
          <section className="rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
            <SectionHeader
              icon={BookOpen}
              title="Current Module"
              subtitle="Lessons shown for the module you selected from the roadmap."
            />

            <div className="mt-5 space-y-5">
              <div className="space-y-4 rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-700">{currentLevel?.level ?? "Level 1"}</p>
                    <h3 className="mt-1 text-xl font-black text-slate-900">{currentLevel?.title ?? selectedModule.detail.featuredLesson}</h3>
                    <p className="mt-2 text-sm text-slate-600">Tap a lesson to update the preview and continue from where you left off.</p>
                  </div>
                  <Badge variant="outline" className="rounded-full border-blue-100 bg-white text-slate-600">
                    {selectedModule.status === "locked" ? "Locked" : selectedModule.status === "complete" ? "Complete" : "In Progress"}
                  </Badge>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  {(currentLevel?.lessons ?? [selectedModule.detail.featuredLesson]).map((lesson, lessonIndex) => {
                    const isCurrent = lessonIndex === 0 && selectedModule.status !== "locked";
                    return (
                      <Link
                        key={lesson}
                        href={`/courses/${selectedModule.slug}/lessons/${slugifyCourseTitle(lesson)}`}
                        className={cn(
                          "flex w-full items-center justify-between rounded-[12.5px] border px-4 py-3 text-left transition",
                          isCurrent ? "border-brand-200 bg-white shadow-sm" : "border-blue-100 bg-white hover:border-brand-200 hover:bg-blue-50"
                        )}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span className={cn("flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold", isCurrent ? "bg-brand-600 text-white" : "bg-blue-50 text-brand-600")}>{lessonIndex + 1}</span>
                          <span className="truncate text-sm font-semibold text-slate-900">{lesson}</span>
                        </span>
                        <span className="text-xs font-semibold text-slate-500">{isCurrent ? "Resume" : "Open"}</span>
                      </Link>
                    );
                  })}
                </div>

                <div className="space-y-2 rounded-[12.5px] border border-blue-100 bg-white p-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-blue-100">
                    <div className="h-2 rounded-full bg-gradient-to-r from-blue-600 to-sky-400" style={{ width: `${progress}%` }} />
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span><Clock3 className="mr-1 inline h-3.5 w-3.5" /> Estimated time: 45 min</span>
                    <span>{selectedModule.nextGoal}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link href={`/courses/${selectedModule.slug}/lessons/${slugifyCourseTitle(currentLesson)}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700">Resume<ArrowRight className="h-4 w-4" /></Link>
                  <Link href={`/courses/${selectedModule.slug}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50">View lessons</Link>
                </div>
              </div>

              <div className="space-y-4 rounded-[12.5px] border border-blue-100 bg-white p-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Module Preview</p>
                <div className="grid gap-4 md:grid-cols-[0.95fr_1.05fr]">
                  <div className="overflow-hidden rounded-[12.5px] border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-4">
                    <img src={selectedModule.detail.iconUrl} alt={selectedModule.detail.title} className="mx-auto h-44 w-44 object-contain" />
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-brand-700">Featured lesson</p>
                      <p className="text-lg font-bold text-slate-900">{selectedModule.detail.featuredLesson}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-brand-700">Up next</p>
                      <p className="text-lg font-bold text-slate-900">{upcomingLesson}</p>
                      <p className="mt-1 text-sm text-slate-600">{selectedModule.detail.nextLessonDescription}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="space-y-6">
            <section className="rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeader icon={Target} title="Module Details" subtitle="Quick facts about the selected module." />
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <DetailStat label="Difficulty" value={selectedModule.status === "locked" ? "Locked" : "Intermediate"} />
                <DetailStat label="Lessons" value={selectedModule.detail.lessonsCount} />
                <DetailStat label="Duration" value={selectedModule.id === "coordinate-geometry" ? "2 Hours" : selectedModule.id === "linear-equations" ? "3 Hours" : "2.5 Hours"} />
                <DetailStat label="Progress" value={`${progress}%`} />
              </div>
              <div className="mt-4 rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Skills you’ll learn</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(selectedModule.id === "coordinate-geometry"
                    ? ["Plot Points", "Distance", "Midpoint", "Circles"]
                    : selectedModule.id === "linear-equations"
                      ? ["Expressions", "Variables", "Solving", "Inequalities"]
                      : ["Number Sense", "Signed Values", "Reasoning", "Arithmetic"]
                  ).map((skill) => (
                    <Badge key={skill} variant="outline" className="rounded-full border-blue-100 bg-white text-slate-700">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </section>

            <section className="rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeader icon={Trophy} title="Milestones" subtitle="Small wins that show the path is moving." />
              <div className="mt-5 space-y-3">
                {milestones.map((milestone) => {
                  const Icon = milestone.icon;
                  return (
                    <div key={milestone.title} className="flex items-center gap-3 rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
                      <div className={cn("flex h-10 w-10 items-center justify-center rounded-[12.5px] ring-1", milestone.done ? "bg-emerald-50 text-emerald-600 ring-emerald-100" : "bg-white text-slate-400 ring-blue-100")}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-slate-900">{milestone.title}</p>
                        <p className="text-xs text-slate-500">{milestone.done ? "Completed" : "In progress"}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

          </div>
        </div>

        <section className="rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeader icon={ArrowRight} title="Next Recommendation" subtitle="The next module unlocks after the current learning step is complete." />
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {[nextModule, secondModule].map((module, index) => (
              <div key={module.id} className="rounded-[12.5px] border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-700">
                  {index === 0 ? "Recommended Next" : "Also Up Next"}
                </p>
                <h3 className="mt-2 text-2xl font-black text-slate-900">{module.detail.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{module.detail.description}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link href={`/courses/${module.slug}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700">
                    Start Learning
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href={`/courses/${module.slug}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50">
                    View roadmap
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppFrame>
  );
}



