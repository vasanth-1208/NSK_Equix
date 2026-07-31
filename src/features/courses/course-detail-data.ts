export interface CourseLessonGroup {
  level: string;
  title: string;
  lessons: string[];
  highlighted?: boolean;
}

export interface CourseDetail {
  slug: string;
  title: string;
  description: string;
  iconUrl: string;
  lessonsCount: string;
  exercisesCount: string;
  levels: CourseLessonGroup[];
  featuredLesson: string;
  nextLesson: string;
  nextLessonDescription: string;
}

const linearEquationsIcon = "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Linear_Equations_1-KOclY7.png?width=204";
const coordinateGeometryIcon = "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Coordinate_Geometry-bgclJY.png?width=204";
const negativeNumbersIcon = "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Negative_Numbers-KDpY7n.png?width=204";
const linearRelationshipsIcon = "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Linear_Functions-uZpt3z.png?width=204";
const exponentsAndRadicalsIcon = "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Exponents_and_Radicals-ql92EE.png?width=204";
const visualAlgebraIcon = "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Visual_Algebra_1-wiJeeI.png?width=204";

export const fractionsDetail: CourseDetail = {
  slug: "fractions",
  title: "Fractions",
  description: "Learn to wield important tools in number sense and computation.",
  iconUrl: "https://ds055uzetaobb.cloudfront.net/brioche/chapter/pre-algebra-LxbQq6.png?width=204",
  lessonsCount: "27 Lessons",
  exercisesCount: "363 Exercises",
  levels: [
    {
      level: "Level 1",
      title: "Visualize Fractions",
      highlighted: true,
      lessons: ["Finding Half", "Combining Parts", "Splitting Parts", "Splitting and Combining", "Equal Parts", "Level Check"],
    },
    {
      level: "Level 2",
      title: "Equivalent Fractions",
      lessons: ["Sixths and Twelfths", "Eighths and Sixteenths", "Making Equivalent Fractions", "Simplifying Fractions", "Equivalent Fractions", "Identifying Equivalents", "Level Check"],
    },
    {
      level: "Level 3",
      title: "Comparing Fractions",
      lessons: ["Comparing Numerators", "Comparing Denominators", "Comparing Equivalents", "Comparing More Equivalents", "Identifying the Greatest"],
    },
    {
      level: "Level 4",
      title: "Adding Fractions",
      lessons: ["Adding Fractions", "Adding Same-Sized Fractions", "Adding Unlike Parts", "Adding Unit Fractions", "Adding Any Fractions"],
    },
    {
      level: "Level 5",
      title: "Multiplying Fractions",
      lessons: ["Multiples of Fractions", "Expressing Multiples", "Fractions of Unit Fractions", "Products of Unit Fractions", "Fraction of Any Fraction", "Multiplying Fractions"],
    },
  ],
  featuredLesson: "Finding Half",
  nextLesson: "Solving Equations",
  nextLessonDescription: "Start your algebra journey here with an introduction to variables and equations.",
};

