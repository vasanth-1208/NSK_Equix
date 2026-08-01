"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Copy, FileDown, Redo2, RotateCcw, Sigma, Undo2 } from "lucide-react";
import MathRenderer from "../../course-learning-original/components/common/MathRenderer";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { Glass } from "../../../components/ui/Glass";
import { PracticeWorkspaceShell } from "./PracticeWorkspaceShell";
import { cn } from "../../../lib/utils";

type ValidationState = {
  kind: "success" | "warning" | "error";
  message: string;
};

type SolutionStep = {
  title: string;
  equation: string;
  note: string;
};

type PowerEquation = {
  coefficient: number;
  exponent: number;
  constant: number;
  value: number;
};

const DEFAULT_EQUATION = "2x + 5 = 13";
const CHALLENGE_EQUATION = "3x + 9 = 24";

function balancedBrackets(value: string) {
  let depth = 0;
  for (const character of value) {
    if (character === "(") depth += 1;
    if (character === ")") depth -= 1;
    if (depth < 0) return false;
  }
  return depth === 0;
}

function normalizeEquation(value: string) {
  return value
    .replace(/\s+/g, " ")
    .replace(/\s*=\s*/g, " = ")
    .replace(/\s*\+\s*/g, " + ")
    .replace(/\s*-\s*/g, " - ")
    .replace(/\s*\*\s*/g, " × ")
    .replace(/\s+/g, " ")
    .trim();
}

function toLatex(value: string) {
  return value
    .replace(/²/g, "^{2}")
    .replace(/³/g, "^{3}")
    .replace(/([a-zA-Z0-9])\^(\d+)/g, "$1^{$2}")
    .replace(/π/gi, "\\pi")
    .replace(/sqrt/gi, "\\sqrt")
    .replace(/\*/g, "\\cdot ")
    .replace(/\s+/g, " ");
}

function parseLinearSide(side: string) {
  const cleaned = side.replace(/\s+/g, "").replace(/−/g, "-").replace(/×/g, "");
  if (!cleaned) return null;

  const tokens = cleaned.replace(/-/g, "+-").split("+").filter(Boolean);
  let coefficient = 0;
  let constant = 0;

  for (const token of tokens) {
    if (token.includes("x")) {
      const raw = token.replace("x", "");
      let value = 1;
      if (raw === "" || raw === "+") value = 1;
      else if (raw === "-") value = -1;
      else if (/^[+-]?\d+(\.\d+)?$/.test(raw)) value = Number(raw);
      else return null;
      coefficient += value;
      continue;
    }

    if (/^[+-]?\d+(\.\d+)?$/.test(token)) {
      constant += Number(token);
      continue;
    }

    return null;
  }

  return { coefficient, constant };
}

function parseEquation(value: string) {
  const normalized = value.replace(/\s+/g, "");
  const parts = normalized.split("=");
  if (parts.length !== 2) return null;

  const left = parseLinearSide(parts[0]);
  const right = parseLinearSide(parts[1]);
  if (!left || !right) return null;

  const coefficient = left.coefficient - right.coefficient;
  const constant = right.constant - left.constant;

  if (!Number.isFinite(coefficient) || !Number.isFinite(constant) || coefficient === 0) {
    return null;
  }

  return {
    coefficient,
    constant,
    solution: constant / coefficient,
    left,
    right,
  };
}

function parsePowerSide(side: string) {
  const cleaned = side.replace(/\s+/g, "").replace(/−/g, "-").replace(/×/g, "");
  if (!cleaned) return null;

  const match = cleaned.match(/^([+-]?\d*\.?\d*)?x\^([+-]?\d+)([+-]\d+(\.\d+)?)?$/i);
  if (!match) return null;

  const coefficientToken = match[1];
  const exponent = Number(match[2]);
  const constant = match[3] ? Number(match[3]) : 0;
  const coefficient =
    coefficientToken === "" || coefficientToken === "+" || coefficientToken === undefined
      ? 1
      : coefficientToken === "-"
        ? -1
        : Number(coefficientToken);

  if (!Number.isFinite(coefficient) || !Number.isFinite(exponent) || exponent <= 0) return null;
  if (match[4] && !Number.isFinite(constant)) return null;

  return { coefficient, exponent, constant };
}

function parseNumericSide(side: string) {
  const parsed = parseLinearSide(side);
  if (!parsed) return null;
  if (parsed.coefficient !== 0) return null;
  return parsed.constant;
}

