import { Question } from '../types/question';

const makeSimpleQ = (
  id: string,
  topic: string,
  difficulty: 'easy' | 'medium' | 'hard',
  title: string,
  instruction: string,
  options: string[],
  correctAnswer: string,
  hint: string,
  explanation: string,
  xp = 60,
  stars = 3
): Question => ({
  id,
  topic,
  difficulty,
  question: instruction,
  title,
  instruction,
  options,
  correctAnswer,
  hint,
  explanation,
  xp,
  stars,
  time: '1.5 mins',
});

// Fractions
export const fractionsQuestions: Question[] = [
  makeSimpleQ(
    'frac-1',
    'Fractions',
    'easy',
    'Question 1: Simplify Fraction',
    'Simplify the fraction 6/12 to its lowest terms.',
    ['1/2', '2/3', '3/4', '1/3'],
    '1/2',
    'Divide both numerator (6) and denominator (12) by their greatest common divisor 6.',
    '6/12 = (6÷6) / (12÷6) = 1/2.'
  ),
  makeSimpleQ(
    'frac-2',
    'Fractions',
    'medium',
    'Question 2: Fraction Addition',
    'Calculate: 1/4 + 2/4 = ?',
    ['3/4', '3/8', '1/2', '2/4'],
    '3/4',
    'Since denominators are identical (4), add the numerators 1 + 2.',
    '1/4 + 2/4 = (1+2)/4 = 3/4.'
  ),
  makeSimpleQ(
    'frac-3',
    'Fractions',
    'medium',
    'Question 3: Equivalent Fraction',
    'Which fraction is equivalent to 3/5?',
    ['6/10', '5/3', '4/5', '9/20'],
    '6/10',
    'Multiply both numerator and denominator of 3/5 by 2.',
    '3/5 × 2/2 = 6/10.'
  ),
];

// Decimals
export const decimalsQuestions: Question[] = [
  makeSimpleQ(
    'dec-1',
    'Decimals',
    'easy',
    'Question 1: Place Value',
    'In the number 3.456, what digit is in the hundredths place?',
    ['5', '4', '6', '3'],
    '5',
    'First digit after decimal is tenths (4), second is hundredths (5), third is thousandths (6).',
    'In 3.456, 4 is tenths, 5 is hundredths, 6 is thousandths.'
  ),
  makeSimpleQ(
    'dec-2',
    'Decimals',
    'medium',
    'Question 2: Decimal Addition',
    'Calculate: 2.5 + 3.75 = ?',
    ['6.25', '5.25', '6.15', '5.75'],
    '6.25',
    'Align decimals: 2.50 + 3.75 = 6.25.',
    '2.5 + 3.75 = 6.25.'
  ),
  makeSimpleQ(
    'dec-3',
    'Decimals',
    'medium',
    'Question 3: Fraction to Decimal',
    'Convert 3/4 into a decimal.',
    ['0.75', '0.50', '0.25', '0.80'],
    '0.75',
    'Divide numerator 3 by denominator 4: 3 ÷ 4 = 0.75.',
    '3 ÷ 4 = 0.75.'
  ),
];

// Integers
export const integersQuestions: Question[] = [
  makeSimpleQ(
    'int-1',
    'Integers',
    'easy',
    'Question 1: Number Line Addition',
    'Calculate: -5 + 8 = ?',
    ['3', '-3', '13', '-13'],
    '3',
    'Start at -5 on the number line and move 8 steps right.',
    '-5 + 8 = 3.'
  ),
  makeSimpleQ(
    'int-2',
    'Integers',
    'medium',
    'Question 2: Negative Multiplication',
    'Calculate: (-4) × (-6) = ?',
    ['24', '-24', '10', '-10'],
    '24',
    'Multiplying two negative numbers yields a positive product.',
    '(-4) × (-6) = +24.'
  ),
  makeSimpleQ(
    'int-3',
    'Integers',
    'medium',
    'Question 3: Absolute Value',
    'What is the absolute value |-15|?',
    ['15', '-15', '0', '30'],
    '15',
    'Absolute value measures magnitude distance from 0 regardless of sign.',
    '|-15| = 15.'
  ),
];

