"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Grid2x2,
  Minus,
  Plus,
  RefreshCcw,
  Check,
  X,
} from "lucide-react";
import MathRenderer from "../../course-learning-original/components/common/MathRenderer";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { Glass } from "../../../components/ui/Glass";
import { PracticeWorkspaceShell } from "./PracticeWorkspaceShell";

type ShapeType =
  | "parabola"
  | "line"
  | "circle"
  | "ellipse"
  | "hyperbola"
  | "sin"
  | "cos"
  | "tan"
  | "cot"
  | "sec"
  | "csc";

type ShapeMeta = {
  id: ShapeType;
  label: string;
  category: "Conics" | "Polynomials" | "Trigonometric";
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
};

const SHAPE_CATALOG: ShapeMeta[] = [
  { id: "parabola", label: "Parabola", category: "Polynomials", color: "#2563eb", bgColor: "#dbeafe", borderColor: "#93c5fd", textColor: "#1e40af" },
  { id: "line", label: "Line", category: "Polynomials", color: "#0f172a", bgColor: "#f1f5f9", borderColor: "#cbd5e1", textColor: "#334155" },
  { id: "circle", label: "Circle", category: "Conics", color: "#e11d48", bgColor: "#ffe4e6", borderColor: "#fca5a5", textColor: "#9f1239" },
  { id: "ellipse", label: "Ellipse", category: "Conics", color: "#059669", bgColor: "#d1fae5", borderColor: "#6ee7b7", textColor: "#065f46" },
  { id: "hyperbola", label: "Hyperbola", category: "Conics", color: "#d97706", bgColor: "#fef3c7", borderColor: "#fcd34d", textColor: "#92400e" },
  { id: "sin", label: "Sin (sin x)", category: "Trigonometric", color: "#7c3aed", bgColor: "#ede9fe", borderColor: "#c4b5fd", textColor: "#5b21b6" },
  { id: "cos", label: "Cos (cos x)", category: "Trigonometric", color: "#0d9488", bgColor: "#ccfbf1", borderColor: "#5eead4", textColor: "#115e59" },
  { id: "tan", label: "Tan (tan x)", category: "Trigonometric", color: "#ea580c", bgColor: "#ffedd5", borderColor: "#fdba74", textColor: "#9a3412" },
  { id: "cot", label: "Cot (cot x)", category: "Trigonometric", color: "#db2777", bgColor: "#fce7f3", borderColor: "#fbcfe8", textColor: "#9d174d" },
  { id: "sec", label: "Sec (sec x)", category: "Trigonometric", color: "#4f46e5", bgColor: "#e0e7ff", borderColor: "#a5b4fc", textColor: "#3730a3" },
  { id: "csc", label: "Csc (csc x)", category: "Trigonometric", color: "#0891b2", bgColor: "#cffafe", borderColor: "#67e8f9", textColor: "#155e75" },
];

type ParabolaParams = { a: number; b: number; c: number };
type LineParams = { m: number; c: number };
type CircleParams = { h: number; k: number; r: number };
type EllipseParams = { h: number; k: number; a: number; b: number };
type HyperbolaParams = { h: number; k: number; a: number; b: number };
type TrigParams = { a: number; b: number; c: number };

type PointBadge = {
  id: string;
  x: number;
  y: number;
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function formatNumber(value: number) {
  if (!Number.isFinite(value)) return "—";
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? `${rounded}` : `${rounded}`;
}

// String Formatters
function formatCircleString(circle: CircleParams): string {
  const hToken = circle.h === 0 ? "x" : circle.h > 0 ? `(x - ${circle.h})` : `(x + ${Math.abs(circle.h)})`;
  const kToken = circle.k === 0 ? "y" : circle.k > 0 ? `(y - ${circle.k})` : `(y + ${Math.abs(circle.k)})`;
  return `${hToken}² + ${kToken}² = ${circle.r}²`;
}

function formatEllipseString(ellipse: EllipseParams): string {
  const hToken = ellipse.h === 0 ? "x" : ellipse.h > 0 ? `(x - ${ellipse.h})` : `(x + ${Math.abs(ellipse.h)})`;
  const kToken = ellipse.k === 0 ? "y" : ellipse.k > 0 ? `(y - ${ellipse.k})` : `(y + ${Math.abs(ellipse.k)})`;
  return `${hToken}²/${ellipse.a}² + ${kToken}²/${ellipse.b}² = 1`;
}

function formatHyperbolaString(hyp: HyperbolaParams): string {
  const hToken = hyp.h === 0 ? "x" : hyp.h > 0 ? `(x - ${hyp.h})` : `(x + ${Math.abs(hyp.h)})`;
  const kToken = hyp.k === 0 ? "y" : hyp.k > 0 ? `(y - ${hyp.k})` : `(y + ${Math.abs(hyp.k)})`;
  return `${hToken}²/${hyp.a}² - ${kToken}²/${hyp.b}² = 1`;
}

function formatParabolaString(p: ParabolaParams): string {
  const parts: string[] = [];
  if (p.a !== 0) {
    if (p.a === 1) parts.push("x²");
    else if (p.a === -1) parts.push("-x²");
    else parts.push(`${p.a}x²`);
  }
  if (p.b !== 0) {
    if (p.b === 1) parts.push(parts.length > 0 ? "+ x" : "x");
    else if (p.b === -1) parts.push("- x");
    else if (p.b > 0) parts.push(parts.length > 0 ? `+ ${p.b}x` : `${p.b}x`);
    else parts.push(`- ${Math.abs(p.b)}x`);
  }
  if (p.c !== 0 || parts.length === 0) {
    if (p.c > 0) parts.push(parts.length > 0 ? `+ ${p.c}` : `${p.c}`);
    else if (p.c < 0) parts.push(`- ${Math.abs(p.c)}`);
    else if (parts.length === 0) parts.push("0");
  }
  return `y = ${parts.join(" ")}`;
}

function formatLineString(l: LineParams): string {
  const parts: string[] = [];
  if (l.m !== 0) {
    if (l.m === 1) parts.push("x");
    else if (l.m === -1) parts.push("-x");
    else parts.push(`${l.m}x`);
  }
  if (l.c !== 0 || parts.length === 0) {
    if (l.c > 0) parts.push(parts.length > 0 ? `+ ${l.c}` : `${l.c}`);
    else if (l.c < 0) parts.push(`- ${Math.abs(l.c)}`);
    else if (parts.length === 0) parts.push("0");
  }
  return `y = ${parts.join(" ")}`;
}

function formatTrigString(name: string, t: TrigParams): string {
  const bToken = t.b === 1 ? "x" : `${t.b}x`;
  return `y = ${t.a} ${name}(${bToken})`;
}

// LaTeX Formatters
function getCircleLatex(h: number, k: number, r: number): string {
  const hPart = h === 0 ? "x^{2}" : h > 0 ? `(x - ${h})^{2}` : `(x + ${Math.abs(h)})^{2}`;
  const kPart = k === 0 ? "y^{2}" : k > 0 ? `(y - ${k})^{2}` : `(y + ${Math.abs(k)})^{2}`;
  return `\\displaystyle ${hPart} + ${kPart} = ${r}^{2}`;
}

function getEllipseLatex(h: number, k: number, a: number, b: number): string {
  const hPart = h === 0 ? "x^{2}" : h > 0 ? `(x - ${h})^{2}` : `(x + ${Math.abs(h)})^{2}`;
  const kPart = k === 0 ? "y^{2}" : k > 0 ? `(y - ${k})^{2}` : `(y + ${Math.abs(k)})^{2}`;
  return `\\displaystyle \\frac{${hPart}}{${a}^{2}} + \\frac{${kPart}}{${b}^{2}} = 1`;
}

function getHyperbolaLatex(h: number, k: number, a: number, b: number): string {
  const hPart = h === 0 ? "x^{2}" : h > 0 ? `(x - ${h})^{2}` : `(x + ${Math.abs(h)})^{2}`;
  const kPart = k === 0 ? "y^{2}" : k > 0 ? `(y - ${k})^{2}` : `(y + ${Math.abs(k)})^{2}`;
  return `\\displaystyle \\frac{${hPart}}{${a}^{2}} - \\frac{${kPart}}{${b}^{2}} = 1`;
}

function getParabolaLatex(a: number, b: number, c: number): string {
  const parts: string[] = [];
  if (a !== 0) {
    if (a === 1) parts.push("x^{2}");
    else if (a === -1) parts.push("-x^{2}");
    else parts.push(`${a}x^{2}`);
  }
  if (b !== 0) {
    if (b === 1) parts.push(parts.length > 0 ? "+ x" : "x");
    else if (b === -1) parts.push("- x");
    else if (b > 0) parts.push(parts.length > 0 ? `+ ${b}x` : `${b}x`);
    else parts.push(`- ${Math.abs(b)}x`);
  }
  if (c !== 0 || parts.length === 0) {
    if (c > 0) parts.push(parts.length > 0 ? `+ ${c}` : `${c}`);
    else if (c < 0) parts.push(`- ${Math.abs(c)}`);
    else if (parts.length === 0) parts.push("0");
  }
  return `\\displaystyle y = ${parts.join(" ")}`;
}

function getLineLatex(m: number, c: number): string {
  const parts: string[] = [];
  if (m !== 0) {
    if (m === 1) parts.push("x");
    else if (m === -1) parts.push("-x");
    else parts.push(`${m}x`);
  }
  if (c !== 0 || parts.length === 0) {
    if (c > 0) parts.push(parts.length > 0 ? `+ ${c}` : `${c}`);
    else if (c < 0) parts.push(`- ${Math.abs(c)}`);
    else if (parts.length === 0) parts.push("0");
  }
  return `\\displaystyle y = ${parts.join(" ")}`;
}

function getTrigLatex(name: string, a: number, b: number): string {
  const aPart = a === 1 ? "" : a === -1 ? "-" : `${a}`;
  const bPart = b === 1 ? "x" : `${b}x`;
  return `\\displaystyle y = ${aPart} \\${name}(${bPart})`;
}

// Parsers
function parseCircleInput(input: string): CircleParams {
  if (!input || !input.trim()) return { h: 0, k: 0, r: 4 };
  const str = input.replace(/\s+/g, "").replace(/²/g, "^2");

  let h = 0;
  let k = 0;
  let r = 4;

  const hMatch = str.match(/\(x([+-]\d+(?:\.\d+)?)\)\^2/i);
  if (hMatch) {
    const val = parseFloat(hMatch[1]);
    if (Number.isFinite(val)) h = -val;
  }

  const kMatch = str.match(/\(y([+-]\d+(?:\.\d+)?)\)\^2/i);
  if (kMatch) {
    const val = parseFloat(kMatch[1]);
    if (Number.isFinite(val)) k = -val;
  }

  const rhsMatch = str.match(/=([+-]?\d+(?:\.\d+)?)(?:\^2)?$/i);
  if (rhsMatch) {
    const rhsVal = parseFloat(rhsMatch[1]);
    if (Number.isFinite(rhsVal) && rhsVal > 0) {
      if (str.includes("^2")) {
        r = Math.abs(rhsVal);
      } else {
        r = Math.round(Math.sqrt(rhsVal) * 100) / 100;
      }
    }
  }

  return { h, k, r };
}

function parseEllipseInput(input: string): EllipseParams {
  if (!input || !input.trim()) return { h: 0, k: 0, a: 5, b: 3 };
  const str = input.replace(/\s+/g, "").replace(/²/g, "^2");

  let h = 0;
  let k = 0;
  let a = 5;
  let b = 3;

  const hMatch = str.match(/\(x([+-]\d+(?:\.\d+)?)\)\^2/i);
  if (hMatch) {
    const val = parseFloat(hMatch[1]);
    if (Number.isFinite(val)) h = -val;
  }

  const kMatch = str.match(/\(y([+-]\d+(?:\.\d+)?)\)\^2/i);
  if (kMatch) {
    const val = parseFloat(kMatch[1]);
    if (Number.isFinite(val)) k = -val;
  }

  const aMatch = str.match(/\(x[^\)]*\)\^2\/(\d+(?:\.\d+)?)/i);
  if (aMatch) {
    const aVal = parseFloat(aMatch[1]);
    if (Number.isFinite(aVal) && aVal > 0) a = Math.sqrt(aVal);
  }

  const bMatch = str.match(/\(y[^\)]*\)\^2\/(\d+(?:\.\d+)?)/i);
  if (bMatch) {
    const bVal = parseFloat(bMatch[1]);
    if (Number.isFinite(bVal) && bVal > 0) b = Math.sqrt(bVal);
  }

  return { h, k, a: Math.round(a * 10) / 10, b: Math.round(b * 10) / 10 };
}