function parsePowerEquation(value: string): PowerEquation | null {
  const normalized = value.replace(/\s+/g, "");
  const parts = normalized.split("=");
  if (parts.length !== 2) return null;

  const left = parsePowerSide(parts[0]);
  const right = parsePowerSide(parts[1]);
  if (left && right) return null;

  const powerSide = left ?? right;
  if (!powerSide) return null;

  const otherValue = left ? parseNumericSide(parts[1]) : parseNumericSide(parts[0]);
  if (otherValue === null) return null;

  const coefficient = powerSide.coefficient;
  const exponent = powerSide.exponent;
  const constant = powerSide.constant;
  const solvedValue = left ? (otherValue - constant) / coefficient : (constant - otherValue) / coefficient;

  if (!Number.isFinite(solvedValue)) return null;

  return { coefficient, exponent, constant, value: solvedValue };
}

function expandEquation(value: string) {
  const match = value.replace(/\s+/g, "").match(/^([+-]?\d+)\(x([+-]\d+)\)=([+-]?\d+(\.\d+)?)$/i);
  if (!match) return null;

  const multiplier = Number(match[1]);
  const offset = Number(match[2]);
  const rightSide = match[3];
  const expanded = `${multiplier}x ${offset >= 0 ? "+" : "-"} ${Math.abs(multiplier * offset)} = ${rightSide}`;
  return normalizeEquation(expanded);
}

function factorEquation(value: string) {
  const normalized = value.replace(/\s+/g, "");
  const match = normalized.match(/^([+-]?\d+)x([+-]\d+)=([+-]?\d+(\.\d+)?)$/i);
  if (!match) return null;

  const coefficient = Number(match[1]);
  const constant = Number(match[2]);
  const right = Number(match[3]);

  const absCoefficient = Math.abs(coefficient);
  const absConstant = Math.abs(constant);
  const gcd = (a: number, b: number) => {
    let x = a;
    let y = b;
    while (y !== 0) {
      const temp = y;
      y = x % y;
      x = temp;
    }
    return x;
  };

  const factor = gcd(absCoefficient, absConstant);
  if (factor <= 1) return null;

  const insideCoefficient = coefficient / factor;
  const insideConstant = constant / factor;
  const sign = insideConstant >= 0 ? "+" : "-";
  return normalizeEquation(`${factor}(${insideCoefficient === 1 ? "x" : `${insideCoefficient}x`} ${sign} ${Math.abs(insideConstant)}) = ${right}`);
}

function buildSolutionSteps(equation: string): SolutionStep[] {
  const parsed = parseEquation(equation);
  if (parsed) {
    const original = normalizeEquation(equation);
    const left = parsed.left;
    const right = parsed.right;
    const coefficient = left.coefficient - right.coefficient;
    const constant = right.constant - left.constant;

    const steps: SolutionStep[] = [
      {
        title: "Start",
        equation: original,
        note: "Read the equation and identify the x-term and constants.",
      },
    ];

    if (left.constant !== 0 || right.constant !== 0) {
      steps.push({
        title: "Move constants",
        equation: `${coefficient === 1 ? "x" : `${coefficient}x`} = ${constant}`,
        note: `Subtract ${left.constant !== 0 ? Math.abs(left.constant) : Math.abs(right.constant)} from both sides.`,
      });
    }

    steps.push({
      title: "Solve for x",
      equation: `x = ${parsed.solution}`,
      note: `Divide both sides by ${coefficient}.`,
    });

    return steps;
  }

  const powerParsed = parsePowerEquation(equation);
  if (!powerParsed) return [];

  const original = normalizeEquation(equation);
  const shiftedValue = powerParsed.value;
  const exponent = powerParsed.exponent;
  const exponentRoot = Math.pow(Math.abs(shiftedValue), 1 / exponent);
  const isExact = Math.abs(Math.pow(exponentRoot, exponent) - Math.abs(shiftedValue)) < 0.0001;
  const signPrefix = shiftedValue < 0 && exponent % 2 === 1 ? "-" : "";

  const steps: SolutionStep[] = [
    {
      title: "Start",
      equation: original,
      note: "Read the equation and identify the power term and constants.",
    },
  ];

  if (powerParsed.constant !== 0) {
    steps.push({
      title: "Move constants",
      equation: `${powerParsed.coefficient}x^{${exponent}} = ${powerParsed.coefficient * shiftedValue}`,
      note: `Move the constant term to the other side.`,
    });
  }

  if (Math.abs(powerParsed.coefficient) !== 1) {
    steps.push({
      title: "Divide coefficient",
      equation: `x^{${exponent}} = ${shiftedValue}`,
      note: `Divide both sides by ${powerParsed.coefficient}.`,
    });
  }

  steps.push({
    title: "Take the root",
    equation: exponent % 2 === 0
      ? isExact
        ? `x = ±${exponentRoot}`
        : `x = ±${exponentRoot.toFixed(3)}`
      : isExact
        ? `x = ${signPrefix}${exponentRoot}`
        : `x = ${signPrefix}${exponentRoot.toFixed(3)}`,
    note: exponent % 2 === 0
      ? `Take the ${exponent}th root of both sides.`
      : `Take the ${exponent}th root of both sides.`,
  });

  return steps;
}