export const linearEquationsDetail: CourseDetail = {
  slug: "linear-equations",
  title: "Linear Equations",
  description: "Build a solid foundation in algebra through hands-on exploration of expressions and equations.",
  iconUrl: linearEquationsIcon,
  lessonsCount: "59 Lessons",
  exercisesCount: "769 Exercises",
  levels: [
    {
      level: "Level 1",
      title: "Linear Expressions",
      highlighted: true,
      lessons: ["Variables", "Finding Unknown Values", "Combining and Coefficients", "Writing Expressions", "Level Review"],
    },
    {
      level: "Level 2",
      title: "Solving Equations",
      lessons: ["Dividing to Solve", "Solving in Two Steps", "Equation Solving Moves", "Dividing First", "Multiple Steps", "Level Review"],
    },
    {
      level: "Level 3",
      title: "Solving Inequalities",
      lessons: ["Solutions to Inequalities", "Graphing Solutions", "Reading Inequalities", "Finding the Boundary", "Solving Inequalities", "Level Review"],
    },
    {
      level: "Level 4",
      title: "Combining Terms",
      lessons: ["Combining Terms", "Combining to Solve", "Variables on Both Sides", "Solving Equations", "Level Review"],
    },
    {
      level: "Level 5",
      title: "Negative Values",
      lessons: ["Negative Values", "Missing Values and Negatives", "Negative Constants", "Negative Coefficients", "More Missing Values", "Level Review"],
    },
    {
      level: "Level 6",
      title: "Solving with Negatives",
      lessons: ["Negative Solutions", "Subtraction and Negative Coefficients", "Rewriting -x", "Combining Negatives", "Level Review"],
    },
    {
      level: "Level 7",
      title: "Solving Inequalities with Negatives",
      lessons: ["Testing Values in Inequalities", "Dividing by a Negative Value", "Graphing Solutions", "Solving Inequalities", "Level Review"],
    },
    {
      level: "Level 8",
      title: "Distributing",
      lessons: ["Multiples", "Distributing", "Distributing with Negatives", "Distributing to Solve", "Distribute or Divide", "More Distributing to Solve", "Combining Groups", "Level Review"],
    },
    {
      level: "Level 9",
      title: "Factoring",
      lessons: ["Factoring Constants", "Factoring and Distributing", "Greatest Common Factor", "Factoring to Solve", "Level Review"],
    },
    {
      level: "Level 10",
      title: "Equations with No or Many Solutions",
      lessons: ["No Solutions", "Many Solutions", "Identifying Solutions", "Level Review"],
    },
    {
      level: "Level 11",
      title: "Working with Fractions",
      lessons: ["Reciprocals", "Same Denominator", "Different Denominators", "Eliminating Denominators", "Fractions Outside and Inside", "Level Review"],
    },
    {
      level: "Level 12",
      title: "Working with Decimals",
      lessons: ["Adding Percentages", "Subtracting Percentages", "Two Discounts", "Comparing Deals", "Level Review"],
    },
    {
      level: "Level 13",
      title: "Compound Inequalities",
      lessons: ["Multiple Inequalities", "Writing Compound Inequalities", "Either Inequality", "Combining Graphs", "Solving Compound Inequalities"],
    },
  ],
  featuredLesson: "Variables",
  nextLesson: "Coordinate Geometry",
  nextLessonDescription: "Use coordinates and the areas of shapes to derive Pythagoras' Theorem.",
};

export const coordinateGeometryDetail: CourseDetail = {
  slug: "coordinate-geometry",
  title: "Coordinate Geometry",
  description: "Use coordinates and the areas of shapes to derive Pythagoras' Theorem.",
  iconUrl: coordinateGeometryIcon,
  lessonsCount: "44 Lessons",
  exercisesCount: "494 Exercises",
  levels: [
    {
      level: "Level 1",
      title: "Measuring Separation",
      highlighted: true,
      lessons: ["Separation Between Points", "Combining Separations", "The Closest Point", "Comparing Distance", "Level Check"],
    },
    {
      level: "Level 2",
      title: "Estimating Distance",
      lessons: ["Within a Distance", "Distance Ranges", "Equal Distance", "Estimating Distance", "Level Check"],
    },
    {
      level: "Level 3",
      title: "Measuring Area",
      lessons: ["Rectangle Area", "Calculating Side Lengths", "Absolute Values", "Triangle Area", "Combining Rectangles", "Polygon Area"],
    },
    {
      level: "Level 4",
      title: "Unknown Values",
      lessons: ["Distances with Variables", "Rectangle Area Expressions", "Triangle Area Expressions", "Variable Side Lengths"],
    },
    {
      level: "Level 5",
      title: "Selecting Shapes",
      lessons: ["Selecting Shapes", "Area Expressions", "Compound Shape Expressions", "Equating Areas"],
    },
    {
      level: "Level 6",
      title: "Pythagoras",
      lessons: ["Pythagoras' Theorem", "Direct Distance", "Squares and Sides", "Demonstrating Pythagoras", "Proving Pythagoras"],
    },
    {
      level: "Level 7",
      title: "Using Pythagoras",
      lessons: ["The Unknown Side", "Distance from the Origin", "Distance from the Grid", "Distance from Coordinates"],
    },
    {
      level: "Level 8",
      title: "Radial Distance",
      lessons: ["Exact Distance", "Minimum Distance", "Minimum and Maximum Distance", "Points on a Circle"],
    },
    {
      level: "Level 9",
      title: "Circles",
      lessons: ["Circle Radius", "The Equation of a Circle", "The Missing Coordinate", "Naming Circles", "Plotting Circles"],
    },
    {
      level: "Level 10",
      title: "Shifted Circles",
      lessons: ["Leaving the Origin", "Radius from Coordinates", "General Circle Equations", "Plotting from the Equation"],
    },
  ],
  featuredLesson: "Separation Between Points",
  nextLesson: "Linear Relationships",
  nextLessonDescription: "Identify linear patterns, find rates of change, and write equations to describe lines.",
};

