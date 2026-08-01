"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Beaker,
  Calculator,
  ChartSpline,
  CircleDashed,
  Dice5,
  FunctionSquare,
  Hexagon,
  LineChart,
  Ruler,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import { AppFrame } from "../app-shell/AppFrame";
import { Badge } from "../../components/ui/Badge";
import { Heading } from "../../components/ui/Heading";
import { Text } from "../../components/ui/Text";
import { cn } from "../../lib/utils";

type PracticeModule = {
  id: string;
  href?: string;
  title: string;
  description: string;
  difficulty: string;
  time: string;
  tag: string;
  accent: string;
  icon: LucideIcon;
  symbol: string;
  features: string[];
  examples: string[];
};

const practiceModules: PracticeModule[] = [
  {
    id: "equation-playground",
    href: "/practice/equation-playground",
    title: "Equation Playground",
    description: "Create, simplify, expand, factorize, and solve equations interactively.",
    difficulty: "Foundational",
    time: "12 min",
    tag: "Algebra Lab",
    accent: "from-blue-600 via-sky-500 to-cyan-400",
    icon: FunctionSquare,
    symbol: "x²",
    features: ["Equation editor", "Live rendering", "Undo / Redo", "Solve and verify"],
    examples: ["Simplify expressions", "Expand brackets", "Factorize forms", "Solve linear equations"],
  },
  {
    id: "graph-explorer",
    href: "/practice/graph-explorer",
    title: "Graph Explorer",
    description: "Plot functions, compare behavior, and investigate intercepts and transformations.",
    difficulty: "Intermediate",
    time: "15 min",
    tag: "Graph Lab",
    accent: "from-indigo-600 via-blue-500 to-sky-400",
    icon: ChartSpline,
    symbol: "ƒ",
    features: ["Plot equations", "Zoom and pan", "Intercepts", "Grid toggle"],
    examples: ["Linear", "Quadratic", "Cubic", "Exponential"],
  },
  {
    id: "coordinate-challenge",
    href: "/practice/coordinate-challenge",
    title: "Coordinate Challenge",
    description: "Master coordinate geometry through drag, drop, distance, midpoint, and quadrant tasks.",
    difficulty: "Foundational",
    time: "10 min",
    tag: "Geometry Lab",
    accent: "from-cyan-600 via-sky-500 to-blue-400",
    icon: CircleDashed,
    symbol: "⊙",
    features: ["Plot points", "Drag points", "Midpoint", "Quadrant challenges"],
    examples: ["Measure distance", "Build polygons", "Coordinate games", "Midpoint explorer"],
  },
  {
    id: "geometry-builder",
    href: "/practice/geometry-builder",
    title: "Geometry Builder",
    description: "Construct lines, circles, triangles, and transformations with precision tools.",
    difficulty: "Intermediate",
    time: "14 min",
    tag: "Construction Lab",
    accent: "from-emerald-600 via-cyan-500 to-blue-400",
    icon: Hexagon,
    symbol: "△",
    features: ["Draw points", "Construct circles", "Measure angles", "Transform shapes"],
    examples: ["Parallel lines", "Perpendicular lines", "Triangle builds", "Shape transformations"],
  },
  {
    id: "parameter-visualizer",
    href: "/practice/parameter-visualizer",
    title: "Parameter Visualizer",
    description: "Move sliders and watch equations transform in real time across multiple families.",
    difficulty: "Intermediate",
    time: "11 min",
    tag: "Control Lab",
    accent: "from-violet-600 via-indigo-500 to-blue-400",
    icon: SlidersHorizontal,
    symbol: "m",
    features: ["Interactive sliders", "Animation playback", "Multiple variables", "Live graph updates"],
    examples: ["y = mx + c", "Quadratics", "Circle radius", "Trig functions"],
  },
  {
    id: "number-line-explorer",
    href: "/practice/number-line-explorer",
    title: "Number Line Explorer",
    description: "Move along a dynamic number line and explore integers, fractions, and inequalities.",
    difficulty: "Foundational",
    time: "9 min",
    tag: "Number Lab",
    accent: "from-sky-600 via-blue-500 to-indigo-400",
    icon: Ruler,
    symbol: "ℤ",
    features: ["Drag numbers", "Absolute value", "Interval notation", "Inequalities"],
    examples: ["Integers", "Fractions", "Decimals", "Absolute value"],
  },
  {
    id: "step-by-step-solver",
    href: "/practice/step-by-step-solver",
    title: "Step-by-Step Solver",
    description: "Solve problems one move at a time with validation, hints, and rich solution paths.",
    difficulty: "Intermediate",
    time: "13 min",
    tag: "Solver Lab",
    accent: "from-blue-700 via-indigo-600 to-violet-500",
    icon: Calculator,
    symbol: "∴",
    features: ["Validate each step", "Detect mistakes", "Hints", "Undo / Redo"],
    examples: ["Solution history", "Multiple paths", "Step feedback", "Error spotting"],
  },
  {
    id: "data-statistics-lab",
    href: "/practice/data-statistics-lab",
    title: "Data & Statistics Lab",
    description: "Enter datasets and explore statistical summaries and visualizations interactively.",
    difficulty: "Intermediate",
    time: "16 min",
    tag: "Data Lab",
    accent: "from-cyan-700 via-sky-600 to-blue-500",
    icon: LineChart,
    symbol: "∑",
    features: ["Datasets", "Histograms", "Scatter plots", "Regression"],
    examples: ["Mean", "Median", "Mode", "Line graphs"],
  },
  {
    id: "probability-simulator",
    href: "/practice/probability-simulator",
    title: "Probability Simulator",
    description: "Experiment with randomness through coins, dice, cards, spins, and random walks.",
    difficulty: "Advanced",
    time: "18 min",
    tag: "Chance Lab",
    accent: "from-fuchsia-600 via-violet-500 to-indigo-400",
    icon: Dice5,
    symbol: "🎲",
    features: ["Coin toss", "Dice simulator", "Live stats", "Theoretical vs experimental"],
    examples: ["Card deck", "Spinner", "Random walk", "Probability experiments"],
  },
];

