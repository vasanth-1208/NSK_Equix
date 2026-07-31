export interface CourseCatalogCourse {
  title: string;
  tags: string[];
  imageUrl: string;
}

export interface CourseCatalogSection {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  completion?: string;
  courses: CourseCatalogCourse[];
}

export interface CourseCatalogDocument {
  slug: string;
  pageTitle: string;
  pageSubtitle: string;
  intro: string;
  askPrompt: string;
  heroImageUrl: string;
  sections: CourseCatalogSection[];
  archivedTitle: string;
  archivedSubtitle: string;
  archivedCourses: string[];
}

const course = (title: string, tags: string[], imageUrl: string): CourseCatalogCourse => ({ title, tags, imageUrl });

export const courseCatalogSeed: CourseCatalogDocument = {
  slug: "brilliant-catalog",
  pageTitle: "Courses",
  pageSubtitle: "Learning Paths",
  intro: "Step-by-step paths to mastery",
  askPrompt: "What do you want to learn?",
  heroImageUrl: "https://ds055uzetaobb.cloudfront.net/category-images/VersionDefault-nTCdZP.png",
  sections: [
    {
      id: "math-foundations",
      tag: "GRADES 4–7",
      title: "Math Foundations",
      subtitle: "Strengthen pre-algebra skills in later elementary and early middle school",
      imageUrl: "https://ds055uzetaobb.cloudfront.net/category-images/Foundational_Math-wv6lLw.png",
      completion: "1% complete",
      courses: [
        course("Fractions", ["New", "GR 4–5"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/pre-algebra-LxbQq6.png?width=204"),
        course("Solving Equations", ["GR 5–6"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Linear_Equations_1-KOclY7.png?width=204"),
        course("Negative Numbers", ["GR 6–7"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Negative_Numbers-KDpY7n.png?width=204"),
        course("Coordinate Plane", ["GR 6–7"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Coordinate_Plane-TjmV5y.png?width=204"),
        course("Percents", ["GR 6–7"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Percents-m6xEg2.png?width=204"),
        course("Proportional Reasoning", ["GR 6–7"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Proportional_Reasoning-5aofQr.png?width=204"),
      ],
    },
    {
      id: "programming-cs",
      tag: "FOUNDATIONAL",
      title: "Programming & CS",
      subtitle: "Speak the language of computers",
      imageUrl: "https://ds055uzetaobb.cloudfront.net/category-images/Computer_Science-JEbqeF.png",
      courses: [
        course("Thinking in Code", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/thinking-in-code-DolooX.png?width=204"),
        course("Programming with Variables", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/using-variables-iy9wL7.png?width=204"),
        course("Programming with Functions", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Programming_with_Functions-NL91vb.png?width=204"),
        course("Algorithmic Thinking", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Algorithmic_Thinking-ZSOEgi.png?width=204"),
        course("Computer Science Fundamentals", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/computer-science-algorithms-jF6RDo.png?width=204"),
        course("How AI Works", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/how-llms-work-xk99Hz.png?width=204"),
        course("Introduction to Neural Networks", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/intro-neural-networks-jAxpjj.png?width=204"),
      ],
    },
    {
      id: "algebra-fundamentals",
      tag: "GRADES 7–9",
      title: "Algebra Fundamentals",
      subtitle: "Build algebra tools for success in middle grades and beyond",
      imageUrl: "https://ds055uzetaobb.cloudfront.net/category-images/Foundations_of_Algebra-6MUKk8.png",
      completion: "1% complete",
      courses: [
        course("Linear Equations", ["GR 7–8"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Linear_Equations_1-KOclY7.png?width=204"),
        course("Coordinate Geometry", ["GR 7–8"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Coordinate_Geometry-bgclJY.png?width=204"),
        course("Linear Relationships", ["GR 8–9"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Linear_Functions-uZpt3z.png?width=204"),
        course("Exponents and Radicals", ["GR 8"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Exponents_and_Radicals-ql92EE.png?width=204"),
        course("Visual Algebra", ["GR 8–9"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Visual_Algebra_1-wiJeeI.png?width=204"),
      ],
    },
    {
      id: "intermediate-algebra",
      tag: "GRADES 8–11",
      title: "Intermediate Algebra",
      subtitle: "Understand core ideas to crush early high school courses like Algebra 1 or Integrated Math 1 and 2",
      imageUrl: "https://ds055uzetaobb.cloudfront.net/category-images/Advanced_Algebra-oWV2Cs.png",
      courses: [
        course("Introduction to Functions", ["GR 8–9"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Introduction_to_Functions-apEPPm.png?width=204"),
        course("Linear Systems", ["New", "GR 8–9"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Linear_Systems-dEvpsN.png?width=204"),
        course("Quadratics", ["GR 9"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Quadratics-ltqHFa.png?width=204"),
        course("Coordinate Transformations", ["GR 8–9"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Transformations-Qj86QE.png?width=204"),
        course("Exponentials and Logarithms", ["GR 9–10"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Exponential_Functions-fRmu9W.png?width=204"),
      ],
    },
    {
      id: "advanced-algebra",
      tag: "GRADES 11–12",
      title: "Advanced Algebra",
      subtitle: "Study the functions and graphs of later high school courses like Algebra 2, Integrated Math 2 and 3, and Precalculus",
      imageUrl: "https://ds055uzetaobb.cloudfront.net/category-images/Advanced_Algebra-oWV2Cs.png",
      courses: [
        course("Trigonometric Functions", ["GR 11–12"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Trigonometric_Functions-xayhLE.png?width=204"),
        course("Polar Coordinate Plane", ["GR 12"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Polar_Coordinates-yDI3Po.png?width=204"),
        course("Complex Numbers", ["New", "GR 11–12"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Complex_Numbers-ZEqaF7.png?width=204"),
        course("Polynomials", ["New", "GR 11–12"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Polynomials-yvRWkg.png?width=204"),
        course("Equations and Curves", ["New", "GR 11–12"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Equations_and_Curves-6om9pv.png?width=204"),
        course("Vectors and Matrices", ["GR 11–12"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Vectors-43nO1R.png?width=204"),
      ],
    },
    {
      id: "python",
      tag: "INTERMEDIATE",
      title: "Python",
      subtitle: "Translate ideas into powerful code",
      imageUrl: "https://ds055uzetaobb.cloudfront.net/category-images/Python-nknyB5.png",
      courses: [
        course("Thinking in Python", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/tip_course_card-67QnUj.png?width=204"),
        course("Functions in Python", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Functions_in_Python-8aTmlc.png?width=204"),
        course("Recursion in Python", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Recursion_in_Python_1-FEJb29.png?width=204"),
        course("Algorithms in Python", ["New", "ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Algorithms_in_Python-sttSbf.png?width=204"),
        course("Object-Oriented Programming in Python", ["New", "ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/OOPiP_Course_Card-nVtxSh.png?width=204"),
      ],
    },
    {
      id: "data-analysis",
      tag: "INTERMEDIATE",
      title: "Data Analysis",
      subtitle: "Know your stuff in probability and data analysis",
      imageUrl: "https://ds055uzetaobb.cloudfront.net/category-images/Data-QPQ8Ve.png",
      courses: [
        course("Exploring Data Visually", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/total-AuJUe6.png?width=204"),
        course("Probability in Data", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/probability-fundamentals-nsVvo6.png?width=204"),
        course("Clustering & Classification", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/skip-Clustering-9m6GmH.png?width=204"),
        course("Regression", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/explaining-variation-QDWLIX.png?width=204"),
        course("Predicting with Probability", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/probabilistic-prediction-cDrWMA.png?width=204"),
      ],
    },
    {
      id: "science",
      tag: "FOUNDATIONAL TO ADVANCED",
      title: "Science",
      subtitle: "See the science in the world around you",
      imageUrl: "https://ds055uzetaobb.cloudfront.net/category-images/Science-eBE22L.png",
      courses: [
        course("Scientific Thinking", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/puzzle-science-vL2Jb1.png?width=204"),
        course("Circuits", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/physics-everyday_1-3m6imB.png?width=204"),
        course("Digital Circuits", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Frame_316134040-IrxF89.png?width=204"),
        course("Kurzgesagt – Beyond the Nutshell", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/nutshell-mIGflD.png?width=204"),
        course("Science Puzzles", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/science-puzzles-long-set-yRNtzP.png?width=204"),
        course("Quantum Computing", ["ADVANCED"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/quantum-computing-3HvKZl.png?width=204"),
      ],
    },
    {
      id: "logical-reasoning",
      tag: "FOUNDATIONAL",
      title: "Logical Reasoning",
      subtitle: "Sharpen your reasoning skills",
      imageUrl: "https://ds055uzetaobb.cloudfront.net/category-images/Logic-0bR4IX.png",
      courses: [
        course("Logic", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/logic-deduction-fHm1JW.png?width=204"),
        course("Truth and Lies", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Toggle_Logic_Course_Card-MGztCN.png?width=204"),
        course("Digital Circuits", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/logical-languages-PaiPd6.png?width=204"),
        course("Reasoning with Logic", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/logical-languages-PaiPd6.png?width=204"),
      ],
    },
    {
      id: "everyday-math",
      tag: "ALL AGES",
      title: "Everyday Math",
      subtitle: "Apply math reasoning to practical contexts",
      imageUrl: "https://ds055uzetaobb.cloudfront.net/category-images/everyday_math_course_card_default-i2MtUw.png",
      courses: [
        course("Everyday Statistics", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Everyday_Stats-owr7OU.png?width=204"),
        course("Probability and Chance", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Probability_And_Chance-qRuc60.png?width=204"),
        course("Geometry and Measurement", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/geometry-fundamentals-YodL7x.png?width=204"),
        course("Real-World Algebra", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/using-variables-iy9wL7.png?width=204"),
      ],
    },
    {
      id: "technology",
      tag: "INTERMEDIATE",
      title: "Technology",
      subtitle: "Deepen your knowledge of how things work",
      imageUrl: "https://ds055uzetaobb.cloudfront.net/category-images/Technology-JFXNyW.png",
      courses: [
        course("How AI Works", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/how-llms-work-xk99Hz.png?width=204"),
        course("Digital Circuits", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/how-computers-work-Q3myzq.png?width=204"),
        course("How Technology Works", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/how-computers-work-Q3myzq.png?width=204"),
        course("Search Engines", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/search-fundamentals-G1nv3e.png?width=204"),
        course("Cryptocurrency", ["ADVANCED"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/cryptocurrency-8FJEOZ.png?width=204"),
        course("Quantum Computing", ["ADVANCED"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/quantum-computing-3HvKZl.png?width=204"),
      ],
    },
    {
      id: "advanced-math",
      tag: "ADVANCED",
      title: "Advanced Math",
      subtitle: "Dive into key ideas in derivatives, integrals, vectors, and beyond",
      imageUrl: "https://ds055uzetaobb.cloudfront.net/category-images/Advanced_Math-1pGcod.png",
      courses: [
        course("Calculus", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/calculus-nutshell-U2ccQk.png?width=204"),
        course("Vectors and Matrices", ["GR 11–12"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/Vectors-43nO1R.png?width=204"),
      ],
    },
    {
      id: "mind-bending-math",
      tag: "FOUNDATIONAL TO ADVANCED",
      title: "Mind-Bending Math",
      subtitle: "Stretch your mind to infinity",
      imageUrl: "https://ds055uzetaobb.cloudfront.net/category-images/Mind-bending_Math-TcrRkW.png",
      courses: [
        course("100 Days of Puzzles", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/puzzles-100-pLCnZk.png?width=204"),
        course("Strategy Puzzles", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/strategic-puzzles-long-set-W1RfF3.png?width=204"),
        course("Math Puzzles", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/foundation-puzzles-long-set-gYC4xn.png?width=204"),
        course("Infinity", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/infinity-cbyEwd.png?width=204"),
        course("Number Theory", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/basic-number-theory-aLh2ND.png?width=204"),
        course("Geometric Thinking", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/basic-2d-geometry-Lgl7fm.png?width=204"),
        course("Bayesian Probability", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/knowledge-and-uncertainty-TdnBt2.png?width=204"),
        course("Contest Math", ["ALL AGES"], "https://ds055uzetaobb.cloudfront.net/brioche/chapter/math-competition-fundamentals-ifmZin.png?width=204"),
      ],
    },
  ],
  archivedTitle: "Archived courses",
  archivedSubtitle: "Historical courses remain in the database for reference.",
  archivedCourses: ["Courses | Brilliant"],
};
