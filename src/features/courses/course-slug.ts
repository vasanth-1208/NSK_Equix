export function slugifyCourseTitle(title: string) {
  return title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const slugifyLessonTitle = slugifyCourseTitle;

const coordinateGeometryLandingLevels = new Set([
  "measuring-separation",
  "pythagoras",
  "circles",
]);

export function getCourseLessonRoute(courseSlug: string, levelTitle: string, lesson: string) {
  const levelSlug = slugifyCourseTitle(levelTitle);

  if (courseSlug === "coordinate-geometry" && coordinateGeometryLandingLevels.has(levelSlug)) {
    return `/courses/${courseSlug}/lessons/${levelSlug}`;
  }

  return `/courses/${courseSlug}/lessons/${slugifyCourseTitle(lesson)}`;
}
