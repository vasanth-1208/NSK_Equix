export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type CourseStatus = 'Draft' | 'Published' | 'Archived';
export type QuestionType =
  | 'MCQ'
  | 'Multiple Select'
  | 'Fill in Blank'
  | 'Integer'
  | 'True False'
  | 'Match the Following'
  | 'Graph Question'
  | 'Equation Input'
  | 'Geometry Construction'
  | 'Short Answer'
  | 'Descriptive';

export interface QuestionDataset {
  id: string;
  datasetName: string;
  uploadedBy: string;
  uploadedDate: string;
  courseId?: string;
  courseName?: string;
  topic: string;
  subtopic?: string;
  totalQuestions: number;
  status: 'Active' | 'Validating' | 'Error' | 'Archived';
  databaseSize: string;
}

export interface Subtopic {
  id: string;
  topicId: string;
  name: string;
  description: string;
  orderIndex: number;
}

export interface Topic {
  id: string;
  lessonId: string;
  name: string;
  description: string;
  orderIndex: number;
  subtopics: Subtopic[];
  exercisesCount: number;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  content: string;
  durationMinutes: number;
  orderIndex: number;
  topics: Topic[];
}

export interface CourseModule {
  id: string;
  courseId: string;
  title: string;
  description: string;
  orderIndex: number;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  name: string;
  thumbnailUrl: string;
  description: string;
  difficulty: DifficultyLevel;
  estimatedDuration: string;
  lessonCount: number;
  exerciseCount: number;
  status: CourseStatus;
  createdAt: string;
  updatedAt: string;
  modules?: CourseModule[];
}

export interface TopicMastery {
  topicName: string;
  masteryScore: number; // 0 to 100
  status: 'Mastered' | 'Developing' | 'Needs Attention';
}

export interface Student {
  id: string;
  registerNumber: string;
  name: string;
  email: string;
  avatarUrl: string;
  currentCourses: string[];
  averageScore: number;
  completionPercentage: number;
  currentTopic: string;
  timeSpentHours: number;
  learningStreakDays: number;
  lastLogin: string;
  xpPoints: number;
  rank: number;
  weakTopics: string[];
  strongTopics: string[];
  moduleProgress: { moduleName: string; progress: number }[];
  lessonProgress: { lessonName: string; progress: number }[];
  quizAccuracy: number;
  exercisesCompleted: number;
}

export interface LeaderboardEntry {
  rank: number;
  studentId: string;
  studentName: string;
  avatarUrl: string;
  registerNumber: string;
  xp: number;
  averageScore: number;
  completionPercentage: number;
  exercisesCompleted: number;
  accuracy: number;
  streakDays: number;
}

export interface AnalyticsDashboard {
  totalStudents: number;
  totalCourses: number;
  activeStudents: number;
  totalQuestionDatasets: number;
  averageCourseCompletion: number;
  averageScore: number;
  mostDifficultTopics: { topic: string; failRate: number; attempts: number }[];
  topPerformingStudents: { name: string; score: number; xp: number }[];
  courseCompletionTrends: { month: string; completion: number }[];
  questionAttemptStats: { day: string; attempts: number; successRate: number }[];
}