export const negativeNumbersDetail: CourseDetail = {
  slug: "negative-numbers",
  title: "Negative Numbers",
  description: "Learn the foundations of arithmetic with negative numbers.",
  iconUrl: negativeNumbersIcon,
  lessonsCount: "44 Lessons",
  exercisesCount: "569 Exercises",
  levels: [
    {
      level: "Level 1",
      title: "Introducing Negatives",
      highlighted: true,
      lessons: ["Positives and Negatives", "Negative Numbers", "Making Integers", "Addition", "Level Review"],
    },
    {
      level: "Level 2",
      title: "Addition, Opposites, and Zero",
      lessons: ["Increasing Value", "Decreasing Value", "Zero", "Opposites", "Adding Negatives", "Adding Negatives and Positives", "Level Review"],
    },
    {
      level: "Level 3",
      title: "Subtracting Integers",
      lessons: ["Missing Values", "Subtracting Positives", "Subtracting Negatives", "Subtracting From Zero", "Subtracting Positives 2", "Subtracting Negatives 2", "Level Review"],
    },
    {
      level: "Level 4",
      title: "Subtraction and Addition",
      lessons: ["Adding The Opposite", "Subtracting Using Addition", "Subtracting the Opposite", "Order in Subtraction", "Adding in Any Order", "Level Review"],
    },
    {
      level: "Level 5",
      title: "The Number Line",
      lessons: ["The Number Line", "Addition on the Number Line", "Adding Large Integers", "Adding Several Integers", "Subtraction from 0", "Subtraction on the Number Line", "Level Review"],
    },
    {
      level: "Level 6",
      title: "Order and Absolute Value",
      lessons: ["Ordering Integers", "Ordering Negatives", "Absolute Value", "Adding and Absolute Value", "Absolute Value Inequalities", "Reasoning with Absolute Value", "Level Review"],
    },
    {
      level: "Level 7",
      title: "Distance",
      lessons: ["Distance Between Integers", "A Pair at Every Distance", "Subtracting to Find Distance", "Absolute Value and Distance", "Reasoning About Distance", "Level Review"],
    },
    {
      level: "Level 8",
      title: "Order",
      lessons: ["Order in Expressions", "Order and Addition", "Order and Subtraction", "Rewriting Subtraction as Addition", "Strategic Rearrangement", "Longer Expressions", "Level Review"],
    },
  ],
  featuredLesson: "Positives and Negatives",
  nextLesson: "Coordinate Plane",
  nextLessonDescription: "Understand the coordinate plane to visualize the mathematical world.",
};

export const linearRelationshipsDetail: CourseDetail = {
  slug: "linear-relationships",
  title: "Linear Relationships",
  description: "Identify linear patterns, find rates of change, and write equations to describe lines.",
  iconUrl: linearRelationshipsIcon,
  lessonsCount: "45 Lessons",
  exercisesCount: "585 Exercises",
  levels: [
    {
      level: "Level 1",
      title: "Constant Change",
      highlighted: true,
      lessons: ["Points on a Line", "Increasing by One", "Removing Objects", "Decreasing Rates", "Nonlinear Relationships", "Level Review"],
    },
    {
      level: "Level 2",
      title: "Making Predictions",
      lessons: ["Finding Rates of Change", "Rates from Points", "Initial Conditions", "Using Two Points", "Level Review"],
    },
    {
      level: "Level 3",
      title: "Slope of a Line",
      lessons: ["Change per One", "Identifying Slopes", "Graph a Line", "Computing Slopes", "Coordinates to Slope", "Putting it all together", "Level Review"],
    },
    {
      level: "Level 4",
      title: "Writing Linear Expressions",
      lessons: ["Proportional Relationships", "Base Fees", "Graphing Linear Functions", "Finding the Constant Term", "Finding the Linear Term", "Interpreting a Function", "Writing the Whole Expression", "Level Review"],
    },
    {
      level: "Level 5",
      title: "Writing Equations of Lines",
      lessons: ["Shifting a Line", "Slope of a Line", "Through a Point", "Through Two Points", "Point-Slope Form", "Using Point-Slope Form", "Equations in Point-Slope Form", "Level Review"],
    },
    {
      level: "Level 6",
      title: "Parallel and Perpendicular Lines",
      lessons: ["Parallel Lines", "Equations of Parallel Lines", "Rewriting Equations", "Horizontal and Vertical Lines", "Perpendicular Lines", "Slopes of Perpendicular Lines", "Equations of Perpendicular Lines", "Level Review"],
    },
    {
      level: "Level 7",
      title: "Using Intercepts",
      lessons: ["Standard Form of an Equation", "Intercepts", "Plotting Intercepts", "Writing an Equation in Standard Form", "Level Review"],
    },
    {
      level: "Level 8",
      title: "Linear Inequalities",
      lessons: ["Solutions to Inequalities", "The Boundary Line", "Writing Inequalities", "Graphing Inequalities", "Cost Inequalities"],
    },
  ],
  featuredLesson: "Points on a Line",
  nextLesson: "Exponents and Radicals",
  nextLessonDescription: "Learn the core properties of exponents. Uncover their connection to radicals. Apply exponent rules alongside other fundamental operations.",
};

