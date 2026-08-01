import {
  ChartSpline,
  CircleDashed,
  FunctionSquare,
  type LucideIcon,
} from "lucide-react";

export type PracticeLabKey =
  | "equation-playground"
  | "graph-explorer"
  | "coordinate-challenge";

export type PracticeLab = {
  key: PracticeLabKey;
  title: string;
  label: string;
  difficulty: string;
  time: string;
  description: string;
  details: string;
  route: string;
  icon: LucideIcon;
  features: string[];
  examples: string[];
};

export const practiceLabs: Record<PracticeLabKey, PracticeLab> = {
  "equation-playground": {
    key: "equation-playground",
    title: "Equation Playground",
    label: "Algebra Lab",
    difficulty: "Foundational",
    time: "12 min",
    description: "Create, simplify, expand, factorize, and solve equations interactively.",
    details: "Work through linear expressions, equation balancing, and symbol manipulation with a clean, hands-on workspace.",
    route: "/practice/equation-playground",
    icon: FunctionSquare,
    features: ["Equation editor", "Live rendering", "Undo / Redo", "Solve and verify"],
    examples: ["Simplify expressions", "Expand brackets", "Factorize forms", "Solve linear equations"],
  },
  "graph-explorer": {
    key: "graph-explorer",
    title: "Graph Explorer",
    label: "Graph Lab",
    difficulty: "Intermediate",
    time: "15 min",
    description: "Plot functions, compare behavior, and investigate intercepts and transformations.",
    details: "Compare curves, inspect intercepts, and see how equations change across linear, quadratic, cubic, exponential, and trigonometric families.",
    route: "/practice/graph-explorer",
    icon: ChartSpline,
    features: ["Plot equations", "Zoom and pan", "Intercepts", "Grid toggle"],
    examples: ["Linear", "Quadratic", "Cubic", "Exponential"],
  },
  "coordinate-challenge": {
    key: "coordinate-challenge",
    title: "Coordinate Challenge",
    label: "Geometry Lab",
    difficulty: "Foundational",
    time: "10 min",
    description: "Master coordinate geometry through drag, drop, distance, midpoint, and quadrant tasks.",
    details: "Practice plotting points, measuring distance, exploring midpoints, and building simple coordinate constructions.",
    route: "/practice/coordinate-challenge",
    icon: CircleDashed,
    features: ["Plot points", "Drag points", "Midpoint", "Quadrant challenges"],
    examples: ["Measure distance", "Build polygons", "Coordinate games", "Midpoint explorer"],
  },
};
