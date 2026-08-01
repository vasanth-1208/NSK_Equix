import { Question } from '../types/question';
import { questionsData } from './questionsData';
import { separationQuestionsData } from './separationQuestionsData';
import { circlesQuestionsData } from './circlesQuestionsData';
import { coordinateQuestionsData } from './coordinateQuestionsData';
import { pythagorasQuestionsData } from './pythagorasQuestionsData';
import { probabilityQuestionsData } from './probabilityQuestionsData';
import { ALL_EXTRA_QUESTION_BANKS } from './allCourseQuestions';

export const linearAlgebraQuestions: Question[] = questionsData.map((q: any) => ({
  id: `lin-${q.id}`,
  topic: 'Linear Algebra',
  difficulty: q.difficulty?.toLowerCase() || 'medium',
  question: q.instruction || q.title,
  title: q.title,
  type: q.type,
  instruction: q.instruction,
  xp: q.xp,
  stars: q.stars,
  time: q.time,
  hint: q.hint,
  explanation: q.explanation,
  options: q.options || [],
  correctAnswer: 'Correct',
}));

export const separationQuestions: Question[] = separationQuestionsData.map((q: any) => ({
  id: `sep-${q.id}`,
  topic: 'Measuring Separation',
  difficulty: q.difficulty?.toLowerCase() || 'medium',
  question: q.instruction || q.title,
  title: q.title,
  type: q.type,
  instruction: q.instruction,
  xp: q.xp,
  stars: q.stars,
  time: q.time,
  hint: q.hint,
  explanation: q.explanation,
  options: q.options || [],
  correctAnswer: 'Correct',
}));

export const circlesQuestions: Question[] = circlesQuestionsData.map((q: any) => ({
  id: `circle-${q.id}`,
  topic: 'Circles',
  difficulty: q.difficulty?.toLowerCase() || 'medium',
  question: q.instruction || q.title,
  title: q.title,
  type: q.type,
  instruction: q.instruction,
  xp: q.xp,
  stars: q.stars,
  time: q.time,
  hint: q.hint,
  explanation: q.explanation,
  options: [],
  correctAnswer: 'Correct',
}));

export const coordinateQuestions: Question[] = coordinateQuestionsData.map((q: any) => ({
  id: `coord-${q.id}`,
  topic: 'Coordinate Geometry',
  difficulty: q.difficulty?.toLowerCase() || 'medium',
  question: q.instruction || q.title,
  title: q.title,
  type: q.type,
  instruction: q.instruction,
  xp: q.xp,
  stars: q.stars,
  time: q.time,
  hint: q.hint,
  explanation: q.explanation,
  options: q.options || [],
  correctAnswer: 'Correct',
}));

export const pythagorasQuestions: Question[] = pythagorasQuestionsData.map((q: any) => ({
  id: `pyth-${q.id}`,
  topic: 'Pythagoras',
  difficulty: q.difficulty?.toLowerCase() || 'medium',
  question: q.instruction || q.title,
  title: q.title,
  type: q.type,
  instruction: q.instruction,
  xp: q.xp,
  stars: q.stars,
  time: q.time,
  hint: q.hint,
  explanation: q.explanation,
  options: q.options || [],
  correctAnswer: 'Correct',
}));

export const probabilityQuestions: Question[] = probabilityQuestionsData.map((q: any) => ({
  id: `prob-${q.id}`,
  topic: 'Probability',
  difficulty: q.difficulty?.toLowerCase() || 'medium',
  question: q.instruction || q.title,
  title: q.title,
  type: q.type,
  instruction: q.instruction,
  xp: q.xp,
  stars: q.stars,
  time: q.time,
  hint: q.hint,
  explanation: q.explanation,
  options: [],
  correctAnswer: 'Correct',
}));

export const QUESTION_BANKS: Record<string, Question[]> = {
  'Measuring Separation': separationQuestions,
  'Coordinate Geometry': coordinateQuestions,
  'Linear Algebra': linearAlgebraQuestions,
  'Circles': circlesQuestions,
  'Probability': probabilityQuestions,
  'Pythagoras': pythagorasQuestions,
  ...ALL_EXTRA_QUESTION_BANKS,
};

export const QUESTION_BANK = Object.values(QUESTION_BANKS).flat();