export const solvingEquationsDetail: CourseDetail = {
  slug: "solving-equations",
  title: "Solving Equations",
  description: "Start your algebra journey here with an introduction to variables and equations.",
  iconUrl: linearEquationsIcon,
  lessonsCount: "68 Lessons",
  exercisesCount: "895 Exercises",
  levels: [
    {
      level: "Level 1",
      title: "Introduction",
      highlighted: true,
      lessons: ["Finding Unknowns", "Equations with Unknowns", "Building Expressions", "Working with Unknowns", "Level Review"],
    },
    {
      level: "Level 2",
      title: "Solving by Substitution",
      lessons: ["Finding Solutions", "Solving Multiple Equations", "Rewriting Equations", "Isolating Unknowns", "Solving an Equation", "Substitution", "Level Review"],
    },
    {
      level: "Level 3",
      title: "Distributing",
      lessons: ["Groups in Equations", "Working with Groups", "Solving with Groups", "Unpacking Boxes", "Distributing", "Level Review"],
    },
    {
      level: "Level 4",
      title: "Factoring",
      lessons: ["Packing Boxes", "Factoring", "Strategic Moves", "Level Review"],
    },
    {
      level: "Level 5",
      title: "Combining and Rearranging",
      lessons: ["Combining Like Terms", "Combining in Equations", "Rearranging Terms", "Rearranging Terms in Equations", "Combining and Solving", "Grouping to Solve", "Level Review"],
    },
    {
      level: "Level 6",
      title: "Inequalities",
      lessons: ["Unbalanced Scales", "Inequalities Both Ways", "Balancing Scales", "Solutions to Inequalities", "Graphing Inequalities", "Graphing Solutions", "Level Review"],
    },
    {
      level: "Level 7",
      title: "Solving Inequalities",
      lessons: ["Finding the Boundary", "Solving Inequalities", "Including the Boundary", "Writing Inequalities", "Negations", "Putting It All Together", "Level Review"],
    },
    {
      level: "Level 8",
      title: "Substituting in Systems",
      lessons: ["Systems with Scales", "Balancing with Substitution", "Writing Systems of Equations", "Substituting Groups", "Isolating and Substituting", "Substitution Strategy", "Level Review"],
    },
    {
      level: "Level 9",
      title: "Eliminating in Systems",
      lessons: ["Subtracting Scales", "Elimination", "Multiplying to Eliminate", "Level Review"],
    },
    {
      level: "Level 10",
      title: "Reasoning by Balancing",
      lessons: ["Balancing with Variables", "Balancing with Constants", "Balancing with Two Variables", "Balancing with Equations", "Balancing with Unknown Weights", "Building Tilted Scales", "Level Review"],
    },
    {
      level: "Level 11",
      title: "Reasoning about Equations",
      lessons: ["Reasoning about Weights", "More Reasoning about Weights", "Strategic Comparisons", "Reasoning about Two Scales", "Reasoning with Equations", "Level Review"],
    },
    {
      level: "Level 12",
      title: "Reasoning about Groups of Variables",
      lessons: ["Unpacking Boxes", "Packing Boxes", "Reasoning about Unpacking", "Reasoning about Packing Boxes", "Reasoning about Multiples", "Level Review"],
    },
    {
      level: "Level 13",
      title: "Reasoning about Variables",
      lessons: ["Constraints", "More Constraints", "Reasoning with Balanced Scales", "Reasoning with Weighted Scales", "Reasoning with Scale Systems", "Constraints in Scale Systems", "Reasoning with an Inequality", "Level Review"],
    },
  ],
  featuredLesson: "Finding Unknowns",
  nextLesson: "Negative Numbers",
  nextLessonDescription: "Learn the foundations of arithmetic with negative numbers.",
};

