export type CourseDifficulty = "Beginner" | "Intermediate" | "Advanced";
export type CourseDuration = "Short" | "Medium" | "Long";
export type CourseSort = "Recommended" | "Popular" | "Newest" | "Continue Learning";

export interface CourseNavItem {
  id: string;
  label: string;
  icon: "home" | "courses" | "practice" | "challenges" | "ai" | "achievements" | "profile" | "settings";
}

export interface LearningModule {
  title: string;
  lessons: string[];
  completedLessons: number;
}

export interface LearningPath {
  id: string;
  title: string;
  category: string;
  description: string;
  difficulty: CourseDifficulty;
  lessons: number;
  hours: number;
  progress: number;
  xp: number;
  modules: LearningModule[];
  accent: string;
  updated?: string;
}

export interface CourseCategory {
  title: string;
  description: string;
  progress: number;
  cta: string;
  accent: string;
  pathCount: number;
}