// Ratios
export const ratiosQuestions: Question[] = [
  makeSimpleQ(
    'rat-1',
    'Ratios & Proportion',
    'easy',
    'Question 1: Simplify Ratio',
    'Simplify the ratio 8 : 12 to its lowest terms.',
    ['2 : 3', '3 : 4', '4 : 6', '1 : 2'],
    '2 : 3',
    'Divide both terms 8 and 12 by their GCD 4.',
    '8 : 12 = 2 : 3.'
  ),
  makeSimpleQ(
    'rat-2',
    'Ratios & Proportion',
    'medium',
    'Question 2: Proportional Scaling',
    'If 3 apples cost $6, how much do 7 apples cost?',
    ['$14', '$12', '$16', '$10'],
    '14',
    'Unit rate per apple = $6 / 3 = $2. Cost for 7 apples = 7 × $2 = $14.',
    'Unit rate = $2 per apple. 7 × 2 = $14.'
  ),
  makeSimpleQ(
    'rat-3',
    'Ratios & Proportion',
    'medium',
    'Question 3: Ratio Partition',
    'Divide $50 in the ratio 2 : 3.',
    ['$20 and $30', '$25 and $25', '$15 and $35', '$10 and $40'],
    '$20 and $30',
    'Total ratio parts = 2 + 3 = 5. Value per part = $50 / 5 = $10. Shares are 2×10=$20 and 3×10=$30.',
    '2 parts = $20, 3 parts = $30.'
  ),
];

// Percentages
export const percentagesQuestions: Question[] = [
  makeSimpleQ(
    'pct-1',
    'Percentages',
    'easy',
    'Question 1: Calculate Percentage',
    'What is 20% of 150?',
    ['30', '20', '25', '35'],
    '30',
    'Convert 20% to decimal 0.20 and multiply: 0.20 × 150 = 30.',
    '0.20 × 150 = 30.'
  ),
  makeSimpleQ(
    'pct-2',
    'Percentages',
    'medium',
    'Question 2: Percentage Increase',
    'A price increases from $80 to $100. What is the percentage increase?',
    ['25%', '20%', '30%', '15%'],
    '25%',
    'Increase = $100 - $80 = $20. % Increase = (20 / 80) × 100 = 25%.',
    '(20 / 80) × 100 = 25%.'
  ),
  makeSimpleQ(
    'pct-3',
    'Percentages',
    'medium',
    'Question 3: Discount Calculation',
    'An item priced at $60 is on sale for 15% off. What is the discount amount?',
    ['$9', '$6', '$12', '$15'],
    '$9',
    'Discount = 15% of $60 = 0.15 × 60 = $9.',
    '0.15 × 60 = $9.'
  ),
];

// Statistics
export const statisticsQuestions: Question[] = [
  makeSimpleQ(
    'stat-1',
    'Statistics',
    'easy',
    'Question 1: Calculate Mean',
    'Find the mean of the data set: 4, 8, 12, 16.',
    ['10', '8', '12', '14'],
    '10',
    'Sum = 4 + 8 + 12 + 16 = 40. Mean = 40 / 4 = 10.',
    '40 / 4 = 10.'
  ),
  makeSimpleQ(
    'stat-2',
    'Statistics',
    'medium',
    'Question 2: Find Median',
    'Find the median of the data set: 3, 7, 9, 12, 15.',
    ['9', '7', '12', '9.2'],
    '9',
    'Sort in order: 3, 7, 9, 12, 15. The middle value is 9.',
    'Middle value is 9.'
  ),
  makeSimpleQ(
    'stat-3',
    'Statistics',
    'medium',
    'Question 3: Data Range',
    'What is the range of the numbers: 5, 12, 19, 2, 14?',
    ['17', '19', '14', '12'],
    '17',
    'Range = Maximum value (19) minus Minimum value (2) = 17.',
    '19 - 2 = 17.'
  ),
];