export const exponentsAndRadicalsDetail: CourseDetail = {
  slug: "exponents-and-radicals",
  title: "Exponents and Radicals",
  description: "Learn the core properties of exponents. Uncover their connection to radicals. Apply exponent rules alongside other fundamental operations.",
  iconUrl: exponentsAndRadicalsIcon,
  lessonsCount: "83 Lessons",
  exercisesCount: "1073 Exercises",
  levels: [
    {
      level: "Level 1",
      title: "Exponent Basics",
      highlighted: true,
      lessons: ["Multiplication Patterns", "Exponents", "Bases", "Special Bases and Exponents", "Base 10", "Level Review"],
    },
    {
      level: "Level 2",
      title: "Negative Bases",
      lessons: ["Powers of -1", "Negative Bases", "Negatives and Exponents", "Level Review"],
    },
    {
      level: "Level 3",
      title: "Exponents and The Number Line",
      lessons: ["Powers of 2 on the Number Line", "Reasoning with Powers of 2", "Powers of 3 on the Number Line", "Powers of 10 on Number Lines", "Estimating with Powers of 10", "Millionaires and Billionaires", "Power Problems on Number Lines", "Level Review"],
    },
    {
      level: "Level 4",
      title: "Squares and Roots",
      lessons: ["Squaring", "Squares on the Number Line", "Square Roots", "Square Roots of Non-Squares", "The Inverse of Squaring", "Square Roots and Negatives", "Level Review"],
    },
    {
      level: "Level 5",
      title: "Higher Powers and Roots",
      lessons: ["Cubes", "Reasoning with Cubes", "Cubes on The Number Line", "Cube Roots", "Cube Roots as Inverse", "Higher Order Roots", "Level Review"],
    },
    {
      level: "Level 6",
      title: "Evaluating in Order",
      lessons: ["Order and Evaluation", "Parentheses and Exponents", "Powers, Roots, Multiplication", "Powers, Roots and Sums", "Expressions in Radicals", "Level Review"],
    },
    {
      level: "Level 7",
      title: "Exponents and Radicals in Expressions",
      lessons: ["All Operations", "Nested Grouping Symbols", "Nested Radicals and Powers", "Fraction Bar Grouping", "Complex Expressions", "Level Review"],
    },
    {
      level: "Level 8",
      title: "Operations on Radicals",
      lessons: ["Scaling Square Roots", "Adding and Subtracting Square Roots", "Areas and Roots of Squares", "Squaring Square Roots", "Multiplying Square Roots", "Rewriting Square Roots", "Adding Unlike Square Roots", "Level Review"],
    },
    {
      level: "Level 9",
      title: "Power and Product Rules",
      lessons: ["The Product Rule for Exponents", "Product Rule with Multiple Bases", "The Exponent Power Rule", "Powers of a Product", "Powers of a Fraction", "Powers of Products of Powers", "Combining Into a Single Base", "Level Review"],
    },
    {
      level: "Level 10",
      title: "Exponent Zero",
      lessons: ["Exponent Zero", "Exponent 0 on the Number Line", "Exponent Zero and Products", "Zero to the Zero", "Level Review"],
    },
    {
      level: "Level 11",
      title: "Negative Exponents",
      lessons: ["Negative Exponents", "Negative Powers on NumberLines", "Negative Powers and Products", "Negative Powers: Unit Fraction", "Negative Powers: Any Fraction", "Computing with Negative Powers", "Level Review"],
    },
    {
      level: "Level 12",
      title: "Quotients",
      lessons: ["Quotients", "Quotients and Negative Powers", "Negative Powers in Denominator", "Simplifying Multiple Bases", "Level Review"],
    },
    {
      level: "Level 13",
      title: "Prime Factorization",
      lessons: ["Prime Factors", "Repeated Prime Factors", "Primes and Powers of 10", "Multiplying Prime Factorizations", "Dividing Prime Factorizations", "Level Review"],
    },
    {
      level: "Level 14",
      title: "Fractions as Exponents",
      lessons: ["Exponent One Half", "Using the Power Rule", "Unit Fraction Exponents", "Roots and the Power Rule", "Any Fraction as an Exponent", "Root First or Power First", "Level Review"],
    },
    {
      level: "Level 15",
      title: "Scientific Notation",
      lessons: ["Powers of 10", "Shifting the Decimal Point", "Adding in Scientific Notation", "Multiplying in Scientific Notation", "Estimating Products in Scientific Notation", "Dividing in Scientific Notation", "Estimating Quotients in Scientific Notation", "Level Review"],
    },
  ],
  featuredLesson: "Multiplication Patterns",
  nextLesson: "Visual Algebra",
  nextLessonDescription: "Build patterns and sequences to start seeing algebra in a new light.",
};

