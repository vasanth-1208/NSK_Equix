export type QuestionTopic = 'Measuring Separation' | 'Pythagoras' | 'Circles' | 'Linear Algebra' | 'Probability';

export type QuestionDifficulty = 'easy' | 'medium' | 'hard';

export type QuestionImage =
  | { type: 'coordinate-plane'; pointA: [number, number]; pointB: [number, number] }
  | { type: 'right-triangle'; legA: number; legB: number; hypotenuse: number; unknown: 'legA' | 'hypotenuse' }
  | { type: 'circle'; radius: number; measurement: 'circumference' | 'area' };

export type InteractiveQuestionType = 'variable' | 'complete-equation' | 'balance' | 'coordinate' | 'matrix' | 'spinner' | 'pie' | 'bar' | 'dice' | 'bag' | 'missing-fraction' | 'pizza' | 'cards' | 'coins' | 'players' | 'traffic' | 'weather' | 'candy' | 'lottery';

export type ProbabilityInteractionType = 'image-selection' | 'match' | 'slider' | 'ranking' | 'classification' | 'true-false';

export interface ProbabilityActivity {
  id: string;
  type: ProbabilityInteractionType;
  scenario: string;
  setup: string;
  prompt: string;
  visualParams: Record<string, string | number | string[]>;
  correctAnswer: string | string[] | number | Record<string, string>;
  distractors: string[];
  hint: string;
  explanation: string;
}

export interface InteractiveQuestionData {
  type: InteractiveQuestionType;
  visual: Record<string, string | number>;
}

export interface Question {
  id: string;
  topic: QuestionTopic;
  difficulty: QuestionDifficulty;
  question: string;
  image?: QuestionImage;
  interactive?: InteractiveQuestionData;
  probabilityActivity?: ProbabilityActivity;
  options: string[];
  correctAnswer: string;
  hint: string;
  explanation: string;
}

export type QuestionStatusType = 'current' | 'answered' | 'skipped' | 'unvisited';

export interface QuestionState {
  questionId: string;
  selectedAnswer: string | null;
  isSubmitted: boolean;
  isCorrect: boolean | null;
  attemptsCount: number;
  isHintRevealed: boolean;
  status: QuestionStatusType;
}

export interface AssessmentInfo {
  id: string;
  title: string;
  description: string;
  topic: QuestionTopic;
  difficulty: QuestionDifficulty;
  questionCount: number;
  durationMinutes: number;
  completedCount: number;
  bestScorePercentage?: number;
}

export interface QuizSummary {
  assessmentId: string;
  assessmentTitle: string;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  incorrectCount: number;
  scorePercentage: number;
  totalTimeSpentSeconds: number;
  topicBreakdown: Record<string, { total: number; correct: number }>;
  userAnswers: Record<string, { selected: string | null; correct: string; isCorrect: boolean }>;
}

export type PlatformView = 'dashboard' | 'assessments' | 'quiz' | 'result' | 'analytics';
