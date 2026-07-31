import type { CourseCategory, CourseNavItem, LearningPath } from "./types";

export const courseNavItems: CourseNavItem[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "courses", label: "Courses", icon: "courses" },
  { id: "practice", label: "Practice", icon: "practice" },
  { id: "challenges", label: "Assessments", icon: "challenges" },
  { id: "ai", label: "AI Tutor", icon: "ai" },
  { id: "achievements", label: "Achievements", icon: "achievements" },
  { id: "profile", label: "Profile", icon: "profile" },
  { id: "settings", label: "Settings", icon: "settings" },
];

export const difficultyOptions = ["All", "Beginner", "Intermediate", "Advanced"] as const;
export const subjectOptions = ["All", "Mathematics", "Programming", "Science", "Logic", "Data", "Technology"] as const;
export const durationOptions = ["All", "Short", "Medium", "Long"] as const;
export const sortOptions = ["Recommended", "Popular", "Newest", "Continue Learning"] as const;

export const aiSuggestions = [
  "Show me an advanced mathematics path",
  "What should I learn after Fourier series?",
  "Find beginner programming courses",
  "Recommend something with weak topics",
  "Give me a fast course I can finish today",
];

export const recentSearches = [
  "Linear algebra",
  "Python loops",
  "Probability",
  "Boolean logic",
];

const path = (
  id: string,
  title: string,
  category: string,
  description: string,
  difficulty: "Beginner" | "Intermediate" | "Advanced",
  lessons: number,
  hours: number,
  progress: number,
  xp: number,
  accent: string,
  modules: LearningPath["modules"],
  updated?: string
): LearningPath => ({
  id,
  title,
  category,
  description,
  difficulty,
  lessons,
  hours,
  progress,
  xp,
  accent,
  modules,
  updated,
});

export const continueLearningPaths: LearningPath[] = [
  path(
    "fourier-series",
    "Fourier Series Mastery",
    "Mathematics",
    "Continue building intuition around harmonics, waves, and signal composition.",
    "Intermediate",
    12,
    3,
    68,
    240,
    "from-blue-600 via-sky-500 to-cyan-400",
    [
      { title: "Foundations", lessons: ["Sine waves", "Frequency", "Phase"], completedLessons: 3 },
      { title: "Harmonic Synthesis", lessons: ["3rd harmonic", "5th harmonic", "Square wave approximation"], completedLessons: 2 },
    ]
  ),
  path(
    "python-data",
    "Python for Data Analysis",
    "Data",
    "Keep moving through practical notebooks, summaries, and visualizations.",
    "Beginner",
    10,
    2,
    41,
    180,
    "from-sky-600 via-cyan-500 to-blue-400",
    [
      { title: "Syntax Basics", lessons: ["Variables", "Lists", "Functions"], completedLessons: 3 },
      { title: "Data Workflows", lessons: ["Pandas intro", "Charts", "Filtering"], completedLessons: 1 },
    ]
  ),
];

export const featuredPaths: LearningPath[] = [
  path(
    "advanced-trigonometry",
    "Advanced Trigonometry Lab",
    "Mathematics",
    "Explore identities, periodic functions, and transformations with interactive diagrams.",
    "Intermediate",
    14,
    4,
    52,
    320,
    "from-blue-600 to-sky-400",
    [
      { title: "Angles & Identities", lessons: ["Radians", "Unit circle", "Proofs"], completedLessons: 2 },
      { title: "Graph Transformations", lessons: ["Amplitude", "Frequency", "Phase shift"], completedLessons: 2 },
      { title: "Applied Trig", lessons: ["Modeling", "Signals", "Review"], completedLessons: 1 },
    ]
  ),
  path(
    "logic-systems",
    "Logic Systems Workshop",
    "Logic",
    "Build boolean reasoning, circuits, and conditional thinking from first principles.",
    "Beginner",
    9,
    2,
    18,
    140,
    "from-sky-500 to-cyan-400",
    [
      { title: "Boolean Basics", lessons: ["AND", "OR", "NOT"], completedLessons: 1 },
      { title: "Circuit Patterns", lessons: ["Truth tables", "Gates", "Combinations"], completedLessons: 1 },
    ]
  ),
  path(
    "linear-algebra",
    "Linear Algebra Foundations",
    "Data",
    "See vectors, matrices, and transforms through motion-first visual learning.",
    "Advanced",
    18,
    6,
    24,
    420,
    "from-cyan-500 to-blue-500",
    [
      { title: "Vectors", lessons: ["Magnitude", "Direction", "Operations"], completedLessons: 2 },
      { title: "Matrices", lessons: ["Multiply", "Transform", "Determinants"], completedLessons: 1 },
      { title: "Subspaces", lessons: ["Span", "Basis", "Projection"], completedLessons: 0 },
    ]
  ),
];

