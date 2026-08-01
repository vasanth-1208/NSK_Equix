import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, Layers3, Sparkles } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import type { CourseDetail } from "../course-detail-data";
import { slugifyCourseTitle } from "../course-slug";
import { cn } from "../../../lib/utils";

type CourseLessonViewProps = {
  detail: CourseDetail;
  lessonSlug: string;
};

type LessonMatch = {
  levelIndex: number;
  lessonIndex: number;
  lesson: string;
  isLevelLanding: boolean;
};

function findLesson(detail: CourseDetail, lessonSlug: string): LessonMatch {
  for (let levelIndex = 0; levelIndex < detail.levels.length; levelIndex += 1) {
    const level = detail.levels[levelIndex];
    const levelSlug = slugifyCourseTitle(level.title);

    if (lessonSlug === levelSlug) {
      return { levelIndex, lessonIndex: 0, lesson: level.title, isLevelLanding: true };
    }

    const lessonIndex = level.lessons.findIndex((lesson) => slugifyCourseTitle(lesson) === lessonSlug);
    if (lessonIndex >= 0) {
      return { levelIndex, lessonIndex, lesson: level.lessons[lessonIndex], isLevelLanding: false };
    }
  }

  return {
    levelIndex: 0,
    lessonIndex: 0,
    lesson: detail.featuredLesson,
    isLevelLanding: false,
  };
}

function lessonPath(courseSlug: string, levelTitle: string, lesson: string) {
  const levelSlug = slugifyCourseTitle(levelTitle);
  if (levelSlug === "measuring-separation") {
    return `/courses/${courseSlug}/lessons/${levelSlug}`;
  }

  return `/courses/${courseSlug}/lessons/${slugifyCourseTitle(lesson)}`;
}

