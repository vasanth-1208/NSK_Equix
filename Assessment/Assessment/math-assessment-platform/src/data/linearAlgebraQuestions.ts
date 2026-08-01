import { InteractiveQuestionType, Question } from '../types/question';

const activity = (id: string, type: InteractiveQuestionType, question: string, options: string[], correctAnswer: string, visual: Record<string, string | number>, hint: string, explanation: string): Question => ({
  id,
  topic: 'Linear Algebra',
  difficulty: 'medium',
  question,
  options,
  correctAnswer,
  hint,
  explanation,
  interactive: { type, visual },
});

export const LINEAR_ALGEBRA_QUESTIONS: Question[] = [
  activity('linear-1', 'variable', 'Solve the equation by dragging the value of x into the answer slot.', ['2', '3', '5', '10'], '5', { equation: '2x + 5 = 15', answer: 'x = ?' }, 'Subtract 5, then divide by 2.', '2x = 10, so x = 5.'),
  activity('linear-2', 'complete-equation', 'Complete the equation by dragging the missing number into the square.', ['3', '6', '9', '12'], '6', { equation: '3x + □ = 18', x: '4' }, 'First calculate 3 × 4.', '3 × 4 = 12, so the missing number is 6.'),
  activity('linear-3', 'balance', 'For x = 5, drag the expression that balances the left side.', ['10', '12', '14', '16'], '14', { left: '2x + 4', x: '5' }, 'Substitute x = 5 into the left side.', '2(5) + 4 = 14.'),
  activity('linear-4', 'coordinate', 'Drag the coordinate that satisfies y = 2x + 1.', ['(1, 2)', '(1, 3)', '(2, 3)', '(0, 0)'], '(1, 3)', { equation: 'y = 2x + 1', point: '(1, 3)' }, 'Try x = 1 in the equation.', 'When x = 1, y = 3, so (1, 3) satisfies the equation.'),
  activity('linear-5', 'matrix', 'Complete the matrix rule: each number in the bottom row is 2 more than the number above it.', ['2', '3', '4', '5'], '4', { matrix: '1   2\n3   ?', rule: 'bottom = top + 2' }, 'Look at the first column: 1 becomes 3.', '2 + 2 = 4.'),
  activity('linear-6', 'variable', 'Solve the equation by dragging the value of x into the answer slot.', ['2', '4', '6', '8'], '4', { equation: '3x - 2 = 10', answer: 'x = ?' }, 'Add 2, then divide by 3.', '3x = 12, so x = 4.'),
  activity('linear-7', 'complete-equation', 'Complete the equation by dragging the missing number into the square.', ['4', '5', '7', '9'], '5', { equation: '2x + □ = 17', x: '6' }, 'Calculate 2 × 6 before finding the difference.', '2 × 6 = 12 and 17 − 12 = 5.'),
  activity('linear-8', 'balance', 'For x = 4, drag the expression that balances the left side.', ['11', '13', '15', '17'], '15', { left: '3x + 3', x: '4' }, 'Substitute x = 4.', '3(4) + 3 = 15.'),
  activity('linear-9', 'coordinate', 'Drag the coordinate that satisfies y = x + 2.', ['(2, 3)', '(2, 4)', '(3, 6)', '(0, 0)'], '(2, 4)', { equation: 'y = x + 2', point: '(2, 4)' }, 'Try x = 2 in the equation.', 'When x = 2, y = 4.'),
  activity('linear-10', 'matrix', 'Complete the matrix rule: each number in the bottom row is 3 times the number above it.', ['4', '6', '9', '12'], '6', { matrix: '1   2\n3   ?', rule: 'bottom = top × 3' }, 'Compare 1 and 3 in the first column.', '2 × 3 = 6.'),
];
