"use client";

import { useEffect, useRef, useState } from "react";
import { Target, Move, Sparkles, Plus, Trash2, MapPin } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { Glass } from "../../../components/ui/Glass";
import { PracticeWorkspaceShell } from "./PracticeWorkspaceShell";

type Point = {
  x: number;
  y: number;
};

type Challenge =
  | {
      type: "plot";
      prompt: string;
      target: Point;
      hint: string;
    }
  | {
      type: "distance";
      prompt: string;
      a: Point;
      b: Point;
      hint: string;
    }
  | {
      type: "midpoint";
      prompt: string;
      a: Point;
      b: Point;
      hint: string;
    }
  | {
      type: "quadrant";
      prompt: string;
      target: Point;
      hint: string;
    };

const challenges: Challenge[] = [
  { type: "plot", prompt: "Plot (3, -2)", target: { x: 3, y: -2 }, hint: "Start by clicking the exact grid intersection." },
  { type: "distance", prompt: "Predict the distance between the two points", a: { x: -4, y: 2 }, b: { x: 2, y: 5 }, hint: "Use the Pythagorean distance formula." },
  { type: "midpoint", prompt: "Place the midpoint", a: { x: -3, y: -1 }, b: { x: 5, y: 3 }, hint: "Average the x-values and the y-values." },
  { type: "quadrant", prompt: "Choose the quadrant for (-4, 3)", target: { x: -4, y: 3 }, hint: "x is negative and y is positive." },
];

function distance(a: Point, b: Point) {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
}

function midpoint(a: Point, b: Point) {
  return {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
  };
}

function quadrant(point: Point) {
  if (point.x > 0 && point.y > 0) return "I";
  if (point.x < 0 && point.y > 0) return "II";
  if (point.x < 0 && point.y < 0) return "III";
  if (point.x > 0 && point.y < 0) return "IV";
  return "Axis";
}

function snap(value: number) {
  return Math.max(-10, Math.min(10, Math.round(value)));
}

function formatNumber(value: number) {
  if (!Number.isFinite(value)) return "0";
  const rounded = Math.round(value * 10) / 10;
  return `${rounded}`;
}