// Trigonometry
export const trigonometryQuestions: Question[] = [
  makeSimpleQ(
    'trig-1',
    'Trigonometry',
    'easy',
    'Question 1: Sine Ratio',
    'In a right triangle, sin(θ) is defined as:',
    ['Opposite / Hypotenuse', 'Adjacent / Hypotenuse', 'Opposite / Adjacent', 'Hypotenuse / Opposite'],
    'Opposite / Hypotenuse',
    'Remember SOH-CAH-TOA: SOH means Sine = Opposite / Hypotenuse.',
    'sin(θ) = Opposite / Hypotenuse.'
  ),
  makeSimpleQ(
    'trig-2',
    'Trigonometry',
    'medium',
    'Question 2: Exact Value sin(30°)',
    'What is the exact value of sin(30°)?',
    ['0.5', '1', '0.866', '0'],
    '0.5',
    'sin(30°) = 1/2 = 0.5.',
    'sin(30°) = 0.5.'
  ),
  makeSimpleQ(
    'trig-3',
    'Trigonometry',
    'medium',
    'Question 3: Pythagorean Identity',
    'Complete the identity: sin²(θ) + cos²(θ) = ?',
    ['1', '0', 'tan²(θ)', '2'],
    '1',
    'The fundamental Pythagorean trigonometric identity states sin²(θ) + cos²(θ) = 1.',
    'sin²(θ) + cos²(θ) = 1.'
  ),
];

// Differential Calculus
export const calculusQuestions: Question[] = [
  makeSimpleQ(
    'calc-1',
    'Differential Calculus',
    'easy',
    'Question 1: Power Rule Derivative',
    'What is the derivative of f(x) = x³?',
    ['3x²', 'x²', '3x', 'x³/3'],
    '3x²',
    'Power Rule: d/dx (xⁿ) = n·xⁿ⁻¹. For x³, derivative is 3x².',
    'd/dx (x³) = 3x².'
  ),
  makeSimpleQ(
    'calc-2',
    'Differential Calculus',
    'medium',
    'Question 2: Derivative of Constant',
    'What is the derivative of a constant number C = 7?',
    ['0', '7', '1', '7x'],
    '0',
    'The rate of change of a constant value is always zero.',
    'd/dx (7) = 0.'
  ),
  makeSimpleQ(
    'calc-3',
    'Differential Calculus',
    'medium',
    'Question 3: Slope of Tangent Line',
    'Find the slope of the tangent line to f(x) = 2x² at x = 3.',
    ['12', '6', '18', '4'],
    '12',
    'Derivative f\'(x) = 4x. Evaluated at x = 3: 4 × 3 = 12.',
    'f\'(3) = 4(3) = 12.'
  ),
];

// Integral Calculus
export const integralCalculusQuestions: Question[] = [
  makeSimpleQ(
    'intcalc-1',
    'Integral Calculus',
    'medium',
    'Question 1: Indefinite Integration',
    'What is the indefinite integral ∫ 2x dx?',
    ['x² + C', '2x² + C', 'x + C', '2 + C'],
    'x² + C',
    'Reverse Power Rule: ∫ xⁿ dx = xⁿ⁺¹ / (n+1). ∫ 2x dx = 2(x²/2) + C = x² + C.',
    '∫ 2x dx = x² + C.'
  ),
  makeSimpleQ(
    'intcalc-2',
    'Integral Calculus',
    'medium',
    'Question 2: Definite Integral',
    'Evaluate the definite integral ∫₀² 3x² dx.',
    ['8', '6', '12', '4'],
    '8',
    'Antiderivative F(x) = x³. F(2) - F(0) = 2³ - 0³ = 8.',
    '2³ - 0³ = 8.'
  ),
];