export const allPaths: LearningPath[] = [
  ...continueLearningPaths,
  ...featuredPaths,
  path(
    "intro-ai-systems",
    "Intro to AI Systems",
    "Technology",
    "Understand prompts, models, and evaluation loops with practical examples.",
    "Beginner",
    8,
    2,
    0,
    120,
    "from-indigo-500 to-sky-500",
    [
      { title: "AI Basics", lessons: ["Models", "Data", "Prompts"], completedLessons: 0 },
      { title: "Safe Practice", lessons: ["Bias", "Feedback", "Evaluation"], completedLessons: 0 },
    ]
  ),
  path(
    "physics-motion",
    "Physics of Motion",
    "Science",
    "Use interactive graphs to learn velocity, acceleration, and force relationships.",
    "Intermediate",
    11,
    3,
    76,
    260,
    "from-sky-600 to-blue-500",
    [
      { title: "Kinematics", lessons: ["Velocity", "Acceleration", "Graphs"], completedLessons: 3 },
      { title: "Forces", lessons: ["Newton's laws", "Friction", "Momentum"], completedLessons: 2 },
    ]
  ),
];

export const categoryCards: CourseCategory[] = [
  { title: "Mathematics", description: "Step-by-step learning paths for algebra, calculus, and trigonometry.", progress: 72, cta: "Explore Math", accent: "from-blue-600 to-sky-400", pathCount: 18 },
  { title: "Programming & Computer Science", description: "Move from syntax to systems, algorithms, and problem solving.", progress: 55, cta: "Open CS", accent: "from-sky-600 to-cyan-400", pathCount: 14 },
  { title: "Python", description: "Practice practical Python through notebooks, analysis, and automation.", progress: 61, cta: "Continue Python", accent: "from-cyan-600 to-blue-500", pathCount: 11 },
  { title: "Data Analysis", description: "Analyze datasets, create visuals, and tell stories with numbers.", progress: 48, cta: "Browse Data", accent: "from-indigo-600 to-sky-500", pathCount: 9 },
  { title: "Science", description: "Discover physics and scientific reasoning through interactive models.", progress: 39, cta: "Open Science", accent: "from-sky-500 to-blue-500", pathCount: 12 },
  { title: "Logical Reasoning", description: "Sharpen puzzle solving, proofs, and structured thinking.", progress: 83, cta: "Practice Logic", accent: "from-cyan-500 to-sky-500", pathCount: 8 },
  { title: "Everyday Mathematics", description: "Use measurement, money, and patterns in real-world scenarios.", progress: 29, cta: "Explore Everyday Math", accent: "from-blue-500 to-cyan-500", pathCount: 7 },
  { title: "Technology", description: "Learn the systems, tools, and ideas shaping modern products.", progress: 44, cta: "Open Tech", accent: "from-indigo-500 to-blue-500", pathCount: 10 },
  { title: "Advanced Mathematics", description: "Challenge yourself with deeper theory, proofs, and abstraction.", progress: 21, cta: "Go Advanced", accent: "from-blue-700 to-sky-500", pathCount: 13 },
  { title: "Puzzle Solving", description: "Train your mind with patterns, strategy, and reasoning challenges.", progress: 67, cta: "Start Puzzles", accent: "from-sky-500 to-cyan-500", pathCount: 6 },
];

export const recommendedPaths: LearningPath[] = [
  featuredPaths[0],
  featuredPaths[2],
  continueLearningPaths[1],
  allPaths[4],
];

export const recentlyUpdatedPaths: LearningPath[] = [
  { ...featuredPaths[1], updated: "Today" },
  { ...allPaths[3], updated: "Yesterday" },
  { ...allPaths[4], updated: "2 days ago" },
  { ...allPaths[5], updated: "This week" },
];