export function CoordinateChallengeLabPage() {
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [placedPoint, setPlacedPoint] = useState<Point>({ x: 0, y: 0 });
  const [customPoints, setCustomPoints] = useState<Point[]>([]);
  const [newXInput, setNewXInput] = useState<string>("0");
  const [newYInput, setNewYInput] = useState<string>("0");
  const [selectedQuadrant, setSelectedQuadrant] = useState<string>("");
  const [distanceGuess, setDistanceGuess] = useState("");
  const [message, setMessage] = useState("Click or drag on the plane to place points.");
  const [showGrid, setShowGrid] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [snapToGrid, setSnapToGrid] = useState(true);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [bestTime, setBestTime] = useState<string>("—");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [lastSuccess, setLastSuccess] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [hoveredPoint, setHoveredPoint] = useState<Point | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const currentChallenge = challenges[challengeIndex];
  const currentQuadrant = currentChallenge.type === "quadrant" ? quadrant(currentChallenge.target) : "";
  const midpointTarget =
    currentChallenge.type === "midpoint" ? midpoint(currentChallenge.a, currentChallenge.b) : null;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startTimeRef.current) / 1000));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    startTimeRef.current = Date.now();
    setElapsedSeconds(0);
    setMessage("New challenge ready.");
    setLastSuccess(false);
    setPlacedPoint({ x: 0, y: 0 });
    setSelectedQuadrant("");
    setDistanceGuess("");
  }, [challengeIndex]);

  const svgToPoint = (event: React.PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const rawX = ((event.clientX - rect.left) / rect.width) * 20 - 10;
    const rawY = (((event.clientY - rect.top) / rect.height) * 20 - 10) * -1;
    return {
      x: snapToGrid ? snap(rawX) : Math.round(rawX * 10) / 10,
      y: snapToGrid ? snap(rawY) : Math.round(rawY * 10) / 10,
    };
  };

  const handleAddPointFromInputs = () => {
    const px = parseFloat(newXInput);
    const py = parseFloat(newYInput);
    if (!Number.isFinite(px) || !Number.isFinite(py)) return;
    const pt = { x: snapToGrid ? snap(px) : px, y: snapToGrid ? snap(py) : py };
    setCustomPoints((prev) => [...prev, pt]);
    setPlacedPoint(pt);
    setMessage(`Added point (${pt.x}, ${pt.y}).`);
  };

  const handleRemoveCustomPoint = (index: number) => {
    setCustomPoints((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearAllPoints = () => {
    setCustomPoints([]);
    setPlacedPoint({ x: 0, y: 0 });
    setMessage("Cleared all custom points.");
  };

  const checkChallenge = () => {
    setAttempts((value) => value + 1);

    if (currentChallenge.type === "plot") {
      const correct = placedPoint.x === currentChallenge.target.x && placedPoint.y === currentChallenge.target.y;
      if (correct) {
        const seconds = Math.floor((Date.now() - startTimeRef.current) / 1000);
        setBestTime((current) => (current === "—" ? `${seconds}s` : current));
        setScore((value) => value + 1);
        setLastSuccess(true);
        setMessage("Perfect placement!");
        setChallengeIndex((value) => (value + 1) % challenges.length);
        return;
      }
      setMessage("Not quite — move the point to the target position.");
      return;
    }

    if (currentChallenge.type === "distance") {
      const correct = Math.abs(Number(distanceGuess) - distance(currentChallenge.a, currentChallenge.b)) < 0.1;
      if (correct) {
        setScore((value) => value + 1);
        setLastSuccess(true);
        setMessage("Distance solved!");
        setChallengeIndex((value) => (value + 1) % challenges.length);
        return;
      }
      setMessage("Try again — use the distance formula.");
      return;
    }

    if (currentChallenge.type === "midpoint") {
      const target = midpointTarget!;
      const correct = Math.abs(placedPoint.x - target.x) < 0.1 && Math.abs(placedPoint.y - target.y) < 0.1;
      if (correct) {
        setScore((value) => value + 1);
        setLastSuccess(true);
        setMessage("Midpoint found!");
        setChallengeIndex((value) => (value + 1) % challenges.length);
        return;
      }
      setMessage("Drag the point to the average midpoint position.");
      return;
    }

    if (selectedQuadrant === currentQuadrant) {
      setScore((value) => value + 1);
      setLastSuccess(true);
      setMessage("Quadrant identified!");
      setChallengeIndex((value) => (value + 1) % challenges.length);
      return;
    }

    setMessage("Select the correct quadrant.");
  };

  const progress = `${challengeIndex + 1}/${challenges.length}`;
  const accuracy = attempts === 0 ? "100%" : `${Math.round((score / attempts) * 100)}%`;

  const xTicks = [-10, -8, -6, -4, -2, 2, 4, 6, 8, 10];
  const yTicks = [-10, -8, -6, -4, -2, 2, 4, 6, 8, 10];

  return (
    <PracticeWorkspaceShell
      title="Coordinate Challenge"
      subtitle="Build coordinate fluency by plotting points, measuring distances, and finding midpoints."
      category="Geometry Lab"
      difficulty="Foundational"
      time="10 min"
      leftTitle="Add & Control Points"
      rightTitle="Points List & Hints"
      statusItems={[
        { label: "Progress", value: progress },
        { label: "Active Points", value: `${1 + customPoints.length}` },
        { label: "Placed Point", value: `(${formatNumber(placedPoint.x)}, ${formatNumber(placedPoint.y)})` },
        { label: "Accuracy", value: accuracy },
      ]}
      leftContent={
        <div className="space-y-4">
          {/* Current Objective */}
          <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Objective</p>
            <p className="mt-1.5 text-base font-semibold text-slate-900">{currentChallenge.prompt}</p>
            <div className="mt-2.5 rounded-xl bg-blue-50/60 p-2.5 text-xs font-medium text-blue-900">{message}</div>
          </div>

          {/* Add Custom Point Panel */}
          <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">Add Point</p>
              <MapPin className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-bold text-slate-600">X Coordinate</label>
                <input
                  type="number"
                  min="-10"
                  max="10"
                  step="0.5"
                  value={newXInput}
                  onChange={(e) => setNewXInput(e.target.value)}
                  className="mt-1 h-9 w-full rounded-xl border border-blue-100 bg-slate-50 px-3 text-xs font-semibold text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600">Y Coordinate</label>
                <input
                  type="number"
                  min="-10"
                  max="10"
                  step="0.5"
                  value={newYInput}
                  onChange={(e) => setNewYInput(e.target.value)}
                  className="mt-1 h-9 w-full rounded-xl border border-blue-100 bg-slate-50 px-3 text-xs font-semibold text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
                />
              </div>
            </div>
            <Button
              variant="primary"
              className="mt-3 w-full rounded-xl py-2 text-xs font-bold"
              onClick={handleAddPointFromInputs}
            >
              <Plus className="h-4 w-4 mr-1" /> Add Point to Canvas
            </Button>
          </div>

          {/* Canvas Toggles */}
          <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Canvas Options</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button variant="outline" className="rounded-full text-xs" onClick={() => setShowGrid((v) => !v)}>
                <GridIconText on={showGrid} label="Grid" />
              </Button>
              <Button variant="outline" className="rounded-full text-xs" onClick={() => setShowLabels((v) => !v)}>
                <GridIconText on={showLabels} label="Labels" />
              </Button>
              <Button variant="outline" className="rounded-full text-xs" onClick={() => setSnapToGrid((v) => !v)}>
                <GridIconText on={snapToGrid} label="Snap" />
              </Button>
              <Button variant="outline" className="rounded-full text-xs" onClick={handleClearAllPoints}>
                <Trash2 className="h-3.5 w-3.5" />
                Clear
              </Button>
            </div>
          </div>

          {/* Challenge Modes */}
          <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Challenge Modes</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {["Plot", "Distance", "Midpoint", "Quadrant"].map((mode, index) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setChallengeIndex(index)}
                  className={`rounded-xl border px-3 py-2 text-center text-xs font-semibold transition ${
                    challengeIndex === index
                      ? "border-blue-500 bg-blue-600 text-white"
                      : "border-blue-100 bg-slate-50 text-slate-700 hover:border-blue-200 hover:bg-blue-50"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>
      }
      mainContent={
        <div className="space-y-4">
          <Glass intensity="light" borderIntensity="low" className="p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-700">Interactive Plane</p>
                <p className="mt-0.5 text-xs text-slate-500">Click or drag anywhere to place points. Coordinates display on every point.</p>
              </div>
              <Badge variant="outline" className="rounded-full border-blue-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
                Level {challengeIndex + 1}
              </Badge>
            </div>

            <div className="mt-3 overflow-hidden rounded-[18px] border border-blue-100 bg-white shadow-sm">
              <svg
                viewBox="0 0 600 600"
                className="aspect-square w-full max-h-[560px] touch-none select-none bg-white cursor-crosshair"
                onPointerDown={(event) => {
                  const pt = svgToPoint(event);
                  setIsDragging(true);
                  setPlacedPoint(pt);
                  (event.currentTarget as SVGSVGElement).setPointerCapture(event.pointerId);
                }}
                onPointerMove={(event) => {
                  const pt = svgToPoint(event);
                  setHoveredPoint(pt);
                  if (isDragging) {
                    setPlacedPoint(pt);
                  }
                }}
                onPointerUp={() => setIsDragging(false)}
                onPointerLeave={() => {
                  setIsDragging(false);
                  setHoveredPoint(null);
                }}
              >
                {/* Grid Lines */}
                {showGrid ? (
                  <g stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3">
                    {Array.from({ length: 21 }).map((_, index) => {
                      const pos = index * 30;
                      return <line key={`v-${index}`} x1={pos} y1="0" x2={pos} y2="600" />;
                    })}
                    {Array.from({ length: 21 }).map((_, index) => {
                      const pos = index * 30;
                      return <line key={`h-${index}`} x1="0" y1={pos} x2="600" y2={pos} />;
                    })}
                  </g>
                ) : null}

                {/* X and Y Main Axes */}
                <line x1="0" y1="300" x2="600" y2="300" stroke="#475569" strokeWidth="2" />
                <line x1="300" y1="0" x2="300" y2="600" stroke="#475569" strokeWidth="2" />

                {/* Axis Ticks and Numbers */}
                {showLabels ? (
                  <g fill="#475569" fontSize="11" fontWeight="600" textAnchor="middle">
                    {xTicks.map((val) => {
                      const sx = 300 + val * 30;
                      return (
                        <g key={`xtick-${val}`}>
                          <line x1={sx} y1="296" x2={sx} y2="304" stroke="#475569" strokeWidth="1.5" />
                          <text x={sx} y="318">
                            {val}
                          </text>
                        </g>
                      );
                    })}
                    {yTicks.map((val) => {
                      const sy = 300 - val * 30;
                      return (
                        <g key={`ytick-${val}`}>
                          <line x1="296" y1={sy} x2="304" y2={sy} stroke="#475569" strokeWidth="1.5" />
                          <text x="284" y={sy + 4} textAnchor="end">
                            {val}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                ) : null}

                {/* Challenge Distance Mode: Line & Points A, B */}
                {currentChallenge.type === "distance" ? (
                  <g>
                    <line
                      x1={300 + currentChallenge.a.x * 30}
                      y1={300 - currentChallenge.a.y * 30}
                      x2={300 + currentChallenge.b.x * 30}
                      y2={300 - currentChallenge.b.y * 30}
                      stroke="#2563eb"
                      strokeWidth="3"
                      strokeDasharray="8 6"
                    />
                    {renderPointBadge("ptA", currentChallenge.a, `A (${currentChallenge.a.x}, ${currentChallenge.a.y})`, "#2563eb", "#dbeafe", "#93c5fd", "#1e40af")}
                    {renderPointBadge("ptB", currentChallenge.b, `B (${currentChallenge.b.x}, ${currentChallenge.b.y})`, "#16a34a", "#dcfce7", "#86efac", "#166534")}
                  </g>
                ) : null}

                {/* Challenge Midpoint Mode: Points A, B & Line */}
                {currentChallenge.type === "midpoint" ? (
                  <g>
                    <line
                      x1={300 + currentChallenge.a.x * 30}
                      y1={300 - currentChallenge.a.y * 30}
                      x2={300 + currentChallenge.b.x * 30}
                      y2={300 - currentChallenge.b.y * 30}
                      stroke="#cbd5e1"
                      strokeWidth="3"
                    />
                    {renderPointBadge("midA", currentChallenge.a, `A (${currentChallenge.a.x}, ${currentChallenge.a.y})`, "#64748b", "#f1f5f9", "#cbd5e1", "#334155")}
                    {renderPointBadge("midB", currentChallenge.b, `B (${currentChallenge.b.x}, ${currentChallenge.b.y})`, "#64748b", "#f1f5f9", "#cbd5e1", "#334155")}
                  </g>
                ) : null}

                {/* Target Point in Quadrant Challenge */}
                {currentChallenge.type === "quadrant" ? (
                  renderPointBadge("quadTarget", currentChallenge.target, `(${currentChallenge.target.x}, ${currentChallenge.target.y})`, "#2563eb", "#dbeafe", "#93c5fd", "#1e40af")
                ) : null}

                {/* Placed Interactive Point */}
                {(currentChallenge.type === "plot" || currentChallenge.type === "midpoint") ? (
                  renderPointBadge(
                    "placedPt",
                    placedPoint,
                    `(${formatNumber(placedPoint.x)}, ${formatNumber(placedPoint.y)})`,
                    lastSuccess ? "#16a34a" : "#2563eb",
                    lastSuccess ? "#dcfce7" : "#dbeafe",
                    lastSuccess ? "#86efac" : "#93c5fd",
                    lastSuccess ? "#166534" : "#1e40af"
                  )
                ) : null}

                {/* Custom User Added Points */}
                {customPoints.map((pt, index) =>
                  renderPointBadge(
                    `customPt-${index}`,
                    pt,
                    `(${formatNumber(pt.x)}, ${formatNumber(pt.y)})`,
                    "#8b5cf6",
                    "#f3e8ff",
                    "#ddd6fe",
                    "#6b21a8"
                  )
                )}

                {/* Hover Coordinate Cursor Badge */}
                {hoveredPoint && !isDragging ? (() => {
                  const hsx = 300 + hoveredPoint.x * 30;
                  const hsy = 300 - hoveredPoint.y * 30;
                  if (hsx >= 0 && hsx <= 600 && hsy >= 0 && hsy <= 600) {
                    return (
                      <g key="hoverCursor">
                        <circle cx={hsx} cy={hsy} r="4" fill="#94a3b8" />
                      </g>
                    );
                  }
                  return null;
                })() : null}
              </svg>
            </div>
          </Glass>

          {/* Verification & Actions Card */}
          <Glass intensity="light" borderIntensity="low" className="p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <Target className="h-5 w-5 text-brand-700" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-700">Challenge task</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">{currentChallenge.prompt}</p>
              </div>
            </div>

            {currentChallenge.type === "distance" ? (
              <div className="mt-3.5 flex flex-wrap items-center gap-3">
                <input
                  value={distanceGuess}
                  onChange={(event) => setDistanceGuess(event.target.value)}
                  className="h-10 w-36 rounded-xl border border-blue-100 bg-white px-3.5 text-center text-sm font-semibold text-slate-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  placeholder="Distance e.g. 6.7"
                />
                <Button variant="primary" className="rounded-xl px-5 py-2 text-xs font-bold" onClick={checkChallenge}>
                  Verify Distance
                </Button>
              </div>
            ) : currentChallenge.type === "quadrant" ? (
              <div className="mt-3.5 flex flex-wrap gap-2">
                {["I", "II", "III", "IV"].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setSelectedQuadrant(value)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                      selectedQuadrant === value
                        ? "border-blue-500 bg-blue-600 text-white"
                        : "border-blue-100 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50"
                    }`}
                  >
                    Quadrant {value}
                  </button>
                ))}
                <Button variant="primary" className="rounded-xl px-5 py-2 text-xs font-bold" onClick={checkChallenge}>
                  Verify Quadrant
                </Button>
              </div>
            ) : (
              <div className="mt-3.5 flex flex-wrap gap-2">
                <Button variant="primary" className="rounded-xl px-5 py-2 text-xs font-bold" onClick={checkChallenge}>
                  Verify Placement
                </Button>
                <Button variant="outline" className="rounded-xl px-4 py-2 text-xs font-semibold" onClick={() => setPlacedPoint({ x: 0, y: 0 })}>
                  Reset Active Point
                </Button>
              </div>
            )}
          </Glass>
        </div>
      }
      rightContent={
        <div className="space-y-4">
          {/* Active Custom Points List */}
          <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Custom Points ({customPoints.length})</p>
              {customPoints.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearAllPoints}
                  className="text-xs text-red-600 hover:underline font-semibold"
                >
                  Clear All
                </button>
              )}
            </div>
            <div className="mt-2.5 max-h-48 overflow-y-auto space-y-1.5">
              {customPoints.map((pt, i) => (
                <div key={`cpt-${i}`} className="flex items-center justify-between rounded-xl bg-purple-50 border border-purple-100 px-3 py-1.5 text-xs font-semibold text-purple-900">
                  <span>P{i + 1}: ({formatNumber(pt.x)}, {formatNumber(pt.y)})</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveCustomPoint(i)}
                    className="text-purple-600 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
              {customPoints.length === 0 && (
                <p className="text-xs text-slate-400 py-1">No custom points added yet. Use the left panel to add points.</p>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Hint</p>
            <p className="mt-1.5 text-xs leading-5 text-slate-700">{currentChallenge.hint}</p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Stats</p>
            <div className="mt-2 space-y-1 text-xs font-semibold text-slate-700">
              <p>Best Time: {bestTime}</p>
              <p>Elapsed Time: {elapsedSeconds}s</p>
              <p>Current Quadrant: {currentChallenge.type === "quadrant" ? currentQuadrant : "—"}</p>
            </div>
          </div>
        </div>
      }
    />
  );
}

function renderPointBadge(
  id: string,
  pt: Point,
  label: string,
  color: string,
  bgColor: string,
  borderColor: string,
  textColor: string
) {
  const sx = 300 + pt.x * 30;
  const sy = 300 - pt.y * 30;
  if (sx < -20 || sx > 620 || sy < -20 || sy > 620) return null;

  const textWidth = Math.max(label.length * 7 + 14, 55);
  const badgeX = sx + 10 + textWidth > 590 ? sx - textWidth - 10 : sx + 10;
  const badgeY = sy - 24 < 10 ? sy + 8 : sy - 24;

  return (
    <g key={id} className="transition-all duration-300">
      <circle cx={sx} cy={sy} r="8" fill={color} fillOpacity="0.2" />
      <circle cx={sx} cy={sy} r="4.5" fill={color} stroke="#ffffff" strokeWidth="2" />
      <g transform={`translate(${badgeX}, ${badgeY})`}>
        <rect
          x="0"
          y="0"
          width={textWidth}
          height="22"
          rx="6"
          fill={bgColor}
          stroke={borderColor}
          strokeWidth="1.5"
          className="shadow-sm"
        />
        <text
          x={textWidth / 2}
          y="15"
          fill={textColor}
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

function GridIconText({ on, label }: { on: boolean; label: string }) {
  return (
    <>
      <Sparkles className={`h-3.5 w-3.5 ${on ? "text-brand-700" : "text-slate-400"}`} />
      {label}
    </>
  );
}

export default CoordinateChallengeLabPage;