// Sets
export const setsQuestions: Question[] = [
  makeSimpleQ(
    'sets-1',
    'Sets',
    'easy',
    'Question 1: Set Intersection',
    'Given Set A = {1, 2, 3} and Set B = {3, 4, 5}, what is A ∩ B?',
    ['{3}', '{1, 2, 3, 4, 5}', '{1, 2}', '{}'],
    '{3}',
    'Intersection A ∩ B includes elements present in BOTH Set A and Set B.',
    'The common element is {3}.'
  ),
  makeSimpleQ(
    'sets-2',
    'Sets',
    'medium',
    'Question 2: Set Union',
    'What is the union A ∪ B for A = {a, b} and B = {b, c}?',
    ['{a, b, c}', '{b}', '{a, c}', '{}'],
    '{a, b, c}',
    'Union A ∪ B combines all unique elements from both sets.',
    'A ∪ B = {a, b, c}.'
  ),
];

// Functions
export const functionsQuestions: Question[] = [
  makeSimpleQ(
    'func-1',
    'Functions',
    'easy',
    'Question 1: Function Evaluation',
    'Given f(x) = 3x - 4, evaluate f(5).',
    ['11', '15', '9', '19'],
    '11',
    'Substitute x = 5 into 3x - 4: 3(5) - 4 = 15 - 4 = 11.',
    '3(5) - 4 = 11.'
  ),
  makeSimpleQ(
    'func-2',
    'Functions',
    'medium',
    'Question 2: Function Composition',
    'If f(x) = 2x and g(x) = x + 3, find (f ∘ g)(4).',
    ['14', '11', '8', '16'],
    '14',
    'First compute g(4) = 4 + 3 = 7. Then compute f(7) = 2 × 7 = 14.',
    'f(g(4)) = f(7) = 14.'
  ),
];

// Matrices
export const matricesQuestions: Question[] = [
  makeSimpleQ(
    'mat-1',
    'Matrices',
    'medium',
    'Question 1: 2x2 Determinant',
    'Calculate the determinant of matrix [[4, 2], [1, 3]].',
    ['10', '14', '12', '8'],
    '10',
    'Determinant det = (a×d) - (b×c) = (4×3) - (2×1) = 12 - 2 = 10.',
    '(4×3) - (2×1) = 10.'
  ),
  makeSimpleQ(
    'mat-2',
    'Matrices',
    'medium',
    'Question 2: Identity Matrix',
    'What is the 2x2 Identity Matrix I₂?',
    ['[[1, 0], [0, 1]]', '[[0, 1], [1, 0]]', '[[1, 1], [1, 1]]', '[[0, 0], [0, 0]]'],
    '[[1, 0], [0, 1]]',
    'The identity matrix has 1s on main diagonal and 0s elsewhere.',
    '[[1, 0], [0, 1]].'
  ),
];

// Vectors
export const vectorsQuestions: Question[] = [
  makeSimpleQ(
    'vec-1',
    'Vectors',
    'medium',
    'Question 1: Vector Magnitude',
    'Find the magnitude of vector v = ⟨3, 4⟩.',
    ['5', '7', '25', '1'],
    '5',
    'Magnitude |v| = √(3² + 4²) = √(9 + 16) = √25 = 5.',
    '√(3² + 4²) = 5.'
  ),
  makeSimpleQ(
    'vec-2',
    'Vectors',
    'medium',
    'Question 2: Vector Dot Product',
    'Calculate dot product of u = ⟨1, 3⟩ and v = ⟨4, 2⟩.',
    ['10', '14', '7', '8'],
    '10',
    'Dot product u · v = (1×4) + (3×2) = 4 + 6 = 10.',
    '(1×4) + (3×2) = 10.'
  ),
];

