import { Question, QuestionDifficulty, QuestionImage, QuestionTopic } from '../types/question';
import { LINEAR_ALGEBRA_QUESTIONS } from './linearAlgebraQuestions';
import { PROBABILITY_QUESTIONS } from './probabilityQuestions';

const choices = (answer: number, unit = '') => {
  const values = [answer, answer + 1, Math.max(1, answer - 1), answer + 2];
  return [...new Set(values)].map((value) => `${value}${unit}`);
};

const makeQuestion = (
  id: string,
  topic: QuestionTopic,
  difficulty: QuestionDifficulty,
  question: string,
  answer: number,
  hint: string,
  explanation: string,
  unit = '',
  image: QuestionImage
): Question => ({
  id,
  topic,
  difficulty,
  question,
  options: choices(answer, unit),
  correctAnswer: `${answer}${unit}`,
  hint,
  explanation,
  image,
});

const separationPairs = [
  [0, 0, 3, 4], [1, 2, 4, 6], [-2, 1, 1, 5], [3, -1, 9, 7], [0, 5, 8, 5],
  [-4, 2, 1, 2], [2, -3, 2, 4], [-1, -1, 5, 7], [4, 6, 7, 10], [-3, 4, 3, 12],
  [1, 1, 7, 9], [-5, -2, -1, 3], [2, 4, 10, 10], [-6, 1, 0, 9], [3, 3, 12, 15],
  [-2, -4, 4, 4], [5, -1, 5, 11], [-4, -3, 4, 3], [0, 0, 5, 12], [2, 2, 11, 14],
  [-3, 5, 4, 5], [1, -5, 9, 1], [-2, 3, 7, 15], [4, 0, 10, 8], [0, -2, 9, 10],
  [-5, 0, 7, 5], [3, -4, 11, 2], [-6, -1, 2, 5], [2, 7, 8, 15], [-4, 4, 5, 16],
  [1, 3, 13, 8], [-7, 2, 1, 8], [6, -3, 14, 3], [-2, -2, 7, 10], [4, 5, 12, 11], [0, 1, 12, 6],
] as const;

const measuringSeparation: Question[] = separationPairs.map(([x1, y1, x2, y2], index) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const distance = Math.sqrt(dx ** 2 + dy ** 2);
  return makeQuestion(
    `separation-${index + 1}`,
    'Measuring Separation',
    index < 12 ? 'easy' : index < 25 ? 'medium' : 'hard',
    `What is the distance between A(${x1}, ${y1}) and B(${x2}, ${y2}) on a coordinate grid?`,
    distance,
    'Find the horizontal and vertical changes, then use the distance formula.',
    `The changes are ${dx} horizontally and ${dy} vertically. √(${dx ** 2} + ${dy ** 2}) = ${distance}.`,
    ' units',
    { type: 'coordinate-plane', pointA: [x1, y1], pointB: [x2, y2] }
  );
});

const pythagoreanTriples = [
  [3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 12, 15], [12, 16, 20],
  [20, 21, 29], [10, 24, 26], [18, 24, 30], [16, 30, 34], [6, 8, 10], [9, 40, 41],
  [11, 60, 61], [12, 35, 37], [13, 84, 85], [15, 20, 25], [15, 36, 39], [16, 63, 65],
  [17, 144, 145], [19, 180, 181], [20, 48, 52], [21, 28, 35], [24, 32, 40], [27, 36, 45],
  [28, 45, 53], [30, 40, 50], [33, 44, 55], [35, 84, 91], [36, 48, 60], [39, 80, 89],
  [40, 75, 85], [45, 60, 75], [48, 55, 73], [51, 68, 85], [54, 72, 90], [57, 76, 95],
] as const;

const pythagoras: Question[] = pythagoreanTriples.map(([a, b, c], index) => {
  const findHypotenuse = index % 2 === 0;
  const answer = findHypotenuse ? c : a;
  return makeQuestion(
    `pythagoras-${index + 1}`,
    'Pythagoras',
    index < 12 ? 'easy' : index < 25 ? 'medium' : 'hard',
    findHypotenuse
      ? `A right-angled triangle has legs ${a} cm and ${b} cm. What is the length of its hypotenuse?`
      : `A right-angled triangle has a hypotenuse of ${c} cm and one leg of ${b} cm. What is the other leg?`,
    answer,
    'Use a² + b² = c², where c is the hypotenuse.',
    findHypotenuse
      ? `${a}² + ${b}² = ${c}², so the hypotenuse is ${c} cm.`
      : `${c}² − ${b}² = ${a}², so the missing leg is ${a} cm.`,
    ' cm',
    { type: 'right-triangle', legA: a, legB: b, hypotenuse: c, unknown: findHypotenuse ? 'hypotenuse' : 'legA' }
  );
});

const radii = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37];
const circles: Question[] = radii.map((radius, index) => {
  const asksCircumference = index % 2 === 0;
  const answer = asksCircumference ? 2 * radius : radius * radius;
  return makeQuestion(
    `circles-${index + 1}`,
    'Circles',
    index < 12 ? 'easy' : index < 25 ? 'medium' : 'hard',
    asksCircumference
      ? `A circle has radius ${radius} cm. What is its circumference in terms of π?`
      : `A circle has radius ${radius} cm. What is its area in terms of π?`,
    answer,
    asksCircumference ? 'Use C = 2πr.' : 'Use A = πr².',
    asksCircumference
      ? `C = 2π × ${radius} = ${answer}π cm.`
      : `A = π × ${radius}² = ${answer}π cm².`,
    asksCircumference ? 'π cm' : 'π cm²',
    { type: 'circle', radius, measurement: asksCircumference ? 'circumference' : 'area' }
  );
});

export const QUESTION_BANKS: Record<QuestionTopic, Question[]> = {
  'Measuring Separation': measuringSeparation,
  Pythagoras: pythagoras,
  Circles: circles,
  'Linear Algebra': LINEAR_ALGEBRA_QUESTIONS,
  Probability: PROBABILITY_QUESTIONS,
};

export const QUESTION_BANK = Object.values(QUESTION_BANKS).flat();