function parseHyperbolaInput(input: string): HyperbolaParams {
  if (!input || !input.trim()) return { h: 0, k: 0, a: 3, b: 2 };
  const str = input.replace(/\s+/g, "").replace(/²/g, "^2");

  let h = 0;
  let k = 0;
  let a = 3;
  let b = 2;

  const hMatch = str.match(/\(x([+-]\d+(?:\.\d+)?)\)\^2/i);
  if (hMatch) {
    const val = parseFloat(hMatch[1]);
    if (Number.isFinite(val)) h = -val;
  }

  const kMatch = str.match(/\(y([+-]\d+(?:\.\d+)?)\)\^2/i);
  if (kMatch) {
    const val = parseFloat(kMatch[1]);
    if (Number.isFinite(val)) k = -val;
  }

  const aMatch = str.match(/\(x[^\)]*\)\^2\/(\d+(?:\.\d+)?)/i);
  if (aMatch) {
    const aVal = parseFloat(aMatch[1]);
    if (Number.isFinite(aVal) && aVal > 0) a = Math.sqrt(aVal);
  }

  const bMatch = str.match(/\(y[^\)]*\)\^2\/(\d+(?:\.\d+)?)/i);
  if (bMatch) {
    const bVal = parseFloat(bMatch[1]);
    if (Number.isFinite(bVal) && bVal > 0) b = Math.sqrt(bVal);
  }

  return { h, k, a: Math.round(a * 10) / 10, b: Math.round(b * 10) / 10 };
}

function parseParabolaInput(input: string): ParabolaParams {
  if (!input || !input.trim()) return { a: 1, b: 0, c: 0 };
  const body = input.replace(/^y\s*=\s*/i, "").replace(/\s+/g, "").replace(/²/g, "^2");

  if (body.includes("^2")) {
    const parts = body.split("x^2");
    const aStr = parts[0];
    let a = 1;
    if (aStr === "" || aStr === "+") a = 1;
    else if (aStr === "-") a = -1;
    else {
      const parsed = parseFloat(aStr);
      if (Number.isFinite(parsed)) a = parsed;
    }

    let rest = parts[1] || "";
    let b = 0;
    let c = 0;

    const bMatch = rest.match(/^([+-]?\d*(?:\.\d+)?)x/);
    if (bMatch) {
      const bStr = bMatch[1];
      if (bStr === "" || bStr === "+") b = 1;
      else if (bStr === "-") b = -1;
      else {
        const parsed = parseFloat(bStr);
        if (Number.isFinite(parsed)) b = parsed;
      }
      rest = rest.slice(bMatch[0].length);
    }

    if (rest) {
      const parsed = parseFloat(rest);
      if (Number.isFinite(parsed)) c = parsed;
    }

    return { a, b, c };
  }

  return { a: 1, b: 0, c: 0 };
}

function parseLineInput(input: string): LineParams {
  if (!input || !input.trim()) return { m: 1, c: 2 };
  const body = input.replace(/^y\s*=\s*/i, "").replace(/\s+/g, "");

  const linearMatch = body.match(/^([+-]?\d*(?:\.\d+)?)x([+-]\d+(?:\.\d+)?)?$/);
  if (linearMatch) {
    const mStr = linearMatch[1];
    let m = 1;
    if (mStr === "" || mStr === "+") m = 1;
    else if (mStr === "-") m = -1;
    else {
      const parsed = parseFloat(mStr);
      if (Number.isFinite(parsed)) m = parsed;
    }
    const cVal = linearMatch[2] ? parseFloat(linearMatch[2]) : 0;
    return { m, c: Number.isFinite(cVal) ? cVal : 0 };
  }

  return { m: 1, c: 2 };
}

function parseTrigInput(input: string): TrigParams {
  if (!input || !input.trim()) return { a: 2, b: 1, c: 0 };
  const str = input.replace(/^y\s*=\s*/i, "").replace(/\s+/g, "");
  const match = str.match(/^([+-]?\d*(?:\.\d+)?)(?:sin|cos|tan|cot|sec|csc)\(([+-]?\d*(?:\.\d+)?)x\)$/i);
  if (match) {
    const aStr = match[1];
    let a = 1;
    if (aStr === "" || aStr === "+") a = 1;
    else if (aStr === "-") a = -1;
    else {
      const parsed = parseFloat(aStr);
      if (Number.isFinite(parsed)) a = parsed;
    }

    const bStr = match[2];
    let b = 1;
    if (bStr === "" || bStr === "+") b = 1;
    else if (bStr === "-") b = -1;
    else {
      const parsed = parseFloat(bStr);
      if (Number.isFinite(parsed)) b = parsed;
    }
    return { a, b, c: 0 };
  }
  return { a: 2, b: 1, c: 0 };
}

