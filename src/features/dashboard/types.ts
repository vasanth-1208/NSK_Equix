export type DashboardSectionId =
  | "home"
  | "courses"
  | "ai-assistant"
  | "continue-learning"
  | "progress"
  | "leaderboard"
  | "recommendations"
  | "categories"
  | "weekly-goals"
  | "achievements"
  | "activity";

export type DashboardIconKey =
  | "home"
  | "courses"
  | "learn"
  | "practice"
  | "challenges"
  | "ai"
  | "leaderboard"
  | "achievements"
  | "profile"
  | "settings"
  | "search"
  | "bell"
  | "streak"
  | "xp"
  | "book"
  | "timer"
  | "sparkles"
  | "calculator"
  | "code"
  | "brain"
  | "atom"
  | "flask"
  | "dna"
  | "chart"
  | "shield"
  | "lightbulb"
  | "target";

export interface DashboardNavItem {
  id: DashboardSectionId;
  label: string;
  icon: DashboardIconKey;
}

export interface ProgressStat {
  label: string;
  value: number;
  suffix: string;
  helper: string;
  icon: DashboardIconKey;
}

export interface CourseCard {
  title: string;
  lesson: string;
  progress: number;
  estimatedTime: string;
  buttonLabel: string;
  accent: string;
}

export interface RecommendationCard {
  topic: string;
  difficulty: string;
  duration: string;
  progress: number;
  summary: string;
  accent: string;
  buttonLabel: string;
}

export interface CategoryCard {
  title: string;
  summary: string;
  icon: DashboardIconKey;
  accent: string;
}

export interface WeeklyGoal {
  title: string;
  reward: string;
  xp: number;
  complete: boolean;
}

export interface AchievementItem {
  title: string;
  description: string;
  earned: boolean;
}

export interface ActivityItem {
  title: string;
  description: string;
  time: string;
  icon: DashboardIconKey;
  accent: string;
}
