import { ProbabilityActivity, Question } from '../types/question';

export const PROBABILITY_ACTIVITIES: ProbabilityActivity[] = [
  { id: 'prob-pizza', type: 'image-selection', scenario: 'Pizza sharing', setup: 'A pizza is cut into 8 equal slices: 3 mushroom, 2 olive, and 3 plain slices.', prompt: 'If one slice is picked at random, select the pie graphic that shows the probability of choosing a plain slice.', visualParams: { kind: 'pie', numerator: 3, denominator: 8, color: '#facc15' }, correctAnswer: '3/8', distractors: ['1/8', '2/8', '4/8'], hint: 'Count the plain slices out of all 8 slices.', explanation: 'There are 3 plain slices in a total of 8, so the probability is 3/8.' },
  { id: 'prob-spinner', type: 'image-selection', scenario: 'Colour spinner', setup: 'A spinner has 8 equal sectors: 3 blue, 2 red, 2 green, and 1 yellow.', prompt: 'Select the spinner graphic that correctly represents the probability of landing on blue.', visualParams: { kind: 'spinner', numerator: 3, denominator: 8, color: '#3b82f6' }, correctAnswer: '3/8', distractors: ['1/8', '2/8', '4/8'], hint: 'Only blue sectors count for this event.', explanation: 'Three of the eight equal sectors are blue.' },
  { id: 'prob-bag', type: 'image-selection', scenario: 'Marble bag', setup: 'A bag contains 4 red, 3 blue, and 2 green balls — 9 balls total.', prompt: 'Select the jar graphic that shows the probability of selecting a blue ball.', visualParams: { kind: 'jar', numerator: 3, denominator: 9, color: '#2563eb' }, correctAnswer: '3/9', distractors: ['2/9', '4/9', '6/9'], hint: 'There are 3 blue balls in the 9-ball bag.', explanation: 'The probability is 3 blue balls out of 9 total balls.' },
  { id: 'prob-dice-match', type: 'match', scenario: 'Dice game', setup: 'A fair die is rolled once. The possible faces are 1, 2, 3, 4, 5, and 6.', prompt: 'Match each dice event card to its visual probability block.', visualParams: { left: ['even number', 'roll a 6'], right: ['3/6', '1/6'] }, correctAnswer: '3/6 for even, 1/6 for 6', distractors: ['2/6', '4/6', '5/6'], hint: 'Even faces are 2, 4, and 6.', explanation: 'Three faces are even, while exactly one face is a 6.' },
  { id: 'prob-football-slider', type: 'slider', scenario: 'Football penalties', setup: 'A player scored 7 of 10 penalty shots during practice.', prompt: 'Select the probability percentage showing the chance of this player scoring.', visualParams: { numerator: 7, denominator: 10, color: '#22c55e' }, correctAnswer: '70%', distractors: ['50%', '60%', '80%'], hint: 'Convert 7 out of 10 to a percentage.', explanation: '7/10 equals 70%.' },
  { id: 'prob-bag-ranking', type: 'ranking', scenario: 'School fair bags', setup: 'Three prize bags have equal-sized balls: Bag A has 1 blue of 4, Bag B has 2 blue of 6, and Bag C has 3 blue of 8.', prompt: 'Arrange the bags from the lowest to the highest probability of selecting a blue ball.', visualParams: { items: ['A: 1 blue / 4', 'B: 2 blue / 6', 'C: 3 blue / 8'] }, correctAnswer: 'A, B, C', distractors: ['B, A, C', 'C, B, A', 'A, C, B'], hint: 'Compare 1/4 (0.25), 2/6 (0.33), and 3/8 (0.375).', explanation: '1/4 = 0.25, 2/6 ≈ 0.33, and 3/8 = 0.375.' },
  { id: 'prob-coins-classify', type: 'classification', scenario: 'Coin tosses', setup: 'Two fair coins are tossed. The possible outcomes are HH, HT, TH, and TT.', prompt: 'What is the probability of getting exactly one head?', visualParams: { items: ['HH', 'HT', 'TH', 'TT'], groups: ['Exactly one head', 'Not exactly one head'] }, correctAnswer: '2/4 (50%)', distractors: ['1/4 (25%)', '3/4 (75%)', '4/4 (100%)'], hint: 'Exactly one head means HT or TH.', explanation: 'HT and TH have exactly one head (2 outcomes out of 4 = 2/4).' },
  { id: 'prob-cards-true-false', type: 'true-false', scenario: 'Playing cards', setup: 'One card is chosen from a standard 52-card deck. There are 12 face cards: jacks, queens, and kings.', prompt: 'What is the probability of drawing a face card?', visualParams: { statement: 'P(face card) = 12/52', reasons: ['There are 12 face cards in 52 cards.', 'There are 13 face cards in 52 cards.'] }, correctAnswer: '12/52', distractors: ['13/52', '4/52', '16/52'], hint: 'There are 3 face cards in each of the 4 suits (3 × 4 = 12).', explanation: 'There are 12 face cards in a standard 52-card deck, so probability is 12/52.' },
  { id: 'prob-traffic', type: 'image-selection', scenario: 'Traffic lights', setup: 'Over 10 morning trips, a learner met 4 red, 1 yellow, and 5 green traffic lights.', prompt: 'Select the probability bar that shows the chance of meeting a red light based on this record.', visualParams: { kind: 'bar', numerator: 4, denominator: 10, color: '#ef4444' }, correctAnswer: '4/10', distractors: ['1/10', '5/10', '6/10'], hint: 'Use red trips over all 10 trips.', explanation: '4 of the 10 recorded lights were red.' },
  { id: 'prob-cards-selection', type: 'image-selection', scenario: 'Playing cards', setup: 'Three illustrated cards are hearts and one is a spade.', prompt: 'Select the probability of drawing a heart from these four cards.', visualParams: { kind: 'cards', numerator: 3, denominator: 4, color: '#ef4444' }, correctAnswer: '3/4', distractors: ['1/4', '2/4', '4/4'], hint: 'Count hearts, then count all cards.', explanation: 'Three of the four cards are hearts.' },
];

export const PROBABILITY_QUESTIONS: Question[] = PROBABILITY_ACTIVITIES.map((activity) => ({
  id: activity.id,
  topic: 'Probability',
  difficulty: 'medium',
  question: `${activity.setup} ${activity.prompt}`,
  options: [activity.correctAnswer as string, ...activity.distractors],
  correctAnswer: String(activity.correctAnswer),
  hint: activity.hint,
  explanation: activity.explanation,
  probabilityActivity: activity,
}));

const randomInt = (minimum: number, maximum: number) => Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;

export const generateProbabilityQuestions = (): Question[] => {
  return PROBABILITY_ACTIVITIES.map((base, index): Question => {
    return {
      id: `${base.id}-${index + 1}`,
      topic: 'Probability',
      difficulty: 'medium',
      question: `${base.setup} ${base.prompt}`,
      options: [String(base.correctAnswer), ...base.distractors],
      correctAnswer: String(base.correctAnswer),
      hint: base.hint,
      explanation: base.explanation,
      probabilityActivity: base,
    };
  });
};