export function CourseLessonView({ detail, lessonSlug }: CourseLessonViewProps) {
  const matched = findLesson(detail, lessonSlug);
  const level = detail.levels[matched.levelIndex] ?? detail.levels[0];
  const lessons = level?.lessons ?? [detail.featuredLesson];
  const lesson = matched.lesson;
  const lessonIndex = matched.lessonIndex;
  const previousLesson = lessonIndex > 0 ? lessons[lessonIndex - 1] : null;
  const nextLevel = lessonIndex + 1 < lessons.length ? level : detail.levels[matched.levelIndex + 1];
  const nextLesson = lessons[lessonIndex + 1] ?? nextLevel?.lessons[0] ?? detail.nextLesson;
  const displayTitle = matched.isLevelLanding ? level.title : lesson;

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#ffffff_0%,_#f4f8ff_45%,_#eaf3ff_100%)] text-slate-900">
      <header className="sticky top-0 z-50 border-b border-blue-100/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[74px] max-w-[1600px] items-center gap-6 px-4 sm:px-6 lg:px-8">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="text-[34px] font-[700] tracking-[-0.06em] text-slate-900">EquiX</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link href="/dashboard" className="flex items-center gap-2 text-[18px] text-slate-500 hover:text-slate-900">
              <ChevronLeft className="h-5 w-5" />
              Home
            </Link>
            <Link href="/courses" className="relative flex items-center gap-2 text-[18px] font-semibold text-slate-900">
              <BookOpen className="h-5 w-5 text-slate-500" />
              Courses
              <span className="absolute -bottom-[23px] left-0 h-0.5 w-full bg-blue-600" />
            </Link>
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <Link
              href={`/courses/${detail.slug}`}
              className="rounded-full border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50"
            >
              Back to course
            </Link>
            <Link
              href={lessonPath(detail.slug, level.title, nextLesson)}
              className="rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(37,99,235,0.22)] transition hover:shadow-[0_14px_36px_rgba(37,99,235,0.28)]"
            >
              Continue
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1600px] gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
        <aside className="space-y-6">
          <section className="rounded-[12.5px] border border-blue-100 bg-white p-6 shadow-[0_18px_50px_rgba(37,99,235,0.08)]">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-4">
                <div className="relative h-24 w-24 overflow-hidden rounded-[12.5px] bg-blue-50 p-3 shadow-[0_20px_40px_rgba(37,99,235,0.12)]">
                  <Image src={detail.iconUrl} alt={detail.title} fill className="object-contain p-2" sizes="96px" />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-600">Lesson page</p>
                  <h1 className="mt-2 text-3xl font-bold tracking-[-0.04em] text-slate-900">{detail.title}</h1>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{detail.description}</p>
                </div>
              </div>
              <Badge variant="secondary" className="rounded-full px-3 py-1">
                {level.level}
              </Badge>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Lessons</div>
                <div className="mt-1 flex items-center gap-2 text-lg font-semibold text-slate-900">
                  <Layers3 className="h-4 w-4 text-blue-600" />
                  {detail.lessonsCount}
                </div>
              </div>
              <div className="rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Exercises</div>
                <div className="mt-1 flex items-center gap-2 text-lg font-semibold text-slate-900">
                  <Sparkles className="h-4 w-4 text-sky-500" />
                  {detail.exercisesCount}
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-[12.5px] border border-blue-100 bg-white p-6 shadow-[0_18px_50px_rgba(37,99,235,0.08)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-600">Current level</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-slate-900">{level.title}</h2>
              </div>
              <Badge variant="outline" className="rounded-full border-blue-100 bg-white text-slate-600">
                {level.level}
              </Badge>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
              <div className="space-y-3">
                {lessons.map((lessonItem, index) => {
                  const isActive = lessonItem === lesson;
                  return (
                    <Link
                      key={lessonItem}
                      href={lessonPath(detail.slug, level.title, lessonItem)}
                      className={cn(
                        "flex items-center justify-between rounded-[12.5px] border px-4 py-3 transition",
                        isActive
                          ? "border-blue-500/30 bg-blue-50 shadow-[0_12px_30px_rgba(37,99,235,0.10)]"
                          : "border-slate-200 bg-white hover:border-blue-200 hover:bg-blue-50/60"
                      )}
                    >
                      <span className="min-w-0 text-sm font-semibold text-slate-900">{lessonItem}</span>
                      <span className="ml-3 shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                        {isActive ? "Open" : `${String(index + 1).padStart(2, "0")}`}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="rounded-[12.5px] border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-5">
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-600">Module preview</p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-slate-900">{lesson}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  This preview stays in view while you move through the module, making better use of the right side of the screen.
                </p>

                <div className="mt-5 grid gap-3">
                  <div className="rounded-[12.5px] border border-blue-100 bg-white p-4">
                    <div className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Lesson position</div>
                    <div className="mt-1 text-lg font-semibold text-slate-900">
                      {String(lessonIndex + 1).padStart(2, "0")} of {lessons.length}
                    </div>
                  </div>
                  <div className="rounded-[12.5px] border border-blue-100 bg-white p-4">
                    <div className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Next lesson</div>
                    <div className="mt-1 text-lg font-semibold text-slate-900">{nextLesson ?? detail.nextLesson}</div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={lessonPath(detail.slug, level.title, lesson)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(37,99,235,0.22)] transition hover:bg-blue-700"
                  >
                    <ArrowRight className="h-4 w-4" />
                    Open lesson
                  </Link>
                  <Link
                    href={lessonPath(detail.slug, nextLevel?.title ?? level.title, nextLesson)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2.5 text-sm font-semibold text-blue-600 transition hover:border-blue-300 hover:bg-blue-50"
                  >
                    Continue
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </aside>

        <section className="space-y-6">
          <div className="rounded-[12.5px] border border-blue-100 bg-white p-6 shadow-[0_18px_50px_rgba(37,99,235,0.08)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-600">Featured lesson</p>
                <h2 className="mt-2 text-4xl font-bold tracking-[-0.05em] text-slate-900">{displayTitle}</h2>
                <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
                  {level.title} is now its own page. Use this space to focus on {displayTitle.toLowerCase()} without the rest of the course crowding the view.
                </p>
              </div>
              <Badge variant="primary" className="rounded-full px-4 py-2">
                {level.level}
              </Badge>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Focus</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">{displayTitle}</p>
                <p className="mt-1 text-sm text-slate-600">Single-lesson page, one topic at a time.</p>
              </div>
              <div className="rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Level</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">{level.title}</p>
                <p className="mt-1 text-sm text-slate-600">Everything related to this level stays nearby.</p>
              </div>
              <div className="rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Course</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">{detail.title}</p>
                <p className="mt-1 text-sm text-slate-600">You can return to the full course anytime.</p>
              </div>
            </div>
          </div>

          <div className="rounded-[12.5px] border border-blue-100 bg-white p-6 shadow-[0_18px_50px_rgba(37,99,235,0.08)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-600">Lesson path</p>
                <h3 className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-slate-900">Keep moving through this lesson set</h3>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <span className="hidden sm:inline">Current:</span>
                <Badge variant="outline" className="rounded-full border-blue-100 bg-white text-slate-600">{displayTitle}</Badge>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {lessons.map((lessonItem) => {
                const isActive = lessonItem === lesson;
                return (
                  <Link
                    key={lessonItem}
                    href={lessonPath(detail.slug, level.title, lessonItem)}
                    className={cn(
                      "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition",
                      isActive
                        ? "bg-blue-600 text-white shadow-[0_10px_28px_rgba(37,99,235,0.22)]"
                        : "border border-blue-200 bg-white text-blue-600 hover:border-blue-300 hover:bg-blue-50"
                    )}
                  >
                    {lessonItem}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Link
              href={previousLesson ? lessonPath(detail.slug, level.title, previousLesson) : `/courses/${detail.slug}`}
              className="rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-[0_18px_50px_rgba(37,99,235,0.08)] transition hover:bg-blue-50"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Previous</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">{previousLesson ?? detail.title}</p>
                </div>
                <ChevronLeft className="h-5 w-5 text-slate-400" />
              </div>
            </Link>

            <Link
              href={lessonPath(detail.slug, nextLevel?.title ?? level.title, nextLesson)}
              className="rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-[0_18px_50px_rgba(37,99,235,0.08)] transition hover:bg-blue-50"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Next</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">{nextLesson ?? detail.nextLesson}</p>
                </div>
                <ChevronRight className="h-5 w-5 text-slate-400" />
              </div>
            </Link>
          </div>

          <div className="rounded-[12.5px] border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-6 shadow-[0_18px_50px_rgba(37,99,235,0.06)]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-600">Continue here</p>
                <h3 className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-slate-900">Open the next page when you’re ready</h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Each lesson now has its own page, so the course stays clean and the learning flow is easier to follow.</p>
              </div>
              <Link
                href={`/courses/${detail.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(37,99,235,0.22)] transition hover:bg-blue-700"
              >
                Back to course
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