export const visualAlgebraDetail: CourseDetail = {
  slug: "visual-algebra",
  title: "Visual Algebra",
  description: "Build patterns and sequences to start seeing algebra in a new light.",
  iconUrl: visualAlgebraIcon,
  lessonsCount: "66 Lessons",
  exercisesCount: "782 Exercises",
  levels: [
    {
      level: "Level 1",
      title: "Patterns",
      highlighted: true,
      lessons: ["Building Patterns", "Pattern Rules", "Linear Patterns", "Growing Patterns", "Level Review"],
    },
    {
      level: "Level 2",
      title: "Linear Patterns",
      lessons: ["Describing Patterns", "Building Expressions", "Constant Terms", "Linear Expressions", "More Linear Expressions", "Level Review"],
    },
    {
      level: "Level 3",
      title: "Building Linear Expressions",
      lessons: ["Describing Linear Patterns", "Building Linear Expressions", "Linear Pattern Gallery", "Level Review"],
    },
    {
      level: "Level 4",
      title: "Combining Linear Expressions",
      lessons: ["Two-Shape Patterns", "Combining Expressions", "Comparing Expressions", "Removing a Shape", "Combining Linear Expressions", "Level Review"],
    },
    {
      level: "Level 5",
      title: "Comparing Linear Expressions",
      lessons: ["Comparing Linear Expressions", "Comparing Constants", "Using a Table", "Comparing Rates", "Comparing More Rates", "Comparing Expressions", "Level Review"],
    },
    {
      level: "Level 6",
      title: "Quadratic Patterns",
      lessons: ["Quadratic Patterns", "Quadratics with a Constant", "Quadratics with a Linear Term", "Patterns with a Punch", "Rectangle Patterns", "Using Rectangle Area", "Level Review"],
    },
    {
      level: "Level 7",
      title: "Quadratic Expressions",
      lessons: ["A Complicated Area", "Equivalent Expressions", "Shifting the Steps", "Taking a Bite", "The Frame", "The Monster Jaw"],
    },
    {
      level: "Level 8",
      title: "Quadratic Growth",
      lessons: ["A Different Kind of Growth", "Quadratic Growth", "A Triangular Pattern", "Describing Quadratic Growth", "Linear or Quadratic", "Comparing Kinds of Growth", "Quadratic Versus Linear"],
    },
    {
      level: "Level 9",
      title: "Exponential Patterns",
      lessons: ["Exponential Patterns", "Growth Factors", "Building Exponential Patterns", "Building Linear Patterns", "ID'ing the Type of Pattern"],
    },
    {
      level: "Level 10",
      title: "Exponential Expressions",
      lessons: ["Building Exponential Expressions", "To the Zero Power", "Writing Exponential Expressions"],
    },
    {
      level: "Level 11",
      title: "Periodic Patterns",
      lessons: ["Periodic Patterns", "Extending Periodic Patterns", "Periodic Pattern Remainders", "Expressing Remainders", "Level Review"],
    },
    {
      level: "Level 12",
      title: "Periodic Expressions",
      lessons: ["Period of Two", "A Different Period", "Periodic Pattern Gallery", "Periodic Pattern Gallery 2", "Level Review"],
    },
    {
      level: "Level 13",
      title: "Alternating Patterns",
      lessons: ["Alternating Patterns", "Even and Odd Steps", "Adding Two Shapes"],
    },
    {
      level: "Level 14",
      title: "Equivalent Expressions",
      lessons: ["Describing Linear Patterns", "Describing Quadratic Patterns", "Describing Exponential Patterns", "Two Ways to See", "Other Ways to See"],
    },
  ],
  featuredLesson: "Building Patterns",
  nextLesson: "Exponents and Radicals",
  nextLessonDescription: "Learn the core properties of exponents. Uncover their connection to radicals. Apply exponent rules alongside other fundamental operations.",
};
