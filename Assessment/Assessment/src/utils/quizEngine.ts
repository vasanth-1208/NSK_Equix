import { AssessmentInfo, Question, QuestionTopic } from '../types/question';
import { QUESTION_BANK, QUESTION_BANKS } from '../data/questionBank';
import { ASSESSMENTS } from '../data/assessments';
import { generateProbabilityQuestions } from '../../math-assessment-platform/src/data/probabilityQuestions';

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

export function generateRandomizedQuestionSet(
  requestedCount = 10,
  topicFilter?: QuestionTopic,
  excludedIds: readonly (string | number)[] = []
): Question[] {
  if (topicFilter === 'Probability') {
    return shuffleArray(generateProbabilityQuestions())
      .slice(0, requestedCount)
      .map((question) => ({ ...question, options: shuffleArray(question.options || []) }));
  }
  const sourcePool = topicFilter ? QUESTION_BANKS[topicFilter] : QUESTION_BANK;
  const excluded = new Set(excludedIds);
  const pool = sourcePool.filter((question) => !excluded.has(question.id));
  const availablePool = pool.length >= requestedCount ? pool : sourcePool;
  const selectedPool = availablePool.slice(0, Math.min(requestedCount, availablePool.length));
  return selectedPool.map((question) => ({
    ...question,
    options: question.options ? shuffleArray(question.options) : [],
  }));
}

export async function fetchAssessmentQuestions(assessmentId: string, excludedIds: readonly (string | number)[] = []): Promise<Question[]> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  const assessment = ASSESSMENTS.find((item) => item.id === assessmentId) ?? ASSESSMENTS[0];
  return generateRandomizedQuestionSet(assessment.questionCount, assessment.topic, excludedIds);
}

export const MOCK_ASSESSMENTS: AssessmentInfo[] = ASSESSMENTS;