function getValidation(value: string): ValidationState {
  if (!value.includes("=")) {
    return { kind: "error", message: "Missing equal sign." };
  }

  if (!balancedBrackets(value)) {
    return { kind: "error", message: "Missing bracket." };
  }

  if (!/[a-z]/i.test(value)) {
    return { kind: "warning", message: "Add a variable to make it solvable." };
  }

  return { kind: "success", message: "Valid equation." };
}

function EquationCanvas({ equation, steps }: { equation: string; steps: SolutionStep[] }) {
  return (
    <Glass intensity="light" borderIntensity="low" className="p-4 sm:p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-700">Live solution</p>
          <p className="mt-1 text-sm text-slate-500">See each transformation appear as you work.</p>
        </div>
        <Badge variant="outline" className="rounded-full border-blue-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
          Step mode
        </Badge>
      </div>

      <div className="mt-4 rounded-2xl border border-blue-100 bg-white/90 p-4">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span className="font-semibold text-slate-700">Rendered:</span>
          <MathRenderer math={toLatex(equation)} inline={false} className="text-[20px]" />
        </div>
      </div>

      <div className="mt-4 space-y-3">
        <AnimatePresence initial={false}>
          {steps.length > 0 ? (
            steps.map((step, index) => (
              <motion.div
                key={`${step.title}-${index}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm"
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{step.title}</p>
                <div className="mt-2 text-lg font-semibold text-slate-900">
                  <MathRenderer math={toLatex(step.equation)} inline={false} />
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.note}</p>
              </motion.div>
            ))
          ) : (
            <div className="rounded-2xl border border-blue-100 bg-white p-4 text-sm text-slate-500">
              Press <span className="font-semibold text-slate-700">Solve</span> to see the step-by-step solution.
            </div>
          )}
        </AnimatePresence>
      </div>
    </Glass>
  );
}

export function EquationPlaygroundLabPage() {
  const [equation, setEquation] = useState(DEFAULT_EQUATION);
  const [history, setHistory] = useState<string[]>([DEFAULT_EQUATION]);
  const [future, setFuture] = useState<string[]>([]);
  const [steps, setSteps] = useState<SolutionStep[]>([]);
  const [statusMessage, setStatusMessage] = useState("Ready");
  const [challengeGuess, setChallengeGuess] = useState("");
  const [challengeResult, setChallengeResult] = useState<string>("Solve the challenge on the right.");
  const [exportFeedback, setExportFeedback] = useState("Copy or export your work.");

  const validation = useMemo(() => getValidation(equation), [equation]);

  const pushEquation = (next: string) => {
    setHistory((current) => [...current, next]);
    setFuture([]);
    setEquation(next);
    setSteps([]);
  };

  const setEquationWithHistory = (next: string) => {
    if (next === equation) return;
    pushEquation(next);
    setStatusMessage("Equation updated");
  };

  const handleSimplify = () => {
    setEquationWithHistory(normalizeEquation(equation));
    setStatusMessage("Simplified");
  };

  const handleExpand = () => {
    const expanded = expandEquation(equation);
    if (!expanded) {
      setStatusMessage("Nothing to expand");
      return;
    }
    setEquationWithHistory(expanded);
    setStatusMessage("Expanded");
  };

  const handleFactor = () => {
    const factored = factorEquation(equation);
    if (!factored) {
      setStatusMessage("Nothing to factor");
      return;
    }
    setEquationWithHistory(factored);
    setStatusMessage("Factored");
  };

  const handleSolve = () => {
    const solved = buildSolutionSteps(equation);
    if (!solved.length) {
      setStatusMessage("Could not solve this equation yet");
      setSteps([]);
      return;
    }
    setSteps(solved);
    setStatusMessage("Solved");
  };

  const handleClear = () => {
    setEquationWithHistory(DEFAULT_EQUATION);
    setSteps([]);
    setChallengeGuess("");
    setChallengeResult("Solve the challenge on the right.");
    setStatusMessage("Cleared");
  };

  const handleUndo = () => {
    setHistory((current) => {
      if (current.length <= 1) return current;
      const nextHistory = [...current];
      const last = nextHistory.pop();
      if (last) {
        setFuture((currentFuture) => [last, ...currentFuture]);
        setEquation(nextHistory[nextHistory.length - 1] ?? DEFAULT_EQUATION);
        setSteps([]);
        setStatusMessage("Undone");
      }
      return nextHistory;
    });
  };

  const handleRedo = () => {
    setFuture((currentFuture) => {
      if (currentFuture.length === 0) return currentFuture;
      const [nextEquation, ...rest] = currentFuture;
      setHistory((current) => [...current, nextEquation]);
      setEquation(nextEquation);
      setSteps([]);
      setStatusMessage("Redone");
      return rest;
    });
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(equation);
    setExportFeedback("Equation copied to clipboard.");
  };

  const handleChallengeCheck = () => {
    const parsed = parseEquation(CHALLENGE_EQUATION);
    if (!parsed) {
      setChallengeResult("Try again.");
      return;
    }
    const answer = Number(challengeGuess);
    if (Number.isFinite(answer) && Math.abs(answer - parsed.solution) < 0.0001) {
      setChallengeResult("Correct — x = 5.");
      setStatusMessage("Challenge completed");
      return;
    }
    setChallengeResult("Not quite. Try the step-by-step route.");
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const meta = event.metaKey || event.ctrlKey;
      if (!meta) return;

      if (event.key.toLowerCase() === "z" && !event.shiftKey) {
        event.preventDefault();
        handleUndo();
      }

      if (event.key.toLowerCase() === "y" || (event.shiftKey && event.key.toLowerCase() === "z")) {
        event.preventDefault();
        handleRedo();
      }

      if (event.key === "Enter") {
        event.preventDefault();
        handleSolve();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <PracticeWorkspaceShell
      title="Equation Playground"
      subtitle="Build equations, transform them step by step, and solve with live feedback."
      category="Algebra Lab"
      difficulty="Foundational"
      time="12 min"
      leftTitle="Tools"
      rightTitle="Hints"
      statusItems={[
        { label: "Validation", value: validation.message },
        { label: "Equation", value: equation },
        { label: "Steps", value: steps.length ? `${steps.length} shown` : "Ready" },
        { label: "Status", value: statusMessage },
      ]}
      leftContent={
        <div className="space-y-4">
          <div className="rounded-2xl border border-blue-100 bg-white p-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Quick actions</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Simplify", "Expand", "Factor", "Solve"].map((tool) => (
                <button
                  key={tool}
                  type="button"
                  onClick={() => {
                    if (tool === "Simplify") handleSimplify();
                    if (tool === "Expand") handleExpand();
                    if (tool === "Factor") handleFactor();
                    if (tool === "Solve") handleSolve();
                  }}
                  className="rounded-full border border-blue-100 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-brand-700"
                >
                  {tool}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">History</p>
            <div className="mt-3 space-y-2">
              {history.slice().reverse().map((item) => (
                <div key={item} className="rounded-xl border border-blue-100 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Button variant="outline" className="justify-center rounded-full" onClick={handleUndo}>
              <Undo2 className="h-4 w-4" />
              Undo
            </Button>
            <Button variant="outline" className="justify-center rounded-full" onClick={handleRedo}>
              <Redo2 className="h-4 w-4" />
              Redo
            </Button>
            <Button variant="outline" className="justify-center rounded-full" onClick={handleClear}>
              <RotateCcw className="h-4 w-4" />
              Clear
            </Button>
          </div>
        </div>
      }
      mainContent={
        <div className="space-y-4">
          <section className="rounded-2xl border border-blue-100 bg-white/80 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-700">Equation editor</p>
                <p className="mt-1 text-sm text-slate-500">Use `^` for powers, for example `x^2`, and render them cleanly with LaTeX-style output.</p>
              </div>
              <Badge
                variant="outline"
                className={cn(
                  "rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em]",
                  validation.kind === "success"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : validation.kind === "warning"
                      ? "border-amber-200 bg-amber-50 text-amber-700"
                      : "border-rose-200 bg-rose-50 text-rose-700"
                )}
              >
                {validation.message}
              </Badge>
            </div>

            <textarea
              value={equation}
              onChange={(event) => {
                setEquation(event.target.value);
                setStatusMessage("Editing");
                setSteps([]);
              }}
              className="mt-4 min-h-[84px] w-full resize-none border-0 border-b border-dashed border-blue-100 bg-transparent px-0 py-3 text-2xl font-semibold tracking-[-0.03em] text-slate-900 outline-none sm:text-3xl"
              aria-label="Equation input"
            />

            <div className="mt-3 flex flex-wrap gap-2">
              <Button variant="primary" className="rounded-full px-5" onClick={handleSolve}>
                Solve
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="rounded-full px-5" onClick={handleCopy}>
                <Copy className="h-4 w-4" />
                Copy equation
              </Button>
              <Button variant="outline" className="rounded-full px-5" onClick={handleExpand}>
                <Sigma className="h-4 w-4" />
                Expand
              </Button>
            </div>
          </section>

          <EquationCanvas equation={equation} steps={steps} />

          <Glass intensity="light" borderIntensity="low" className="p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-700">Interactive challenge</p>
                <p className="mt-1 text-sm text-slate-500">Solve <MathRenderer math={toLatex(CHALLENGE_EQUATION)} inline /> step by step.</p>
              </div>
              <Badge variant="outline" className="rounded-full border-blue-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
                Check your answer
              </Badge>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="rounded-[18px] border border-blue-100 bg-white p-4">
                <p className="text-sm font-semibold text-slate-600">Solve for x</p>
                <div className="mt-2 text-2xl font-bold text-slate-900">
                  <MathRenderer math={toLatex(CHALLENGE_EQUATION)} inline={false} />
                </div>
              </div>

              <div className="flex gap-2">
                <input
                  value={challengeGuess}
                  onChange={(event) => setChallengeGuess(event.target.value)}
                  className="h-12 w-28 rounded-full border border-blue-100 bg-white px-4 text-center text-sm font-semibold text-slate-900 outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
                  placeholder="x ="
                />
                <Button variant="primary" className="rounded-full px-5" onClick={handleChallengeCheck}>
                  Verify
                </Button>
              </div>
            </div>

            <p className="mt-3 text-sm text-slate-600">{challengeResult}</p>
          </Glass>
        </div>
      }
      rightContent={
        <div className="space-y-4">
          <div className="rounded-2xl border border-blue-100 bg-white p-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Validation</p>
            <div className="mt-2 rounded-xl bg-slate-50 px-3 py-3 text-sm font-semibold text-slate-700">
              {validation.message}
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Shortcuts</p>
            <div className="mt-3 space-y-2 text-sm text-slate-600">
              <p><span className="font-semibold text-slate-800">Ctrl/Cmd + Enter</span> Solve</p>
              <p><span className="font-semibold text-slate-800">Ctrl/Cmd + Z</span> Undo</p>
              <p><span className="font-semibold text-slate-800">Ctrl/Cmd + Y</span> Redo</p>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Export</p>
            <div className="mt-3 space-y-2">
              <Button variant="outline" className="w-full justify-center rounded-full" onClick={handleCopy}>
                <Copy className="h-4 w-4" />
                Copy LaTeX
              </Button>
              <Button variant="outline" className="w-full justify-center rounded-full" onClick={() => setExportFeedback("PNG export is coming next.") }>
                <FileDown className="h-4 w-4" />
                Export PNG
              </Button>
              <Button variant="outline" className="w-full justify-center rounded-full" onClick={() => setExportFeedback("PDF export is coming next.") }>
                <FileDown className="h-4 w-4" />
                Export PDF
              </Button>
            </div>
            <p className="mt-3 text-sm text-slate-600">{exportFeedback}</p>
          </div>
        </div>
      }
    />
  );
}

export default EquationPlaygroundLabPage;
