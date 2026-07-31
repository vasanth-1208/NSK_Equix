import type { DashboardIconKey } from "../dashboard/types";

export interface AppNavItem {
  id: string;
  label: string;
  icon: DashboardIconKey;
}

export const appNavItems: AppNavItem[] = [
  { id: "/dashboard", label: "Home", icon: "home" },
  { id: "/courses", label: "Courses", icon: "courses" },
  { id: "/learn", label: "Learn", icon: "learn" },
  { id: "/practice", label: "Practice", icon: "practice" },
  { id: "/challenges", label: "Challenges", icon: "challenges" },
  { id: "/ai-tutor", label: "AI Tutor", icon: "ai" },
  { id: "/leaderboard", label: "Leaderboard", icon: "leaderboard" },
  { id: "/achievements", label: "Achievements", icon: "achievements" },
  { id: "/profile", label: "Profile", icon: "profile" },
  { id: "/settings", label: "Settings", icon: "settings" },
];

