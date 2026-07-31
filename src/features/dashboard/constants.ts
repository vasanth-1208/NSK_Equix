import type {
  AchievementItem,
  ActivityItem,
  CategoryCard,
  CourseCard,
  DashboardNavItem,
  ProgressStat,
  RecommendationCard,
  WeeklyGoal,
} from "./types";

export const dashboardNavItems: DashboardNavItem[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "courses", label: "Courses", icon: "courses" },
  { id: "continue-learning", label: "Learn", icon: "learn" },
  { id: "weekly-goals", label: "Practice", icon: "practice" },
  { id: "recommendations", label: "Challenges", icon: "challenges" },
  { id: "ai-assistant", label: "AI Tutor", icon: "ai" },
  { id: "leaderboard", label: "Leaderboard", icon: "leaderboard" },
  { id: "achievements", label: "Achievements", icon: "achievements" },
  { id: "progress", label: "Profile", icon: "profile" },
  { id: "weekly-goals", label: "Settings", icon: "settings" },
];

export const dashboardStats: ProgressStat[] = [
  { label: "Current XP", value: 1240, suffix: "XP", helper: "+180 this week", icon: "xp" },
  { label: "Daily streak", value: 18, suffix: "days", helper: "Best streak 24 days", icon: "streak" },
  { label: "Lessons completed", value: 64, suffix: "lessons", helper: "11 in progress", icon: "book" },
  { label: "Weekly goal", value: 72, suffix: "%", helper: "5 of 7 goals complete", icon: "target" },
];

export const continueCourse: CourseCard = {
  title: "Fourier Series Mastery",
  lesson: "Lesson 04 · Harmonic synthesis and wave intuition",
  progress: 68,
  estimatedTime: "12 min remaining",
  buttonLabel: "Resume lesson",
  accent: "from-blue-600 via-sky-500 to-cyan-400",
};

export const aiSuggestions = [
  "Explain eigenvectors visually",
  "Find me a probability challenge",
  "Show the next calculus milestone",
  "Recommend a beginner Python path",
  "Compare physics and linear algebra",
];

export const recentSearches = [
  "Fourier waves",
  "Probability trees",
  "Logic gates",
  "Vector spaces",
];

export const recommendations: RecommendationCard[] = [
  {
    topic: "Advanced Trigonometry",
    difficulty: "Intermediate",
    duration: "18 min",
    progress: 42,
    summary: "Strengthen amplitude, phase, and harmonic reasoning with animated visual practice.",
    accent: "from-blue-600 to-sky-400",
    buttonLabel: "Continue",
  },
  {
    topic: "Probability Trees",
    difficulty: "Beginner",
    duration: "14 min",
    progress: 0,
    summary: "Build intuition for branches, outcomes, and expected value using interactive experiments.",
    accent: "from-sky-500 to-cyan-400",
    buttonLabel: "Start",
  },
  {
    topic: "Linear Algebra",
    difficulty: "Advanced",
    duration: "22 min",
    progress: 18,
    summary: "See transforms, subspaces, and projections through motion-first explanations.",
    accent: "from-cyan-500 to-blue-500",
    buttonLabel: "Continue",
  },
  {
    topic: "Intro to AI Systems",
    difficulty: "Curated",
    duration: "16 min",
    progress: 0,
    summary: "Discover the building blocks behind models, data, prompts, and evaluation loops.",
    accent: "from-indigo-500 to-sky-500",
    buttonLabel: "Start",
  },
];

export const categories: CategoryCard[] = [
  { title: "Mathematics", summary: "Algebra, calculus, geometry, and analysis", icon: "calculator", accent: "from-blue-600 to-sky-400" },
  { title: "Programming", summary: "Python, JavaScript, and system thinking", icon: "code", accent: "from-sky-600 to-cyan-400" },
  { title: "Computer Science", summary: "Algorithms, data structures, and theory", icon: "brain", accent: "from-cyan-600 to-blue-500" },
  { title: "Physics", summary: "Motion, forces, energy, and fields", icon: "atom", accent: "from-indigo-600 to-sky-500" },
  { title: "Chemistry", summary: "Atoms, reactions, and molecular behavior", icon: "flask", accent: "from-sky-500 to-blue-500" },
  { title: "Biology", summary: "Cells, systems, and living patterns", icon: "dna", accent: "from-cyan-500 to-sky-500" },
  { title: "Data Science", summary: "Statistics, modeling, and insight", icon: "chart", accent: "from-blue-500 to-cyan-500" },
  { title: "Artificial Intelligence", summary: "Models, prompts, and machine learning", icon: "sparkles", accent: "from-indigo-500 to-blue-500" },
  { title: "Logical Reasoning", summary: "Proofs, puzzles, and structured thinking", icon: "lightbulb", accent: "from-sky-500 to-cyan-500" },
];

export const weeklyGoals: WeeklyGoal[] = [
  { title: "Complete 3 learning sessions", reward: "Unlock a bonus streak badge", xp: 120, complete: true },
  { title: "Finish one practice challenge", reward: "Earn 90 XP", xp: 90, complete: true },
  { title: "Review yesterday's mistakes", reward: "Unlock a revision badge", xp: 75, complete: false },
  { title: "Read one curated recommendation", reward: "Boost your roadmap score", xp: 60, complete: false },
];

export const achievements: AchievementItem[] = [
  {
    title: "Momentum Builder",
    description: "Unlocked after maintaining an 18-day streak.",
    earned: true,
  },
  {
    title: "Wave Explorer",
    description: "Completed the first four Fourier lessons.",
    earned: true,
  },
  {
    title: "Challenge Seeker",
    description: "Finish two more challenges to unlock.",
    earned: false,
  },
  {
    title: "AI Navigator",
    description: "Use AI discovery on five different learning paths.",
    earned: false,
  },
];

export const activities: ActivityItem[] = [
  {
    title: "Lesson completed",
    description: "You finished Harmonic Interference in the wave sandbox.",
    time: "2 hours ago",
    icon: "book",
    accent: "bg-blue-100 text-blue-600",
  },
  {
    title: "XP earned",
    description: "120 XP added for a perfect quiz attempt.",
    time: "4 hours ago",
    icon: "xp",
    accent: "bg-sky-100 text-sky-600",
  },
  {
    title: "Streak updated",
    description: "Your learning streak increased to 18 days.",
    time: "Today",
    icon: "streak",
    accent: "bg-cyan-100 text-cyan-600",
  },
  {
    title: "New recommendation",
    description: "Adaptive learning suggested Advanced Trigonometry.",
    time: "Today",
    icon: "sparkles",
    accent: "bg-indigo-100 text-indigo-600",
  },
  {
    title: "Milestone reached",
    description: "The Fourier roadmap moved to the next checkpoint.",
    time: "Yesterday",
    icon: "target",
    accent: "bg-blue-100 text-blue-700",
  },
];
