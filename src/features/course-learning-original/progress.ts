const PROGRESS_PREFIX = "equix-course-progress:";

function readCourseProgress(courseSlug: string): string[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(`${PROGRESS_PREFIX}${courseSlug}`);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((value) => typeof value === "string") : [];
  } catch {
    return [];
  }
}

function writeCourseProgress(courseSlug: string, completedLevelSlugs: string[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    `${PROGRESS_PREFIX}${courseSlug}`,
    JSON.stringify(Array.from(new Set(completedLevelSlugs)))
  );
}

export function getCourseCompletedLevelSlugs(courseSlug: string): string[] {
  return readCourseProgress(courseSlug);
}

export function markCourseLevelComplete(courseSlug: string, levelSlug: string) {
  const completedLevelSlugs = readCourseProgress(courseSlug);
  if (!completedLevelSlugs.includes(levelSlug)) {
    completedLevelSlugs.push(levelSlug);
    writeCourseProgress(courseSlug, completedLevelSlugs);
  }
}

export function resetCourseProgress(courseSlug: string) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(`${PROGRESS_PREFIX}${courseSlug}`);
}

export function resetCourseLevelProgress(courseSlug: string, levelSlug: string) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const completedLevelSlugs = readCourseProgress(courseSlug).filter((slug) => slug !== levelSlug);
    if (completedLevelSlugs.length === 0) {
      window.localStorage.removeItem(`${PROGRESS_PREFIX}${courseSlug}`);
      return;
    }

    writeCourseProgress(courseSlug, completedLevelSlugs);
  } catch {
    window.localStorage.removeItem(`${PROGRESS_PREFIX}${courseSlug}`);
  }
}