export function GraphExplorerLabPage() {
  const [selectedShapes, setSelectedShapes] = useState<ShapeType[]>(["parabola", "circle"]);

  // Parameter states for each shape
  const [parabola, setParabola] = useState<ParabolaParams>({ a: 1, b: 0, c: 0 });
  const [line, setLine] = useState<LineParams>({ m: 1, c: 2 });
  const [circle, setCircle] = useState<CircleParams>({ h: 0, k: 0, r: 4 });
  const [ellipse, setEllipse] = useState<EllipseParams>({ h: 0, k: 0, a: 5, b: 3 });
  const [hyperbola, setHyperbola] = useState<HyperbolaParams>({ h: 0, k: 0, a: 3, b: 2 });

  const [sinParams, setSinParams] = useState<TrigParams>({ a: 3, b: 1, c: 0 });
  const [cosParams, setCosParams] = useState<TrigParams>({ a: 3, b: 1, c: 0 });
  const [tanParams, setTanParams] = useState<TrigParams>({ a: 2, b: 1, c: 0 });
  const [cotParams, setCotParams] = useState<TrigParams>({ a: 2, b: 1, c: 0 });
  const [secParams, setSecParams] = useState<TrigParams>({ a: 2, b: 1, c: 0 });
  const [cscParams, setCscParams] = useState<TrigParams>({ a: 2, b: 1, c: 0 });

  // Typed Equation String States
  const [circleStr, setCircleStr] = useState<string>("(x - 0)² + (y - 0)² = 4²");
  const [ellipseStr, setEllipseStr] = useState<string>("(x - 0)²/5² + (y - 0)²/3² = 1");
  const [hyperbolaStr, setHyperbolaStr] = useState<string>("(x - 0)²/3² - (y - 0)²/2² = 1");
  const [parabolaStr, setParabolaStr] = useState<string>("y = x²");
  const [lineStr, setLineStr] = useState<string>("y = x + 2");

  const [sinStr, setSinStr] = useState<string>("y = 3 sin(x)");
  const [cosStr, setCosStr] = useState<string>("y = 3 cos(x)");
  const [tanStr, setTanStr] = useState<string>("y = 2 tan(x)");
  const [cotStr, setCotStr] = useState<string>("y = 2 cot(x)");
  const [secStr, setSecStr] = useState<string>("y = 2 sec(x)");
  const [cscStr, setCscStr] = useState<string>("y = 2 csc(x)");

  // Viewport states
  const [zoom, setZoom] = useState(1);
  const [grid, setGrid] = useState(true);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number } | null>(null);
  const [isPanning, setIsPanning] = useState(false);
  const dragStart = useRef<{ x: number; y: number; offsetX: number; offsetY: number } | null>(null);

  const toggleShape = (shapeId: ShapeType) => {
    setSelectedShapes((prev) => {
      if (prev.includes(shapeId)) {
        if (prev.length === 1) return prev;
        return prev.filter((id) => id !== shapeId);
      }
      return [...prev, shapeId];
    });
  };

  const handlePointerDown = (event: React.PointerEvent<SVGSVGElement>) => {
    setIsPanning(true);
    dragStart.current = {
      x: event.clientX,
      y: event.clientY,
      offsetX: offset.x,
      offsetY: offset.y,
    };
    (event.currentTarget as SVGSVGElement).setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const svgX = ((event.clientX - rect.left) / rect.width) * 800;
    const svgY = ((event.clientY - rect.top) / rect.height) * 500;

    const mathX = (svgX - (400 + offset.x)) / (22 * zoom);
    const mathY = ((250 + offset.y) - svgY) / (22 * zoom);
    setHoveredPoint({ x: mathX, y: mathY });

    if (!isPanning || !dragStart.current) return;
    const deltaX = event.clientX - dragStart.current.x;
    const deltaY = event.clientY - dragStart.current.y;
    setOffset({
      x: dragStart.current.offsetX + deltaX,
      y: dragStart.current.offsetY + deltaY,
    });
  };

  const handlePointerUp = () => {
    setIsPanning(false);
    dragStart.current = null;
  };

  // Compute key points for all selected shapes
  const allKeyPoints = useMemo(() => {
    const rawPoints: PointBadge[] = [];

    // Origin point
    rawPoints.push({
      id: "origin",
      x: 0,
      y: 0,
      label: "(0, 0)",
      color: "#3b82f6",
      bgColor: "#eff6ff",
      borderColor: "#bfdbfe",
      textColor: "#1d4ed8",
    });

    if (selectedShapes.includes("circle")) {
      rawPoints.push({ id: "circle-center", x: circle.h, y: circle.k, label: `(${formatNumber(circle.h)}, ${formatNumber(circle.k)})`, color: "#e11d48", bgColor: "#ffe4e6", borderColor: "#fca5a5", textColor: "#9f1239" });
      rawPoints.push({ id: "circle-r1", x: circle.h + circle.r, y: circle.k, label: `(${formatNumber(circle.h + circle.r)}, ${formatNumber(circle.k)})`, color: "#e11d48", bgColor: "#ffe4e6", borderColor: "#fca5a5", textColor: "#9f1239" });
      rawPoints.push({ id: "circle-r2", x: circle.h, y: circle.k + circle.r, label: `(${formatNumber(circle.h)}, ${formatNumber(circle.k + circle.r)})`, color: "#e11d48", bgColor: "#ffe4e6", borderColor: "#fca5a5", textColor: "#9f1239" });
    }

    if (selectedShapes.includes("ellipse")) {
      rawPoints.push({ id: "ellipse-center", x: ellipse.h, y: ellipse.k, label: `(${formatNumber(ellipse.h)}, ${formatNumber(ellipse.k)})`, color: "#059669", bgColor: "#d1fae5", borderColor: "#6ee7b7", textColor: "#065f46" });
      rawPoints.push({ id: "ellipse-v1", x: ellipse.h + ellipse.a, y: ellipse.k, label: `(${formatNumber(ellipse.h + ellipse.a)}, ${formatNumber(ellipse.k)})`, color: "#059669", bgColor: "#d1fae5", borderColor: "#6ee7b7", textColor: "#065f46" });
      rawPoints.push({ id: "ellipse-v2", x: ellipse.h - ellipse.a, y: ellipse.k, label: `(${formatNumber(ellipse.h - ellipse.a)}, ${formatNumber(ellipse.k)})`, color: "#059669", bgColor: "#d1fae5", borderColor: "#6ee7b7", textColor: "#065f46" });
      const cE = Math.sqrt(Math.abs(ellipse.a * ellipse.a - ellipse.b * ellipse.b));
      rawPoints.push({ id: "ellipse-f1", x: ellipse.h + cE, y: ellipse.k, label: `Focus (${formatNumber(ellipse.h + cE)}, ${formatNumber(ellipse.k)})`, color: "#059669", bgColor: "#d1fae5", borderColor: "#6ee7b7", textColor: "#065f46" });
    }

    if (selectedShapes.includes("hyperbola")) {
      rawPoints.push({ id: "hyp-center", x: hyperbola.h, y: hyperbola.k, label: `(${formatNumber(hyperbola.h)}, ${formatNumber(hyperbola.k)})`, color: "#d97706", bgColor: "#fef3c7", borderColor: "#fcd34d", textColor: "#92400e" });
      rawPoints.push({ id: "hyp-v1", x: hyperbola.h + hyperbola.a, y: hyperbola.k, label: `(${formatNumber(hyperbola.h + hyperbola.a)}, ${formatNumber(hyperbola.k)})`, color: "#d97706", bgColor: "#fef3c7", borderColor: "#fcd34d", textColor: "#92400e" });
      rawPoints.push({ id: "hyp-v2", x: hyperbola.h - hyperbola.a, y: hyperbola.k, label: `(${formatNumber(hyperbola.h - hyperbola.a)}, ${formatNumber(hyperbola.k)})`, color: "#d97706", bgColor: "#fef3c7", borderColor: "#fcd34d", textColor: "#92400e" });
    }

    if (selectedShapes.includes("parabola") && parabola.a !== 0) {
      const vx = -parabola.b / (2 * parabola.a);
      const vy = parabola.a * vx * vx + parabola.b * vx + parabola.c;
      rawPoints.push({ id: "para-vertex", x: vx, y: vy, label: `(${formatNumber(vx)}, ${formatNumber(vy)})`, color: "#2563eb", bgColor: "#dbeafe", borderColor: "#93c5fd", textColor: "#1e40af" });
      rawPoints.push({ id: "para-yint", x: 0, y: parabola.c, label: `(0, ${formatNumber(parabola.c)})`, color: "#2563eb", bgColor: "#dbeafe", borderColor: "#93c5fd", textColor: "#1e40af" });
    }

    if (selectedShapes.includes("line")) {
      rawPoints.push({ id: "line-yint", x: 0, y: line.c, label: `(0, ${formatNumber(line.c)})`, color: "#0f172a", bgColor: "#f1f5f9", borderColor: "#cbd5e1", textColor: "#334155" });
      if (line.m !== 0) {
        rawPoints.push({ id: "line-xint", x: -line.c / line.m, y: 0, label: `(${formatNumber(-line.c / line.m)}, 0)`, color: "#0f172a", bgColor: "#f1f5f9", borderColor: "#cbd5e1", textColor: "#334155" });
      }
    }

    // Spatial deduplication for points within 0.08 distance
    const uniquePoints: PointBadge[] = [];
    for (const pt of rawPoints) {
      const exists = uniquePoints.some(
        (u) => Math.abs(u.x - pt.x) < 0.08 && Math.abs(u.y - pt.y) < 0.08
      );
      if (!exists) {
        uniquePoints.push(pt);
      }
    }
    return uniquePoints;
  }, [selectedShapes, circle, ellipse, hyperbola, parabola, line]);

  return (
    <PracticeWorkspaceShell
      title="Multi-Shape Graph Explorer"
      subtitle="Select shapes (Conics, Polynomials, Trigonometric), edit equations directly, move sliders, and view properties."
      category="Graph Lab"
      difficulty="Advanced"
      time="20 min"
      leftTitle="Shape Select & Editable Equations"
      rightTitle="Shape Properties & Analysis"
      statusItems={[
        { label: "Active Shapes", value: `${selectedShapes.length} selected` },
        { label: "Zoom", value: `${zoom.toFixed(1)}x` },
        { label: "Hover Coords", value: hoveredPoint ? `(${formatNumber(hoveredPoint.x)}, ${formatNumber(hoveredPoint.y)})` : "Hover graph" },
        { label: "Mapped Points", value: `${allKeyPoints.length} points` },
      ]}
      leftContent={
        <div className="space-y-4">
          {/* Multi-Select Shape Selector Chips */}
          <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">Select Shapes to Display</p>
            <p className="mt-1 text-xs text-slate-500">Toggle multiple functions & conics to overlay on graph.</p>

            {(["Conics", "Polynomials", "Trigonometric"] as const).map((cat) => (
              <div key={cat} className="mt-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 mb-1.5">{cat}</p>
                <div className="flex flex-wrap gap-1.5">
                  {SHAPE_CATALOG.filter((s) => s.category === cat).map((shape) => {
                    const isSelected = selectedShapes.includes(shape.id);
                    return (
                      <button
                        key={shape.id}
                        type="button"
                        onClick={() => toggleShape(shape.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition border ${
                          isSelected
                            ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {isSelected ? <Check className="h-3 w-3 text-emerald-400" /> : null}
                        <span>{shape.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Active Shape Parameter Controls with Editable Equations */}
          {selectedShapes.map((shapeId) => (
            <ShapeParameterCard
              key={shapeId}
              shapeId={shapeId}
              parabola={parabola}
              setParabola={setParabola}
              parabolaStr={parabolaStr}
              setParabolaStr={setParabolaStr}
              line={line}
              setLine={setLine}
              lineStr={lineStr}
              setLineStr={setLineStr}
              circle={circle}
              setCircle={setCircle}
              circleStr={circleStr}
              setCircleStr={setCircleStr}
              ellipse={ellipse}
              setEllipse={setEllipse}
              ellipseStr={ellipseStr}
              setEllipseStr={setEllipseStr}
              hyperbola={hyperbola}
              setHyperbola={setHyperbola}
              hyperbolaStr={hyperbolaStr}
              setHyperbolaStr={setHyperbolaStr}
              sinParams={sinParams}
              setSinParams={setSinParams}
              sinStr={sinStr}
              setSinStr={setSinStr}
              cosParams={cosParams}
              setCosParams={setCosParams}
              cosStr={cosStr}
              setCosStr={setCosStr}
              tanParams={tanParams}
              setTanParams={setTanParams}
              tanStr={tanStr}
              setTanStr={setTanStr}
              cotParams={cotParams}
              setCotParams={setCotParams}
              cotStr={cotStr}
              setCotStr={setCotStr}
              secParams={secParams}
              setSecParams={setSecParams}
              secStr={secStr}
              setSecStr={setSecStr}
              cscParams={cscParams}
              setCscParams={setCscParams}
              cscStr={cscStr}
              setCscStr={setCscStr}
              onRemove={() => toggleShape(shapeId)}
            />
          ))}

          {/* Canvas Controls */}
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" className="rounded-full text-xs" onClick={() => setGrid((v) => !v)}>
              <Grid2x2 className="h-3.5 w-3.5" />
              {grid ? "Hide Grid" : "Show Grid"}
            </Button>
            <Button variant="outline" className="rounded-full text-xs" onClick={() => setZoom((v) => clamp(v + 0.1, 0.4, 3.0))}>
              <Plus className="h-3.5 w-3.5" />
              Zoom In
            </Button>
            <Button variant="outline" className="rounded-full text-xs" onClick={() => setZoom((v) => clamp(v - 0.1, 0.4, 3.0))}>
              <Minus className="h-3.5 w-3.5" />
              Zoom Out
            </Button>
            <Button
              variant="outline"
              className="rounded-full text-xs"
              onClick={() => {
                setOffset({ x: 0, y: 0 });
                setZoom(1);
              }}
            >
              <RefreshCcw className="h-3.5 w-3.5" />
              Reset View
            </Button>
          </div>
        </div>
      }
      mainContent={
        <div className="flex flex-1 flex-col space-y-4">
          <GraphCanvasViewport
            selectedShapes={selectedShapes}
            parabola={parabola}
            line={line}
            circle={circle}
            ellipse={ellipse}
            hyperbola={hyperbola}
            sinParams={sinParams}
            cosParams={cosParams}
            tanParams={tanParams}
            cotParams={cotParams}
            secParams={secParams}
            cscParams={cscParams}
            zoom={zoom}
            offset={offset}
            grid={grid}
            hoveredPoint={hoveredPoint}
            keyPoints={allKeyPoints}
            onPointerMove={handlePointerMove}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerLeave={() => {
              setHoveredPoint(null);
              handlePointerUp();
            }}
            onWheelZoom={(delta) => setZoom((v) => clamp(v + delta, 0.4, 3.0))}
          />
        </div>
      }
      rightContent={
        <div className="space-y-4">
          {/* Dynamic Mathematical Property Cards for Active Shapes */}
          {selectedShapes.map((shapeId) => (
            <ShapePropertiesCard
              key={`prop-${shapeId}`}
              shapeId={shapeId}
              parabola={parabola}
              line={line}
              circle={circle}
              ellipse={ellipse}
              hyperbola={hyperbola}
              sinParams={sinParams}
              cosParams={cosParams}
              tanParams={tanParams}
              cotParams={cotParams}
              secParams={secParams}
              cscParams={cscParams}
            />
          ))}
        </div>
      }
    />
  );
}

function GraphCanvasViewport({
  selectedShapes,
  parabola,
  line,
  circle,
  ellipse,
  hyperbola,
  sinParams,
  cosParams,
  tanParams,
  cotParams,
  secParams,
  cscParams,
  zoom,
  offset,
  grid,
  hoveredPoint,
  keyPoints,
  onPointerMove,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  onWheelZoom,
}: {
  selectedShapes: ShapeType[];
  parabola: ParabolaParams;
  line: LineParams;
  circle: CircleParams;
  ellipse: EllipseParams;
  hyperbola: HyperbolaParams;
  sinParams: TrigParams;
  cosParams: TrigParams;
  tanParams: TrigParams;
  cotParams: TrigParams;
  secParams: TrigParams;
  cscParams: TrigParams;
  zoom: number;
  offset: { x: number; y: number };
  grid: boolean;
  hoveredPoint: { x: number; y: number } | null;
  keyPoints: PointBadge[];
  onPointerMove: (event: React.PointerEvent<SVGSVGElement>) => void;
  onPointerDown: (event: React.PointerEvent<SVGSVGElement>) => void;
  onPointerUp: () => void;
  onPointerLeave: () => void;
  onWheelZoom: (delta: number) => void;
}) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const handleWheelNative = (e: WheelEvent) => {
      if (svgEl && svgEl.contains(e.target as Node)) {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.12 : -0.12;
        onWheelZoom(delta);
      }
    };

    svgEl.addEventListener("wheel", handleWheelNative, { passive: false });
    return () => {
      svgEl.removeEventListener("wheel", handleWheelNative);
    };
  }, [onWheelZoom]);

  const centerX = 400 + offset.x;
  const centerY = 250 + offset.y;
  const scale = 22 * zoom;

  const xTicks = [-14, -12, -10, -8, -6, -4, -2, 2, 4, 6, 8, 10, 12, 14];
  const yTicks = [-10, -8, -6, -4, -2, 2, 4, 6, 8, 10];

  return (
    <Glass intensity="light" borderIntensity="low" className="flex flex-col p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-700">Interactive Canvas</p>
          <p className="mt-0.5 text-xs text-slate-500">
            Multi-select active shapes overlay. Drag to pan, scroll wheel or buttons to zoom.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="rounded-full border-blue-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
            {selectedShapes.length} shapes visible
          </Badge>
        </div>
      </div>

      <div className="mt-2.5 overflow-hidden rounded-[18px] border border-blue-100 bg-white shadow-sm h-[380px] sm:h-[420px] lg:h-[440px]">
        <svg
          ref={svgRef}
          viewBox="0 0 800 500"
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full touch-none select-none bg-white cursor-grab active:cursor-grabbing"
          onPointerMove={onPointerMove}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerLeave}
        >
          {/* Grid lines */}
          {grid ? (
            <g stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3">
              {Array.from({ length: 41 }).map((_, index) => {
                const xVal = index - 20;
                const sx = centerX + xVal * scale;
                if (sx < 0 || sx > 800) return null;
                return <line key={`vgrid-${index}`} x1={sx} y1="0" x2={sx} y2="500" />;
              })}
              {Array.from({ length: 31 }).map((_, index) => {
                const yVal = index - 15;
                const sy = centerY - yVal * scale;
                if (sy < 0 || sy > 500) return null;
                return <line key={`hgrid-${index}`} x1="0" y1={sy} x2="800" y2={sy} />;
              })}
            </g>
          ) : null}

          {/* X and Y Main Axes */}
          <line x1="10" y1={centerY} x2="790" y2={centerY} stroke="#475569" strokeWidth="2" strokeLinecap="round" />
          <line x1={centerX} y1="10" x2={centerX} y2="490" stroke="#475569" strokeWidth="2" strokeLinecap="round" />

          {/* Axis Ticks and Numbers */}
          <g fill="#475569" fontSize="11" fontWeight="600" textAnchor="middle">
            {xTicks.map((val) => {
              const sx = centerX + val * scale;
              if (sx < 20 || sx > 780) return null;
              return (
                <g key={`xtick-${val}`}>
                  <line x1={sx} y1={centerY - 4} x2={sx} y2={centerY + 4} stroke="#475569" strokeWidth="1.5" />
                  <text x={sx} y={centerY + 18}>
                    {val}
                  </text>
                </g>
              );
            })}
            {yTicks.map((val) => {
              const sy = centerY - val * scale;
              if (sy < 15 || sy > 485) return null;
              return (
                <g key={`ytick-${val}`}>
                  <line x1={centerX - 4} y1={sy} x2={centerX + 4} y2={sy} stroke="#475569" strokeWidth="1.5" />
                  <text x={centerX - 12} y={sy + 4} textAnchor="end">
                    {val}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Render Active Shapes */}

          {/* 1. Circle */}
          {selectedShapes.includes("circle") ? (
            <ellipse
              cx={centerX + circle.h * scale}
              cy={centerY - circle.k * scale}
              rx={circle.r * scale}
              ry={circle.r * scale}
              fill="none"
              stroke="#e11d48"
              strokeWidth="3"
            />
          ) : null}

          {/* 2. Ellipse */}
          {selectedShapes.includes("ellipse") ? (
            <ellipse
              cx={centerX + ellipse.h * scale}
              cy={centerY - ellipse.k * scale}
              rx={ellipse.a * scale}
              ry={ellipse.b * scale}
              fill="none"
              stroke="#059669"
              strokeWidth="3"
            />
          ) : null}

          {/* 3. Hyperbola */}
          {selectedShapes.includes("hyperbola") ? (
            <g stroke="#d97706" strokeWidth="3" fill="none">
              <path d={buildHyperbolaBranch(hyperbola, 1, scale, centerX, centerY)} />
              <path d={buildHyperbolaBranch(hyperbola, -1, scale, centerX, centerY)} />
            </g>
          ) : null}

          {/* 4. Parabola */}
          {selectedShapes.includes("parabola") ? (
            <path
              d={buildParabolaPath(parabola, scale, centerX, centerY)}
              fill="none"
              stroke="#2563eb"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          ) : null}

          {/* 5. Line */}
          {selectedShapes.includes("line") ? (
            <path
              d={buildLinePath(line, scale, centerX, centerY)}
              fill="none"
              stroke="#0f172a"
              strokeWidth="2.5"
              strokeDasharray="8 6"
            />
          ) : null}

          {/* 6. Sin */}
          {selectedShapes.includes("sin") ? (
            <path
              d={buildTrigPath((x) => sinParams.a * Math.sin(sinParams.b * x + sinParams.c), scale, centerX, centerY)}
              fill="none"
              stroke="#7c3aed"
              strokeWidth="3"
            />
          ) : null}

          {/* 7. Cos */}
          {selectedShapes.includes("cos") ? (
            <path
              d={buildTrigPath((x) => cosParams.a * Math.cos(cosParams.b * x + cosParams.c), scale, centerX, centerY)}
              fill="none"
              stroke="#0d9488"
              strokeWidth="3"
            />
          ) : null}

          {/* 8. Tan */}
          {selectedShapes.includes("tan") ? (
            <path
              d={buildTrigPathWithAsymptotes((x) => tanParams.a * Math.tan(tanParams.b * x), scale, centerX, centerY)}
              fill="none"
              stroke="#ea580c"
              strokeWidth="2.5"
            />
          ) : null}

          {/* 9. Cot */}
          {selectedShapes.includes("cot") ? (
            <path
              d={buildTrigPathWithAsymptotes((x) => cotParams.a * (1 / Math.tan(cotParams.b * x)), scale, centerX, centerY)}
              fill="none"
              stroke="#db2777"
              strokeWidth="2.5"
            />
          ) : null}

          {/* 10. Sec */}
          {selectedShapes.includes("sec") ? (
            <path
              d={buildTrigPathWithAsymptotes((x) => secParams.a * (1 / Math.cos(secParams.b * x)), scale, centerX, centerY)}
              fill="none"
              stroke="#4f46e5"
              strokeWidth="2.5"
            />
          ) : null}

          {/* 11. Csc */}
          {selectedShapes.includes("csc") ? (
            <path
              d={buildTrigPathWithAsymptotes((x) => cscParams.a * (1 / Math.sin(cscParams.b * x)), scale, centerX, centerY)}
              fill="none"
              stroke="#0891b2"
              strokeWidth="2.5"
            />
          ) : null}

          {/* Key Point Badges & Pure Coordinate Numbers */}
          {keyPoints.map((pt) => {
            const sx = centerX + pt.x * scale;
            const sy = centerY - pt.y * scale;
            if (sx < -50 || sx > 850 || sy < -50 || sy > 550) return null;

            const textWidth = Math.max(pt.label.length * 7 + 14, 55);
            const badgeX = sx + 10 + textWidth > 790 ? sx - textWidth - 10 : sx + 10;
            const badgeY = sy - 24 < 15 ? sy + 8 : sy - 24;

            return (
              <g key={pt.id} className="transition-all duration-300">
                <circle cx={sx} cy={sy} r="8" fill={pt.color} fillOpacity="0.2" />
                <circle cx={sx} cy={sy} r="4.5" fill={pt.color} stroke="#ffffff" strokeWidth="2" />

                <g transform={`translate(${badgeX}, ${badgeY})`}>
                  <rect
                    x="0"
                    y="0"
                    width={textWidth}
                    height="22"
                    rx="6"
                    fill={pt.bgColor}
                    stroke={pt.borderColor}
                    strokeWidth="1.5"
                    className="shadow-sm"
                  />
                  <text
                    x={textWidth / 2}
                    y="15"
                    fill={pt.textColor}
                    fontSize="11"
                    fontWeight="700"
                    textAnchor="middle"
                    fontFamily="sans-serif"
                  >
                    {pt.label}
                  </text>
                </g>
              </g>
            );
          })}

          {/* Live Coordinate Tracker Badge & Crosshair Guide Lines */}
          {hoveredPoint ? (() => {
            const hsx = centerX + hoveredPoint.x * scale;
            const hsy = centerY - hoveredPoint.y * scale;
            if (hsx >= 0 && hsx <= 800 && hsy >= 0 && hsy <= 500) {
              const label = `(${formatNumber(hoveredPoint.x)}, ${formatNumber(hoveredPoint.y)})`;
              const badgeWidth = Math.max(label.length * 7 + 16, 70);
              const badgeX = hsx + 12 + badgeWidth > 790 ? hsx - badgeWidth - 12 : hsx + 12;
              const badgeY = hsy - 26 < 15 ? hsy + 10 : hsy - 26;

              return (
                <g key="hoverTracker" className="pointer-events-none">
                  {/* Tracking Crosshairs to Axes */}
                  <line x1={hsx} y1="0" x2={hsx} y2="500" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
                  <line x1="0" y1={hsy} x2="800" y2={hsy} stroke="#3b82f6" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />

                  {/* Pulsing Target Dot */}
                  <circle cx={hsx} cy={hsy} r="8" fill="#2563eb" fillOpacity="0.25" />
                  <circle cx={hsx} cy={hsy} r="4.5" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />

                  {/* Floating Live Coordinate Badge */}
                  <g transform={`translate(${badgeX}, ${badgeY})`}>
                    <rect
                      x="0"
                      y="0"
                      width={badgeWidth}
                      height="24"
                      rx="7"
                      fill="#0f172a"
                      stroke="#3b82f6"
                      strokeWidth="1.5"
                      className="shadow-lg"
                    />
                    <text
                      x={badgeWidth / 2}
                      y="16"
                      fill="#ffffff"
                      fontSize="11"
                      fontWeight="700"
                      textAnchor="middle"
                      fontFamily="sans-serif"
                    >
                      {label}
                    </text>
                  </g>
                </g>
              );
            }
            return null;
          })() : null}
        </svg>
      </div>
    </Glass>
  );
}

// Curve Path Generation Helpers
function buildParabolaPath(p: ParabolaParams, scale: number, cx: number, cy: number) {
  const pts: string[] = [];
  let started = false;
  for (let x = -25; x <= 25; x += 0.2) {
    const y = p.a * x * x + p.b * x + p.c;
    const sx = cx + x * scale;
    const sy = cy - y * scale;
    if (!started) {
      pts.push(`M ${sx.toFixed(1)} ${sy.toFixed(1)}`);
      started = true;
    } else {
      pts.push(`L ${sx.toFixed(1)} ${sy.toFixed(1)}`);
    }
  }
  return pts.join(" ");
}

function buildLinePath(l: LineParams, scale: number, cx: number, cy: number) {
  const x1 = -30;
  const y1 = l.m * x1 + l.c;
  const x2 = 30;
  const y2 = l.m * x2 + l.c;

  const sx1 = cx + x1 * scale;
  const sy1 = cy - y1 * scale;
  const sx2 = cx + x2 * scale;
  const sy2 = cy - y2 * scale;

  return `M ${sx1.toFixed(1)} ${sy1.toFixed(1)} L ${sx2.toFixed(1)} ${sy2.toFixed(1)}`;
}

function buildHyperbolaBranch(h: HyperbolaParams, sign: number, scale: number, cx: number, cy: number) {
  const pts: string[] = [];
  let started = false;
  for (let t = -2.5; t <= 2.5; t += 0.1) {
    const x = h.h + sign * h.a * Math.cosh(t);
    const y = h.k + h.b * Math.sinh(t);
    const sx = cx + x * scale;
    const sy = cy - y * scale;
    if (!started) {
      pts.push(`M ${sx.toFixed(1)} ${sy.toFixed(1)}`);
      started = true;
    } else {
      pts.push(`L ${sx.toFixed(1)} ${sy.toFixed(1)}`);
    }
  }
  return pts.join(" ");
}

function buildTrigPath(fn: (x: number) => number, scale: number, cx: number, cy: number) {
  const pts: string[] = [];
  let started = false;
  for (let x = -25; x <= 25; x += 0.1) {
    const y = fn(x);
    const sx = cx + x * scale;
    const sy = cy - y * scale;
    if (!started) {
      pts.push(`M ${sx.toFixed(1)} ${sy.toFixed(1)}`);
      started = true;
    } else {
      pts.push(`L ${sx.toFixed(1)} ${sy.toFixed(1)}`);
    }
  }
  return pts.join(" ");
}

function buildTrigPathWithAsymptotes(fn: (x: number) => number, scale: number, cx: number, cy: number) {
  const parts: string[] = [];
  let currentSegment: string[] = [];
  let lastY: number | null = null;

  for (let x = -25; x <= 25; x += 0.08) {
    const y = fn(x);
    if (!Number.isFinite(y) || Math.abs(y) > 20 || (lastY !== null && Math.abs(y - lastY) > 10)) {
      if (currentSegment.length > 0) {
        parts.push(currentSegment.join(" "));
        currentSegment = [];
      }
    } else {
      const sx = cx + x * scale;
      const sy = cy - y * scale;
      if (currentSegment.length === 0) {
        currentSegment.push(`M ${sx.toFixed(1)} ${sy.toFixed(1)}`);
      } else {
        currentSegment.push(`L ${sx.toFixed(1)} ${sy.toFixed(1)}`);
      }
    }
    lastY = Number.isFinite(y) ? y : null;
  }
  if (currentSegment.length > 0) {
    parts.push(currentSegment.join(" "));
  }
  return parts.join(" ");
}

// Parameter Cards Component for Left Panel with Editable Text Equations
function ShapeParameterCard({
  shapeId,
  parabola,
  setParabola,
  parabolaStr,
  setParabolaStr,
  line,
  setLine,
  lineStr,
  setLineStr,
  circle,
  setCircle,
  circleStr,
  setCircleStr,
  ellipse,
  setEllipse,
  ellipseStr,
  setEllipseStr,
  hyperbola,
  setHyperbola,
  hyperbolaStr,
  setHyperbolaStr,
  sinParams,
  setSinParams,
  sinStr,
  setSinStr,
  cosParams,
  setCosParams,
  cosStr,
  setCosStr,
  tanParams,
  setTanParams,
  tanStr,
  setTanStr,
  cotParams,
  setCotParams,
  cotStr,
  setCotStr,
  secParams,
  setSecParams,
  secStr,
  setSecStr,
  cscParams,
  setCscParams,
  cscStr,
  setCscStr,
  onRemove,
}: {
  shapeId: ShapeType;
  parabola: ParabolaParams;
  setParabola: React.Dispatch<React.SetStateAction<ParabolaParams>>;
  parabolaStr: string;
  setParabolaStr: (val: string) => void;
  line: LineParams;
  setLine: React.Dispatch<React.SetStateAction<LineParams>>;
  lineStr: string;
  setLineStr: (val: string) => void;
  circle: CircleParams;
  setCircle: React.Dispatch<React.SetStateAction<CircleParams>>;
  circleStr: string;
  setCircleStr: (val: string) => void;
  ellipse: EllipseParams;
  setEllipse: React.Dispatch<React.SetStateAction<EllipseParams>>;
  ellipseStr: string;
  setEllipseStr: (val: string) => void;
  hyperbola: HyperbolaParams;
  setHyperbola: React.Dispatch<React.SetStateAction<HyperbolaParams>>;
  hyperbolaStr: string;
  setHyperbolaStr: (val: string) => void;
  sinParams: TrigParams;
  setSinParams: React.Dispatch<React.SetStateAction<TrigParams>>;
  sinStr: string;
  setSinStr: (val: string) => void;
  cosParams: TrigParams;
  setCosParams: React.Dispatch<React.SetStateAction<TrigParams>>;
  cosStr: string;
  setCosStr: (val: string) => void;
  tanParams: TrigParams;
  setTanParams: React.Dispatch<React.SetStateAction<TrigParams>>;
  tanStr: string;
  setTanStr: (val: string) => void;
  cotParams: TrigParams;
  setCotParams: React.Dispatch<React.SetStateAction<TrigParams>>;
  cotStr: string;
  setCotStr: (val: string) => void;
  secParams: TrigParams;
  setSecParams: React.Dispatch<React.SetStateAction<TrigParams>>;
  secStr: string;
  setSecStr: (val: string) => void;
  cscParams: TrigParams;
  setCscParams: React.Dispatch<React.SetStateAction<TrigParams>>;
  cscStr: string;
  setCscStr: (val: string) => void;
  onRemove: () => void;
}) {
  const meta = SHAPE_CATALOG.find((s) => s.id === shapeId)!;

  return (
    <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full" style={{ backgroundColor: meta.color }} />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-800">{meta.label}</p>
        </div>
        <button
          type="button"
          onClick={onRemove}
          className="text-slate-400 hover:text-red-500 transition"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Circle Card */}
      {shapeId === "circle" && (
        <div className="mt-3 space-y-2">
          <input
            type="text"
            value={circleStr}
            onChange={(e) => {
              const val = e.target.value;
              setCircleStr(val);
              const parsed = parseCircleInput(val);
              setCircle(parsed);
            }}
            placeholder="e.g. (x - 0)² + (y - 0)² = 4²"
            className="h-9 w-full rounded-xl border border-blue-100 bg-slate-50 px-3 text-xs font-semibold text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
          />
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 px-3 py-2 text-center text-base font-bold text-slate-900 shadow-inner overflow-x-auto">
            <MathRenderer math={getCircleLatex(circle.h, circle.k, circle.r)} inline={false} />
          </div>
          <SliderControl label="Center h" value={circle.h} min={-8} max={8} step={0.5} onChange={(v) => { const next = { ...circle, h: v }; setCircle(next); setCircleStr(formatCircleString(next)); }} />
          <SliderControl label="Center k" value={circle.k} min={-8} max={8} step={0.5} onChange={(v) => { const next = { ...circle, k: v }; setCircle(next); setCircleStr(formatCircleString(next)); }} />
          <SliderControl label="Radius r" value={circle.r} min={0.5} max={10} step={0.5} onChange={(v) => { const next = { ...circle, r: v }; setCircle(next); setCircleStr(formatCircleString(next)); }} />
        </div>
      )}

      {/* Ellipse Card */}
      {shapeId === "ellipse" && (
        <div className="mt-3 space-y-2">
          <input
            type="text"
            value={ellipseStr}
            onChange={(e) => {
              const val = e.target.value;
              setEllipseStr(val);
              const parsed = parseEllipseInput(val);
              setEllipse(parsed);
            }}
            placeholder="e.g. (x - 0)²/5² + (y - 0)²/3² = 1"
            className="h-9 w-full rounded-xl border border-blue-100 bg-slate-50 px-3 text-xs font-semibold text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
          />
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 px-3 py-2 text-center text-base font-bold text-slate-900 shadow-inner overflow-x-auto">
            <MathRenderer math={getEllipseLatex(ellipse.h, ellipse.k, ellipse.a, ellipse.b)} inline={false} />
          </div>
          <SliderControl label="Center h" value={ellipse.h} min={-8} max={8} step={0.5} onChange={(v) => { const next = { ...ellipse, h: v }; setEllipse(next); setEllipseStr(formatEllipseString(next)); }} />
          <SliderControl label="Center k" value={ellipse.k} min={-8} max={8} step={0.5} onChange={(v) => { const next = { ...ellipse, k: v }; setEllipse(next); setEllipseStr(formatEllipseString(next)); }} />
          <SliderControl label="Semi-axis a" value={ellipse.a} min={0.5} max={10} step={0.5} onChange={(v) => { const next = { ...ellipse, a: v }; setEllipse(next); setEllipseStr(formatEllipseString(next)); }} />
          <SliderControl label="Semi-axis b" value={ellipse.b} min={0.5} max={10} step={0.5} onChange={(v) => { const next = { ...ellipse, b: v }; setEllipse(next); setEllipseStr(formatEllipseString(next)); }} />
        </div>
      )}

      {/* Hyperbola Card */}
      {shapeId === "hyperbola" && (
        <div className="mt-3 space-y-2">
          <input
            type="text"
            value={hyperbolaStr}
            onChange={(e) => {
              const val = e.target.value;
              setHyperbolaStr(val);
              const parsed = parseHyperbolaInput(val);
              setHyperbola(parsed);
            }}
            placeholder="e.g. (x - 0)²/3² - (y - 0)²/2² = 1"
            className="h-9 w-full rounded-xl border border-blue-100 bg-slate-50 px-3 text-xs font-semibold text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
          />
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 px-3 py-2 text-center text-base font-bold text-slate-900 shadow-inner overflow-x-auto">
            <MathRenderer math={getHyperbolaLatex(hyperbola.h, hyperbola.k, hyperbola.a, hyperbola.b)} inline={false} />
          </div>
          <SliderControl label="Center h" value={hyperbola.h} min={-8} max={8} step={0.5} onChange={(v) => { const next = { ...hyperbola, h: v }; setHyperbola(next); setHyperbolaStr(formatHyperbolaString(next)); }} />
          <SliderControl label="Center k" value={hyperbola.k} min={-8} max={8} step={0.5} onChange={(v) => { const next = { ...hyperbola, k: v }; setHyperbola(next); setHyperbolaStr(formatHyperbolaString(next)); }} />
          <SliderControl label="Semi-axis a" value={hyperbola.a} min={0.5} max={8} step={0.5} onChange={(v) => { const next = { ...hyperbola, a: v }; setHyperbola(next); setHyperbolaStr(formatHyperbolaString(next)); }} />
          <SliderControl label="Semi-axis b" value={hyperbola.b} min={0.5} max={8} step={0.5} onChange={(v) => { const next = { ...hyperbola, b: v }; setHyperbola(next); setHyperbolaStr(formatHyperbolaString(next)); }} />
        </div>
      )}

      {/* Parabola Card */}
      {shapeId === "parabola" && (
        <div className="mt-3 space-y-2">
          <input
            type="text"
            value={parabolaStr}
            onChange={(e) => {
              const val = e.target.value;
              setParabolaStr(val);
              const parsed = parseParabolaInput(val);
              setParabola(parsed);
            }}
            placeholder="e.g. y = x²"
            className="h-9 w-full rounded-xl border border-blue-100 bg-slate-50 px-3 text-xs font-semibold text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
          />
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 px-3 py-2 text-center text-base font-bold text-slate-900 shadow-inner overflow-x-auto">
            <MathRenderer math={getParabolaLatex(parabola.a, parabola.b, parabola.c)} inline={false} />
          </div>
          <SliderControl label="Coefficient a" value={parabola.a} min={-5} max={5} step={0.5} onChange={(v) => { const next = { ...parabola, a: v }; setParabola(next); setParabolaStr(formatParabolaString(next)); }} />
          <SliderControl label="Coefficient b" value={parabola.b} min={-10} max={10} step={0.5} onChange={(v) => { const next = { ...parabola, b: v }; setParabola(next); setParabolaStr(formatParabolaString(next)); }} />
          <SliderControl label="Constant c" value={parabola.c} min={-10} max={10} step={0.5} onChange={(v) => { const next = { ...parabola, c: v }; setParabola(next); setParabolaStr(formatParabolaString(next)); }} />
        </div>
      )}

      {/* Line Card */}
      {shapeId === "line" && (
        <div className="mt-3 space-y-2">
          <input
            type="text"
            value={lineStr}
            onChange={(e) => {
              const val = e.target.value;
              setLineStr(val);
              const parsed = parseLineInput(val);
              setLine(parsed);
            }}
            placeholder="e.g. y = x + 2"
            className="h-9 w-full rounded-xl border border-blue-100 bg-slate-50 px-3 text-xs font-semibold text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
          />
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 px-3 py-2 text-center text-base font-bold text-slate-900 shadow-inner overflow-x-auto">
            <MathRenderer math={getLineLatex(line.m, line.c)} inline={false} />
          </div>
          <SliderControl label="Slope m" value={line.m} min={-5} max={5} step={0.5} onChange={(v) => { const next = { ...line, m: v }; setLine(next); setLineStr(formatLineString(next)); }} />
          <SliderControl label="Y-Intercept c" value={line.c} min={-10} max={10} step={0.5} onChange={(v) => { const next = { ...line, c: v }; setLine(next); setLineStr(formatLineString(next)); }} />
        </div>
      )}

      {/* Sin Card */}
      {shapeId === "sin" && (
        <div className="mt-3 space-y-2">
          <input
            type="text"
            value={sinStr}
            onChange={(e) => {
              const val = e.target.value;
              setSinStr(val);
              const parsed = parseTrigInput(val);
              setSinParams(parsed);
            }}
            placeholder="e.g. y = 3 sin(x)"
            className="h-9 w-full rounded-xl border border-blue-100 bg-slate-50 px-3 text-xs font-semibold text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
          />
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 px-3 py-2 text-center text-base font-bold text-slate-900 shadow-inner overflow-x-auto">
            <MathRenderer math={getTrigLatex("sin", sinParams.a, sinParams.b)} inline={false} />
          </div>
          <SliderControl label="Amplitude a" value={sinParams.a} min={-5} max={5} step={0.5} onChange={(v) => { const next = { ...sinParams, a: v }; setSinParams(next); setSinStr(formatTrigString("sin", next)); }} />
          <SliderControl label="Frequency b" value={sinParams.b} min={0.5} max={4} step={0.5} onChange={(v) => { const next = { ...sinParams, b: v }; setSinParams(next); setSinStr(formatTrigString("sin", next)); }} />
        </div>
      )}

      {/* Cos Card */}
      {shapeId === "cos" && (
        <div className="mt-3 space-y-2">
          <input
            type="text"
            value={cosStr}
            onChange={(e) => {
              const val = e.target.value;
              setCosStr(val);
              const parsed = parseTrigInput(val);
              setCosParams(parsed);
            }}
            placeholder="e.g. y = 3 cos(x)"
            className="h-9 w-full rounded-xl border border-blue-100 bg-slate-50 px-3 text-xs font-semibold text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
          />
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 px-3 py-2 text-center text-base font-bold text-slate-900 shadow-inner overflow-x-auto">
            <MathRenderer math={getTrigLatex("cos", cosParams.a, cosParams.b)} inline={false} />
          </div>
          <SliderControl label="Amplitude a" value={cosParams.a} min={-5} max={5} step={0.5} onChange={(v) => { const next = { ...cosParams, a: v }; setCosParams(next); setCosStr(formatTrigString("cos", next)); }} />
          <SliderControl label="Frequency b" value={cosParams.b} min={0.5} max={4} step={0.5} onChange={(v) => { const next = { ...cosParams, b: v }; setCosParams(next); setCosStr(formatTrigString("cos", next)); }} />
        </div>
      )}

      {/* Tan Card */}
      {shapeId === "tan" && (
        <div className="mt-3 space-y-2">
          <input
            type="text"
            value={tanStr}
            onChange={(e) => {
              const val = e.target.value;
              setTanStr(val);
              const parsed = parseTrigInput(val);
              setTanParams(parsed);
            }}
            placeholder="e.g. y = 2 tan(x)"
            className="h-9 w-full rounded-xl border border-blue-100 bg-slate-50 px-3 text-xs font-semibold text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
          />
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 px-3 py-2 text-center text-base font-bold text-slate-900 shadow-inner overflow-x-auto">
            <MathRenderer math={getTrigLatex("tan", tanParams.a, tanParams.b)} inline={false} />
          </div>
          <SliderControl label="Scale a" value={tanParams.a} min={-5} max={5} step={0.5} onChange={(v) => { const next = { ...tanParams, a: v }; setTanParams(next); setTanStr(formatTrigString("tan", next)); }} />
          <SliderControl label="Frequency b" value={tanParams.b} min={0.5} max={4} step={0.5} onChange={(v) => { const next = { ...tanParams, b: v }; setTanParams(next); setTanStr(formatTrigString("tan", next)); }} />
        </div>
      )}

      {/* Cot Card */}
      {shapeId === "cot" && (
        <div className="mt-3 space-y-2">
          <input
            type="text"
            value={cotStr}
            onChange={(e) => {
              const val = e.target.value;
              setCotStr(val);
              const parsed = parseTrigInput(val);
              setCotParams(parsed);
            }}
            placeholder="e.g. y = 2 cot(x)"
            className="h-9 w-full rounded-xl border border-blue-100 bg-slate-50 px-3 text-xs font-semibold text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
          />
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 px-3 py-2 text-center text-base font-bold text-slate-900 shadow-inner overflow-x-auto">
            <MathRenderer math={getTrigLatex("cot", cotParams.a, cotParams.b)} inline={false} />
          </div>
          <SliderControl label="Scale a" value={cotParams.a} min={-5} max={5} step={0.5} onChange={(v) => { const next = { ...cotParams, a: v }; setCotParams(next); setCotStr(formatTrigString("cot", next)); }} />
          <SliderControl label="Frequency b" value={cotParams.b} min={0.5} max={4} step={0.5} onChange={(v) => { const next = { ...cotParams, b: v }; setCotParams(next); setCotStr(formatTrigString("cot", next)); }} />
        </div>
      )}

      {/* Sec Card */}
      {shapeId === "sec" && (
        <div className="mt-3 space-y-2">
          <input
            type="text"
            value={secStr}
            onChange={(e) => {
              const val = e.target.value;
              setSecStr(val);
              const parsed = parseTrigInput(val);
              setSecParams(parsed);
            }}
            placeholder="e.g. y = 2 sec(x)"
            className="h-9 w-full rounded-xl border border-blue-100 bg-slate-50 px-3 text-xs font-semibold text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
          />
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 px-3 py-2 text-center text-base font-bold text-slate-900 shadow-inner overflow-x-auto">
            <MathRenderer math={getTrigLatex("sec", secParams.a, secParams.b)} inline={false} />
          </div>
          <SliderControl label="Scale a" value={secParams.a} min={-5} max={5} step={0.5} onChange={(v) => { const next = { ...secParams, a: v }; setSecParams(next); setSecStr(formatTrigString("sec", next)); }} />
          <SliderControl label="Frequency b" value={secParams.b} min={0.5} max={4} step={0.5} onChange={(v) => { const next = { ...secParams, b: v }; setSecParams(next); setSecStr(formatTrigString("sec", next)); }} />
        </div>
      )}

      {/* Csc Card */}
      {shapeId === "csc" && (
        <div className="mt-3 space-y-2">
          <input
            type="text"
            value={cscStr}
            onChange={(e) => {
              const val = e.target.value;
              setCscStr(val);
              const parsed = parseTrigInput(val);
              setCscParams(parsed);
            }}
            placeholder="e.g. y = 2 csc(x)"
            className="h-9 w-full rounded-xl border border-blue-100 bg-slate-50 px-3 text-xs font-semibold text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
          />
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 px-3 py-2 text-center text-base font-bold text-slate-900 shadow-inner overflow-x-auto">
            <MathRenderer math={getTrigLatex("csc", cscParams.a, cscParams.b)} inline={false} />
          </div>
          <SliderControl label="Scale a" value={cscParams.a} min={-5} max={5} step={0.5} onChange={(v) => { const next = { ...cscParams, a: v }; setCscParams(next); setCscStr(formatTrigString("csc", next)); }} />
          <SliderControl label="Frequency b" value={cscParams.b} min={0.5} max={4} step={0.5} onChange={(v) => { const next = { ...cscParams, b: v }; setCscParams(next); setCscStr(formatTrigString("csc", next)); }} />
        </div>
      )}
    </div>
  );
}

function SliderControl({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (val: number) => void;
}) {
  return (
    <label className="block mt-2">
      <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-700">
        <span>{label}</span>
        <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-slate-800">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-slate-800 cursor-pointer"
      />
    </label>
  );
}

// Shape Properties Analysis Card for Right Panel
function ShapePropertiesCard({
  shapeId,
  parabola,
  line,
  circle,
  ellipse,
  hyperbola,
  sinParams,
  cosParams,
  tanParams,
  cotParams,
  secParams,
  cscParams,
}: {
  shapeId: ShapeType;
  parabola: ParabolaParams;
  line: LineParams;
  circle: CircleParams;
  ellipse: EllipseParams;
  hyperbola: HyperbolaParams;
  sinParams: TrigParams;
  cosParams: TrigParams;
  tanParams: TrigParams;
  cotParams: TrigParams;
  secParams: TrigParams;
  cscParams: TrigParams;
}) {
  const meta = SHAPE_CATALOG.find((s) => s.id === shapeId)!;

  return (
    <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-full" style={{ backgroundColor: meta.color }} />
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-800">{meta.label} Properties</p>
      </div>

      {shapeId === "circle" && (() => {
        const area = Math.PI * circle.r * circle.r;
        const circ = 2 * Math.PI * circle.r;
        return (
          <div className="mt-2.5 space-y-1.5 text-xs font-medium text-slate-700">
            <p><span className="font-bold text-slate-900">Center:</span> ({circle.h}, {circle.k})</p>
            <p><span className="font-bold text-slate-900">Radius (r):</span> {circle.r}</p>
            <p><span className="font-bold text-slate-900">Diameter:</span> {circle.r * 2}</p>
            <p><span className="font-bold text-slate-900">Area (πr²):</span> {area.toFixed(2)}</p>
            <p><span className="font-bold text-slate-900">Circumference (2πr):</span> {circ.toFixed(2)}</p>
          </div>
        );
      })()}

      {shapeId === "ellipse" && (() => {
        const cE = Math.sqrt(Math.abs(ellipse.a * ellipse.a - ellipse.b * ellipse.b));
        const ecc = ellipse.a > 0 ? cE / Math.max(ellipse.a, ellipse.b) : 0;
        const area = Math.PI * ellipse.a * ellipse.b;
        return (
          <div className="mt-2.5 space-y-1.5 text-xs font-medium text-slate-700">
            <p><span className="font-bold text-slate-900">Center:</span> ({ellipse.h}, {ellipse.k})</p>
            <p><span className="font-bold text-slate-900">Semi-Major Axis (a):</span> {ellipse.a}</p>
            <p><span className="font-bold text-slate-900">Semi-Minor Axis (b):</span> {ellipse.b}</p>
            <p><span className="font-bold text-slate-900">Focal Distance (c):</span> {cE.toFixed(2)}</p>
            <p><span className="font-bold text-slate-900">Eccentricity (e):</span> {ecc.toFixed(3)}</p>
            <p><span className="font-bold text-slate-900">Area (πab):</span> {area.toFixed(2)}</p>
          </div>
        );
      })()}

      {shapeId === "hyperbola" && (() => {
        const cH = Math.sqrt(hyperbola.a * hyperbola.a + hyperbola.b * hyperbola.b);
        const slope = (hyperbola.b / hyperbola.a).toFixed(2);
        return (
          <div className="mt-2.5 space-y-1.5 text-xs font-medium text-slate-700">
            <p><span className="font-bold text-slate-900">Center:</span> ({hyperbola.h}, {hyperbola.k})</p>
            <p><span className="font-bold text-slate-900">Transverse Axis (2a):</span> {hyperbola.a * 2}</p>
            <p><span className="font-bold text-slate-900">Focal Distance (c):</span> {cH.toFixed(2)}</p>
            <p><span className="font-bold text-slate-900">Foci:</span> ({formatNumber(hyperbola.h - cH)}, {hyperbola.k}), ({formatNumber(hyperbola.h + cH)}, {hyperbola.k})</p>
            <p><span className="font-bold text-slate-900">Asymptotes:</span> y - {hyperbola.k} = ±{slope}(x - {hyperbola.h})</p>
          </div>
        );
      })()}

      {shapeId === "parabola" && (() => {
        const vx = parabola.a !== 0 ? -parabola.b / (2 * parabola.a) : 0;
        const vy = parabola.a !== 0 ? parabola.a * vx * vx + parabola.b * vx + parabola.c : 0;
        return (
          <div className="mt-2.5 space-y-1.5 text-xs font-medium text-slate-700">
            <p><span className="font-bold text-slate-900">Vertex:</span> ({formatNumber(vx)}, {formatNumber(vy)})</p>
            <p><span className="font-bold text-slate-900">Y-Intercept:</span> (0, {parabola.c})</p>
            <p><span className="font-bold text-slate-900">Axis of Symmetry:</span> x = {formatNumber(vx)}</p>
            <p><span className="font-bold text-slate-900">Direction:</span> {parabola.a > 0 ? "Opens Upward (Min)" : parabola.a < 0 ? "Opens Downward (Max)" : "Linear"}</p>
          </div>
        );
      })()}

      {shapeId === "line" && (
        <div className="mt-2.5 space-y-1.5 text-xs font-medium text-slate-700">
          <p><span className="font-bold text-slate-900">Slope (m):</span> {line.m}</p>
          <p><span className="font-bold text-slate-900">Y-Intercept:</span> (0, {line.c})</p>
          <p><span className="font-bold text-slate-900">X-Intercept:</span> {line.m !== 0 ? `(${formatNumber(-line.c / line.m)}, 0)` : "None"}</p>
        </div>
      )}

      {shapeId === "sin" && (
        <div className="mt-2.5 space-y-1.5 text-xs font-medium text-slate-700">
          <p><span className="font-bold text-slate-900">Amplitude (|a|):</span> {Math.abs(sinParams.a)}</p>
          <p><span className="font-bold text-slate-900">Period (T):</span> {(2 * Math.PI / Math.abs(sinParams.b)).toFixed(2)} rad</p>
          <p><span className="font-bold text-slate-900">Range:</span> [{-Math.abs(sinParams.a)}, {Math.abs(sinParams.a)}]</p>
        </div>
      )}

      {shapeId === "cos" && (
        <div className="mt-2.5 space-y-1.5 text-xs font-medium text-slate-700">
          <p><span className="font-bold text-slate-900">Amplitude (|a|):</span> {Math.abs(cosParams.a)}</p>
          <p><span className="font-bold text-slate-900">Period (T):</span> {(2 * Math.PI / Math.abs(cosParams.b)).toFixed(2)} rad</p>
          <p><span className="font-bold text-slate-900">Range:</span> [{-Math.abs(cosParams.a)}, {Math.abs(cosParams.a)}]</p>
        </div>
      )}

      {shapeId === "tan" && (
        <div className="mt-2.5 space-y-1.5 text-xs font-medium text-slate-700">
          <p><span className="font-bold text-slate-900">Period (T):</span> {(Math.PI / Math.abs(tanParams.b)).toFixed(2)} rad</p>
          <p><span className="font-bold text-slate-900">Vertical Asymptotes:</span> x = (k + 0.5)π / {tanParams.b}</p>
          <p><span className="font-bold text-slate-900">Range:</span> (-∞, +∞)</p>
        </div>
      )}

      {shapeId === "cot" && (
        <div className="mt-2.5 space-y-1.5 text-xs font-medium text-slate-700">
          <p><span className="font-bold text-slate-900">Period (T):</span> {(Math.PI / Math.abs(cotParams.b)).toFixed(2)} rad</p>
          <p><span className="font-bold text-slate-900">Vertical Asymptotes:</span> x = kπ / {cotParams.b}</p>
          <p><span className="font-bold text-slate-900">Range:</span> (-∞, +∞)</p>
        </div>
      )}

      {shapeId === "sec" && (
        <div className="mt-2.5 space-y-1.5 text-xs font-medium text-slate-700">
          <p><span className="font-bold text-slate-900">Period (T):</span> {(2 * Math.PI / Math.abs(secParams.b)).toFixed(2)} rad</p>
          <p><span className="font-bold text-slate-900">Range:</span> (-∞, -{Math.abs(secParams.a)}] ∪ [{Math.abs(secParams.a)}, +∞)</p>
        </div>
      )}

      {shapeId === "csc" && (
        <div className="mt-2.5 space-y-1.5 text-xs font-medium text-slate-700">
          <p><span className="font-bold text-slate-900">Period (T):</span> {(2 * Math.PI / Math.abs(cscParams.b)).toFixed(2)} rad</p>
          <p><span className="font-bold text-slate-900">Range:</span> (-∞, -{Math.abs(cscParams.a)}] ∪ [{Math.abs(cscParams.a)}, +∞)</p>
        </div>
      )}
    </div>
  );
}

export default GraphExplorerLabPage;