function ModuleCard({
  module,
  selected,
  onSelect,
}: {
  module: PracticeModule;
  selected: boolean;
  onSelect: () => void;
}) {
  const Icon = module.icon;
  return (
    <motion.div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      whileHover={{ y: -6, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.35 }}
      className={cn(
        "group relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-[18px] border bg-white p-5 text-left shadow-[0_8px_24px_rgba(15,23,42,0.05)] transition",
        selected
          ? "border-blue-300 ring-1 ring-blue-200"
          : "border-blue-100 hover:border-blue-200"
      )}
    >
      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-brand-600">
            <Icon className="h-6 w-6" />
          </div>
          <Badge
            variant="outline"
            className={cn(
              "rounded-full border-blue-100 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em]",
              selected ? "text-brand-700" : "text-slate-500"
            )}
          >
            {module.difficulty}
          </Badge>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="rounded-full border-blue-100 bg-blue-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-700">
              {module.tag}
            </Badge>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{module.time}</span>
          </div>

          <h3 className="text-lg font-bold tracking-[-0.03em] text-slate-900">{module.title}</h3>
          <p className="max-w-md text-sm leading-6 text-slate-600">{module.description}</p>
        </div>

        <div className="mt-auto pt-5">
          {module.href ? (
            <Link
              href={module.href}
              className={cn(
                "mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-all duration-300",
                selected
                  ? "border-blue-500 bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                  : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50 hover:text-brand-700"
              )}
            >
              Open Lab
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <button
              type="button"
              className={cn(
                "mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-all duration-300",
                selected
                  ? "border-blue-500 bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                  : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50 hover:text-brand-700"
              )}
              onClick={onSelect}
            >
              Open Lab
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function PracticeLabPage() {
  const [selectedModuleId, setSelectedModuleId] = useState(practiceModules[0].id);
  const handleSelect = (moduleId: string) => {
    setSelectedModuleId(moduleId);
  };

  return (
    <AppFrame>
      <div className="space-y-7 pb-12">
        <section className="rounded-[18px] border border-blue-100 bg-white p-6 shadow-sm sm:p-7">
          <div className="space-y-3">
            <Badge variant="outline" className="rounded-full border-blue-100 bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-700">
              Practice Lab
            </Badge>
            <Heading level={1} className="text-3xl font-black tracking-[-0.04em] text-slate-900 sm:text-4xl">
              Practice Lab
            </Heading>
            <Text variant="body" className="max-w-2xl text-[16px] leading-7 text-slate-600">
              Learn by experimenting, visualizing, constructing, and solving interactive challenges.
            </Text>
          </div>
        </section>

        <section className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <Heading level={2} className="text-slate-900">Interactive Modules</Heading>
              <Text variant="body">Pick a lab to preview the experience and launch the interactive flow.</Text>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {practiceModules.map((module) => (
              <ModuleCard
                key={module.id}
                module={module}
                selected={module.id === selectedModuleId}
                onSelect={() => handleSelect(module.id)}
              />
            ))}
          </div>
        </section>

      </div>
    </AppFrame>
  );
}

export default PracticeLabPage;