// Trigonometry / Mensuration / Polynomials / Quadratics / Financial Math / Logical Reasoning sample question generator
export const numberSystemsQuestions: Question[] = [
  makeSimpleQ(
    'ns-1',
    'Number Systems',
    'easy',
    'Binary Conversion',
    'What is binary 101 in decimal?',
    ['5', '3', '7', '6'],
    '5',
    'Read the bits as powers of 2 from right to left.',
    '101₂ = (1×4) + (0×2) + (1×1) = 5.'
  ),
];

export const mensurationQuestions: Question[] = [
  makeSimpleQ(
    'men-1',
    'Mensuration',
    'medium',
    'Cylinder Volume',
    'Formula for cylinder volume with radius r and height h is:',
    ['π r² h', '2π r h', '4/3 π r³', 'π r h'],
    'π r² h',
    'Use base area × height.',
    'V = π r² h.'
  ),
];

export const polynomialsQuestions: Question[] = [
  makeSimpleQ(
    'poly-1',
    'Polynomials',
    'medium',
    'Polynomial Degree',
    'What is the degree of polynomial 4x³ + 2x² - 5?',
    ['3', '4', '2', '5'],
    '3',
    'The degree is the largest exponent on x.',
    'Highest exponent power is 3.'
  ),
];

export const quadraticsQuestions: Question[] = [
  makeSimpleQ(
    'quad-1',
    'Quadratic Equations',
    'medium',
    'Quadratic Roots',
    'Find the roots of x² - 9 = 0.',
    ['x = ±3', 'x = 3 only', 'x = 9', 'x = 0'],
    'x = ±3',
    'Move 9 to the other side and take the square root.',
    'x² = 9 → x = ±3.'
  ),
];

export const complexNumbersQuestions: Question[] = [
  makeSimpleQ(
    'cplx-1',
    'Complex Numbers',
    'hard',
    'Imaginary Unit',
    'What is i² in complex numbers?',
    ['-1', '1', 'i', '0'],
    '-1',
    'Recall that i is defined as the square root of -1.',
    'i = √(-1) so i² = -1.'
  ),
];

export const financialMathQuestions: Question[] = [
  makeSimpleQ(
    'fin-1',
    'Financial Mathematics',
    'medium',
    'Simple Interest',
    'Calculate simple interest on $1000 at 5% rate for 2 years.',
    ['$100', '$50', '$1050', '$200'],
    '$100',
    'Use the simple interest formula I = P × R × T.',
    'I = P × R × T = 1000 × 0.05 × 2 = $100.'
  ),
];

export const logicalReasoningQuestions: Question[] = [
  makeSimpleQ(
    'log-1',
    'Logical Reasoning',
    'easy',
    'Syllogism Logic',
    'All dogs are animals. Buddy is a dog. What follows logically?',
    ['Buddy is an animal', 'Buddy is a cat', 'All animals are dogs', 'None'],
    'Buddy is an animal',
    'If every dog is an animal, then Buddy must be an animal too.',
    'Direct deductive syllogism.'
  ),
];

export const ALL_EXTRA_QUESTION_BANKS: Record<string, Question[]> = {
  Fractions: fractionsQuestions,
  Decimals: decimalsQuestions,
  Integers: integersQuestions,
  'Ratios & Proportion': ratiosQuestions,
  Percentages: percentagesQuestions,
  Statistics: statisticsQuestions,
  Trigonometry: trigonometryQuestions,
  'Differential Calculus': calculusQuestions,
  'Integral Calculus': integralCalculusQuestions,
  Sets: setsQuestions,
  Functions: functionsQuestions,
  Matrices: matricesQuestions,
  Vectors: vectorsQuestions,
  'Number Systems': numberSystemsQuestions,
  Mensuration: mensurationQuestions,
  Polynomials: polynomialsQuestions,
  'Quadratic Equations': quadraticsQuestions,
  'Complex Numbers': complexNumbersQuestions,
  'Financial Mathematics': financialMathQuestions,
  'Logical Reasoning': logicalReasoningQuestions,
};
