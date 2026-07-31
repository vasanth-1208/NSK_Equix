"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Heading } from "../../components/ui/Heading";
import { Text } from "../../components/ui/Text";
import { useAppStore } from "../../lib/store";
import { useSound } from "../../providers/SoundProvider";
import { Sparkles, Sliders, Network, AreaChart, Play, Terminal, HelpCircle } from "lucide-react";

export function InteractiveDemo() {
  const activeTab = useAppStore((state) => state.activeDemoTab);
  const setActiveTab = useAppStore((state) => state.setActiveDemoTab);
  const { playSound } = useSound();

  const handleTabChange = (tab: string) => {
    playSound("click");
    setActiveTab(tab);
  };

  const tabs = [
    { id: "wave", label: "Harmonics Wave", icon: <Sliders className="w-4 h-4" /> },
    { id: "gates", label: "Logic Gates", icon: <Network className="w-4 h-4" /> },
    { id: "graph", label: "Graph Editor", icon: <AreaChart className="w-4 h-4" /> },
    { id: "galton", label: "Galton Board", icon: <Play className="w-4 h-4" /> },
    { id: "code", label: "Playground", icon: <Terminal className="w-4 h-4" /> },
  ];

  return (
    <section id="interactive-demo" className="py-24 relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/60 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        {/* Header */}
        <div className="text-center max-w-3xl mb-12 flex flex-col items-center gap-4">
          <Badge variant="secondary" className="px-3 py-1">
            Tactile Playground
          </Badge>
          <Heading level={2} variant="primary" className="font-extrabold">
            Touch the Mathematics
          </Heading>
          <Text variant="lead">
            Play with real-time dynamic sandbox tabs. Watch theory and geometry morph instantly under your control.
          </Text>
        </div>

        {/* Tab Navigation buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-blue-50 backdrop-blur-md rounded-2xl border border-blue-100 mb-8 w-full max-w-2xl">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-display font-semibold transition-all focus:outline-none ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/10"
                  : "text-slate-500 hover:text-slate-900 hover:bg-white"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Workspace Card */}
        <div className="w-full max-w-4xl min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <Card tilt={false} className="glass-panel p-6 sm:p-8 border border-blue-100 w-full">
                {activeTab === "wave" && <WaveBuilderTab />}
                {activeTab === "gates" && <LogicGatesTab />}
                {activeTab === "graph" && <GraphEditorTab />}
                {activeTab === "galton" && <GaltonBoardTab />}
                {activeTab === "code" && <CodePlaygroundTab />}
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   SUB-TAB 1: HARMOMIC WAVE BUILDER
   ========================================================================== */
function WaveBuilderTab() {
  const [a1, setA1] = useState(0.8);
  const [a3, setA3] = useState(0.0);
  const [a5, setA5] = useState(0.0);
  const { playSound } = useSound();

  // Create SVG path representing y = A1*sin(x) + A3*sin(3x) + A5*sin(5x)
  const wavePath = useMemo(() => {
    let path = "M 0 100";
    const width = 600;
    const amplitudeScale = 70;
    for (let x = 0; x <= width; x++) {
      const radians = (x / width) * Math.PI * 4;
      const yVal =
        a1 * Math.sin(radians) +
        a3 * Math.sin(radians * 3) +
        a5 * Math.sin(radians * 5);

      const screenY = Number((100 - yVal * amplitudeScale).toFixed(2));
      path += ` L ${x} ${screenY}`;
    }
    return path;
  }, [a1, a3, a5]);

  // Determine explanation label based on wave state
  const getExplanation = () => {
    if (a1 > 0.6 && a3 > 0.2 && a5 > 0.1) {
      return {
        title: "Approaching a Square Wave",
        body: "Adding odd harmonics (3rd, 5th, etc.) with decreasing coefficients approximates a square wave. This Fourier Synthesis is the basis of synthesizer audio engines.",
      };
    }
    if (a3 > 0.5 && a1 < 0.3) {
      return {
        title: "Dominant 3rd Harmonic",
        body: "A wave dominated by the 3rd harmonic vibrates at triple the base fundamental frequency, creating a higher pitched harmonic tone in physics.",
      };
    }
    return {
      title: "Pure Fundamental Sine Wave",
      body: "A clean, smooth wave with zero harmonics represents a pure mathematical sine tone, containing only one base frequency component.",
    };
  };

  const exp = getExplanation();

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
      {/* Visual Canvas Block */}
      <div className="md:col-span-7 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-blue-500">Fourier Wave Superposition:</span>
          <Badge variant="primary" className="text-[10px] font-bold">Live Graph</Badge>
        </div>

        <div className="relative h-56 w-full bg-white border border-blue-100 rounded-xl overflow-hidden flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full text-blue-100" fill="none">
            <line x1="0" y1="100" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1" />
            <line x1="300" y1="0" x2="300" y2="100%" stroke="currentColor" strokeWidth="1" />
            {/* Grid gridlines */}
            <line x1="0" y1="50" x2="100%" y2="50" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
            <line x1="0" y1="150" x2="100%" y2="150" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
          </svg>

          <svg className="w-full h-full" viewBox="0 0 600 200" fill="none">
            {/* Superposed Wave Path */}
            <path
              d={wavePath}
              stroke="#6366f1"
              strokeWidth="3"
              className="drop-shadow-[0_0_10px_rgba(99,102,241,0.4)]"
            />
          </svg>
        </div>

        {/* Render Equation */}
        <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 font-mono text-xs text-blue-700 text-center select-all">
          y(x) = {a1.toFixed(2)}·sin(x) + {a3.toFixed(2)}·sin(3x) + {a5.toFixed(2)}·sin(5x)
        </div>
      </div>

      {/* Control Block */}
      <div className="md:col-span-5 flex flex-col gap-5 text-left">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-display font-bold text-slate-900">Wave Coefficients</span>
          <span className="text-xs text-slate-500">Slide controls to adjust the amplitude of individual harmonics</span>
        </div>

        {/* Slider 1 */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-xs text-slate-500">
            <span>Fundamental Amplitude (A₁)</span>
            <span className="font-mono text-blue-500 font-bold">{a1.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="-1.5"
            max="1.5"
            step="0.05"
            value={a1}
            onChange={(e) => {
              setA1(parseFloat(e.target.value));
              playSound("hover");
            }}
            className="range-slider"
          />
        </div>

        {/* Slider 2 */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-xs text-slate-500">
            <span>3rd Harmonic Amplitude (A₃)</span>
            <span className="font-mono text-sky-500 font-bold">{a3.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="-1.5"
            max="1.5"
            step="0.05"
            value={a3}
            onChange={(e) => {
              setA3(parseFloat(e.target.value));
              playSound("hover");
            }}
            className="range-slider"
          />
        </div>

        {/* Slider 3 */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-xs text-slate-500">
            <span>5th Harmonic Amplitude (A₅)</span>
            <span className="font-mono text-cyan-500 font-bold">{a5.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="-1.5"
            max="1.5"
            step="0.05"
            value={a5}
            onChange={(e) => {
              setA5(parseFloat(e.target.value));
              playSound("hover");
            }}
            className="range-slider"
          />
        </div>

        {/* Real-time Dynamic Explanation Panel */}
        <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex gap-3">
          <HelpCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-slate-900">{exp.title}</span>
            <span className="text-[11px] text-slate-500 leading-normal">{exp.body}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   SUB-TAB 2: BOOLEAN LOGIC GATES
   ========================================================================== */
function LogicGatesTab() {
  const [inA, setInA] = useState<0 | 1>(1);
  const [inB, setInB] = useState<0 | 1>(0);
  const [gate, setGate] = useState<"AND" | "OR" | "XOR" | "NAND">("AND");
  const { playSound } = useSound();

  const handleToggleA = () => {
    playSound("click");
    setInA((prev) => (prev === 0 ? 1 : 0));
  };

  const handleToggleB = () => {
    playSound("click");
    setInB((prev) => (prev === 0 ? 1 : 0));
  };

  const getOutput = () => {
    if (gate === "AND") return inA && inB ? 1 : 0;
    if (gate === "OR") return inA || inB ? 1 : 0;
    if (gate === "XOR") return inA !== inB ? 1 : 0;
    if (gate === "NAND") return !(inA && inB) ? 1 : 0;
    return 0;
  };

  const out = getOutput();

  const explainGate = () => {
    const outputString = out ? "True (1)" : "False (0)";
    if (gate === "AND") return `AND requires both inputs to be 1. Current inputs yield: ${outputString}`;
    if (gate === "OR") return `OR requires at least one input to be 1. Current inputs yield: ${outputString}`;
    if (gate === "XOR") return `Exclusive-OR is 1 only when inputs differ. Current inputs yield: ${outputString}`;
    return `NAND is a NOT-AND gate, outputting 0 only when both inputs are 1. Current inputs yield: ${outputString}`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
      {/* Node Interactive Schematic Panel */}
      <div className="md:col-span-7 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-blue-500">Logic Circuit Diagram:</span>
          <Badge variant="primary" className="text-[10px] font-bold">Interactive Nodes</Badge>
        </div>

        <div className="relative h-56 w-full bg-white border border-blue-100 rounded-xl flex items-center justify-around p-6 overflow-hidden">
          {/* SVG connecting paths */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" fill="none">
            {/* Input A Line to Gate */}
            <path
              d="M 120 70 L 220 70"
              stroke={inA ? "#6366f1" : "#1e293b"}
              strokeWidth={inA ? "3" : "2"}
              className="transition-colors duration-300"
            />
            {/* Input B Line to Gate */}
            <path
              d="M 120 150 L 220 150"
              stroke={inB ? "#6366f1" : "#1e293b"}
              strokeWidth={inB ? "3" : "2"}
              className="transition-colors duration-300"
            />
            {/* Gate Output Line to Output Node */}
            <path
              d="M 280 110 L 380 110"
              stroke={out ? "#10b981" : "#1e293b"}
              strokeWidth={out ? "3" : "2"}
              className="transition-colors duration-300"
            />
          </svg>

          {/* Interactive Inputs */}
          <div className="flex flex-col gap-12 z-10">
            <button
              onClick={handleToggleA}
              className={`w-14 h-14 rounded-full flex flex-col items-center justify-center border font-display transition-all ${
                inA
                  ? "bg-blue-50 border-blue-300 text-blue-700 shadow-[0_0_15px_rgba(37,99,235,0.18)]"
                  : "bg-white border-blue-100 text-slate-400"
              }`}
            >
              <span className="text-[10px] font-mono">Input A</span>
              <span className="text-base font-bold">{inA}</span>
            </button>

            <button
              onClick={handleToggleB}
              className={`w-14 h-14 rounded-full flex flex-col items-center justify-center border font-display transition-all ${
                inB
                  ? "bg-blue-50 border-blue-300 text-blue-700 shadow-[0_0_15px_rgba(37,99,235,0.18)]"
                  : "bg-white border-blue-100 text-slate-400"
              }`}
            >
              <span className="text-[10px] font-mono">Input B</span>
              <span className="text-base font-bold">{inB}</span>
            </button>
          </div>

          {/* Gate Box */}
              <div className="w-24 h-24 rounded-2xl glass-panel border border-blue-100 flex flex-col items-center justify-center z-10 shadow-lg">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">GATE</span>
            <span className="text-lg font-bold font-display text-slate-900">{gate}</span>
          </div>

          {/* Output Node */}
          <div className="z-10">
            <div
              className={`w-16 h-16 rounded-full flex flex-col items-center justify-center border font-display transition-all ${
                out
                  ? "bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                  : "bg-white border-blue-100 text-slate-400"
              }`}
            >
              <span className="text-[10px] font-mono">Output</span>
              <span className="text-lg font-bold">{out}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Control Block */}
      <div className="md:col-span-5 flex flex-col gap-6 text-left">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-display font-bold text-slate-900">Boolean Operator</span>
          <span className="text-xs text-slate-500">Select which logic gate to perform on inputs A & B</span>
        </div>

        {/* Gate Selection buttons */}
        <div className="grid grid-cols-2 gap-2">
          {(["AND", "OR", "XOR", "NAND"] as const).map((g) => (
            <button
              key={g}
              onClick={() => {
                setGate(g);
                playSound("click");
              }}
              className={`py-3 rounded-xl border text-xs font-bold font-mono transition-all focus:outline-none ${
                gate === g
                  ? "bg-blue-600 border-blue-500 text-white shadow-md"
                  : "bg-white border-blue-100 text-slate-500 hover:text-slate-900"
              }`}
            >
              {g} Gate
            </button>
          ))}
        </div>

        {/* Explanation */}
        <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex gap-3">
          <HelpCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-slate-900">{gate} Truth Description</span>
            <span className="text-[11px] text-slate-500 leading-normal">{explainGate()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   SUB-TAB 3: GRAPH EQUATION EDITOR
   ========================================================================== */
function GraphEditorTab() {
  const [p0, setP0] = useState({ x: 50, y: 150 });
  const [p1, setP1] = useState({ x: 250, y: 30 });
  const [p2, setP2] = useState({ x: 450, y: 150 });
  
  const [activeNode, setActiveNode] = useState<"p0" | "p1" | "p2" | null>(null);
  const { playSound } = useSound();

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!activeNode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - rect.left, 20), rect.width - 20);
    const y = Math.min(Math.max(e.clientY - rect.top, 20), rect.height - 20);

    if (activeNode === "p0") setP0({ x, y });
    else if (activeNode === "p1") setP1({ x, y });
    else if (activeNode === "p2") setP2({ x, y });
  };

  const handleMouseUp = () => {
    if (activeNode) {
      playSound("click");
      setActiveNode(null);
    }
  };

  const getBézPath = () => {
    return `M ${p0.x} ${p0.y} Q ${p1.x} ${p1.y}, ${p2.x} ${p2.y}`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
      {/* Editor Grid Area */}
      <div className="md:col-span-7 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-blue-500">Quadratic Bézier Editor:</span>
          <Badge variant="primary" className="text-[10px] font-bold">Drag Anchors</Badge>
        </div>

        <div className="relative h-60 w-full bg-white border border-blue-100 rounded-xl overflow-hidden select-none">
          {/* Coordinates grid */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.05)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

          <svg
            className="w-full h-full cursor-crosshair"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {/* Guide Anchor lines */}
            <line x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke="rgba(37,99,235,0.12)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="rgba(37,99,235,0.12)" strokeWidth="1" strokeDasharray="3 3" />

            {/* Bezier curve */}
            <path d={getBézPath()} stroke="#2563eb" strokeWidth="3" fill="none" className="drop-shadow-[0_0_12px_rgba(37,99,235,0.35)]" />

            {/* Anchor Node P0 */}
            <circle
              cx={p0.x}
              cy={p0.y}
              r="8"
              fill="#fbbf24"
              className="cursor-pointer hover:r-10 transition-all"
              onMouseDown={() => {
                playSound("click");
                setActiveNode("p0");
              }}
            />
            {/* Control Node P1 */}
            <circle
              cx={p1.x}
              cy={p1.y}
              r="8"
              fill="#ec4899"
              className="cursor-pointer hover:r-10 transition-all"
              onMouseDown={() => {
                playSound("click");
                setActiveNode("p1");
              }}
            />
            {/* Anchor Node P2 */}
            <circle
              cx={p2.x}
              cy={p2.y}
              r="8"
              fill="#fbbf24"
              className="cursor-pointer hover:r-10 transition-all"
              onMouseDown={() => {
                playSound("click");
                setActiveNode("p2");
              }}
            />
          </svg>
        </div>
      </div>

      {/* Explanation Side */}
      <div className="md:col-span-5 flex flex-col gap-5 text-left">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-display font-bold text-slate-900">Bézier Splines</span>
          <span className="text-xs text-slate-500">Drag the blue end anchors or cyan control node to reshape the polynomial curve</span>
        </div>

        {/* Coordinate Display */}
        <div className="grid grid-cols-3 gap-2 font-mono text-[10px] text-slate-500">
          <div className="bg-blue-50 p-2 rounded border border-blue-100">
            <span className="text-[9px] block text-blue-600 font-bold">Start (P₀)</span>
            X: {p0.x.toFixed(0)}, Y: {(200 - p0.y).toFixed(0)}
          </div>
          <div className="bg-blue-50 p-2 rounded border border-blue-100">
            <span className="text-[9px] block text-sky-500 font-bold">Control (P₁)</span>
            X: {p1.x.toFixed(0)}, Y: {(200 - p1.y).toFixed(0)}
          </div>
          <div className="bg-blue-50 p-2 rounded border border-blue-100">
            <span className="text-[9px] block text-blue-600 font-bold">End (P₂)</span>
            X: {p2.x.toFixed(0)}, Y: {(200 - p2.y).toFixed(0)}
          </div>
        </div>

        {/* Mathematical Formulas Panel */}
        <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex gap-3">
          <HelpCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-slate-900">Interpolation Equation</span>
            <span className="text-[10px] font-mono text-blue-500 leading-normal">
              B(t) = (1-t)²P₀ + 2(1-t)tP₁ + t²P₂
            </span>
            <span className="text-[11px] text-slate-500 leading-normal mt-1">
              Bézier curves interpolate between points smoothly, used in typography vector renderers and design applications (pen tool).
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   SUB-TAB 4: GALTON BOARD PROBABILITY
   ========================================================================== */
interface Ball {
  id: number;
  x: number;
  y: number;
  level: number;
  path: number[]; // Sequence of left (-1) or right (+1) choices
}

function GaltonBoardTab() {
  const [balls, setBalls] = useState<Ball[]>([]);
  const [bins, setBins] = useState<number[]>(new Array(6).fill(0));
  const { playSound } = useSound();

  const handleDropBall = () => {
    playSound("click");
    
    // Choose path of 5 bounces (results in 6 possible end bins: 0 to 5)
    const bounceHistory: number[] = [];
    let currentBin = 0;
    for (let i = 0; i < 5; i++) {
      const right = Math.random() > 0.5;
      bounceHistory.push(right ? 1 : -1);
      if (right) currentBin++;
    }

    const newBall: Ball = {
      id: Date.now() + Math.random(),
      x: 180, // Center coordinate x of Galton peg tree
      y: 20,
      level: 0,
      path: bounceHistory,
    };

    setBalls((prev) => [...prev, newBall]);
  };

  // Run the tick-based physics frame for moving balls
  useEffect(() => {
    const timer = setInterval(() => {
      setBalls((prevBalls) => {
        const nextBalls: Ball[] = [];
        
        prevBalls.forEach((ball) => {
          if (ball.level >= 5) {
            // Ball reached bottom bin. Add to final tally and remove ball from render list
            const finalBinIndex = ball.path.filter((choice) => choice === 1).length;
            setBins((prevBins) => {
              const copy = [...prevBins];
              copy[finalBinIndex] = Math.min(copy[finalBinIndex] + 1, 10); // cap height to avoid layout overflow
              return copy;
            });
            playSound("success");
            return;
          }

          // Move down to next peg layer
          const direction = ball.path[ball.level];
          const nextLevel = ball.level + 1;
          // Calculate next x position: current peg + bounce delta (e.g. 24px bounce step size)
          const nextX = ball.x + direction * 15;
          const nextY = 20 + nextLevel * 25;

          nextBalls.push({
            ...ball,
            x: nextX,
            y: nextY,
            level: nextLevel,
          });
        });

        return nextBalls;
      });
    }, 120);

    return () => clearInterval(timer);
  }, [playSound]);

  const handleReset = () => {
    playSound("click");
    setBalls([]);
    setBins(new Array(6).fill(0));
  };

  // Render pegs coordinates for visual schematic overlay
  // Level 0: 1 peg, Level 1: 2 pegs, ..., Level 4: 5 pegs
  const pegRows = [
    [180],
    [165, 195],
    [150, 180, 210],
    [135, 165, 195, 225],
    [120, 150, 180, 210, 240],
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
      {/* Board visual rendering */}
      <div className="md:col-span-7 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-blue-500">Galton Board Board View:</span>
          <Badge variant="primary" className="text-[10px] font-bold">Physics Animation</Badge>
        </div>

        <div className="relative h-64 w-full bg-white border border-blue-100 rounded-xl overflow-hidden flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 360 250" fill="none">
            {/* Draw Pegs */}
            {pegRows.map((row, level) =>
              row.map((pegX, i) => (
                <circle
                  key={`${level}-${i}`}
                  cx={pegX}
                  cy={30 + level * 25}
                  r="3.5"
                  fill="#93c5fd"
                />
              ))
            )}

            {/* Draw Divider bins at bottom */}
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const xPos = 110 + i * 20;
              return (
                <line
                  key={i}
                  x1={xPos}
                  y1={160}
                  x2={xPos}
                  y2={230}
                  stroke="rgba(37,99,235,0.15)"
                  strokeWidth="1.5"
                />
              );
            })}

            {/* Draw current bin fill heights */}
            {bins.map((val, binIdx) => {
              const xPos = 112 + binIdx * 20;
              const fillHeight = val * 6; // 6px per ball
              return (
                <rect
                  key={binIdx}
                  x={xPos}
                  y={230 - fillHeight}
                  width="16"
                  height={fillHeight}
                  fill="#3b82f6"
                  rx="2"
                  className="transition-all duration-300"
                />
              );
            })}

            {/* Draw moving balls */}
            {balls.map((ball) => (
              <circle
                key={ball.id}
                cx={ball.x}
                cy={ball.y}
                r="4.5"
                fill="#0ea5e9"
                className="transition-all duration-100 ease-linear shadow-sm"
              />
            ))}
          </svg>
        </div>
      </div>

      {/* Control Block */}
      <div className="md:col-span-5 flex flex-col gap-6 text-left">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-display font-bold text-slate-900">Central Limit Theorem</span>
          <span className="text-xs text-slate-500">Drop balls through the peg grids to see them stack into a normal bell distribution bin shape</span>
        </div>

        <div className="flex gap-3">
          <Button variant="primary" onClick={handleDropBall} className="flex-1 justify-center">
            Drop Ball
          </Button>
          <Button variant="outline" onClick={handleReset}>
            Reset
          </Button>
        </div>

        {/* Statistics histogram summary */}
        <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex gap-3">
          <HelpCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-slate-900">Bin Tallies (Left to Right)</span>
            <div className="flex gap-2.5 font-mono text-xs text-blue-600 font-bold mt-1">
              {bins.map((val, idx) => (
                <span key={idx} className="bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100">
                  {val}
                </span>
              ))}
            </div>
            <span className="text-[11px] text-slate-500 leading-normal mt-1.5">
              Each bounce is a binomial choice (left/right). Accumulating choices converges to a Gaussian normal curve.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   SUB-TAB 5: TACTILE CODE PLAYGROUND
   ========================================================================== */
function CodePlaygroundTab() {
  const [blurVal, setBlurVal] = useState(12);
  const [borderVal, setBorderVal] = useState(1);
  const [radiusVal, setRadiusVal] = useState(16);
  const { playSound } = useSound();

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
      {/* Visual Sandbox Component rendering */}
      <div className="md:col-span-7 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-blue-500">Glassmorphism Render View:</span>
          <Badge variant="primary" className="text-[10px] font-bold">Dynamic CSS</Badge>
        </div>

        {/* Target wrapper panel containing abstract gradients behind target card */}
        <div className="relative h-56 w-full bg-white border border-blue-100 rounded-xl flex items-center justify-center overflow-hidden">
          {/* Animated decorative shapes */}
          <div className="absolute top-[15%] left-[25%] w-24 h-24 rounded-full bg-blue-500/20 animate-pulse-slow" />
          <div className="absolute bottom-[20%] right-[30%] w-32 h-32 rounded-full bg-sky-500/15 animate-pulse-slow" style={{ animationDelay: "1s" }} />

          {/* Dynamic styled CSS card */}
          <div
            style={{
              backdropFilter: `blur(${blurVal}px)`,
              WebkitBackdropFilter: `blur(${blurVal}px)`,
              borderWidth: `${borderVal}px`,
              borderRadius: `${radiusVal}px`,
            }}
            className="w-64 h-36 border-blue-100 bg-white flex flex-col p-4 text-left justify-between shadow-2xl relative z-10 transition-all duration-200"
          >
            <div>
              <span className="text-[9px] font-mono text-blue-500 font-bold uppercase tracking-wider">Interface Sandbox</span>
              <span className="text-sm font-bold text-slate-900 block mt-1 font-display">Custom glass panel</span>
            </div>
            <div className="flex items-center justify-between border-t border-blue-100 pt-2.5">
              <span className="text-[9px] text-slate-500">backdrop-blur:</span>
              <code className="text-[9px] font-mono text-sky-500">{blurVal}px</code>
            </div>
          </div>
        </div>
      </div>

      {/* Control sliders */}
      <div className="md:col-span-5 flex flex-col gap-5 text-left">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-display font-bold text-slate-900">Style Playground</span>
          <span className="text-xs text-slate-500">Edit design token values to inspect glass stylesheet properties dynamically</span>
        </div>

        {/* Blur slider */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-xs text-slate-500">
            <span>Backdrop Blur (px)</span>
            <span className="font-mono text-blue-500 font-bold">{blurVal}px</span>
          </div>
          <input
            type="range"
            min="0"
            max="24"
            step="1"
            value={blurVal}
            onChange={(e) => {
              setBlurVal(parseInt(e.target.value));
              playSound("hover");
            }}
            className="range-slider"
          />
        </div>

        {/* Border slider */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-xs text-slate-500">
            <span>Border Width (px)</span>
            <span className="font-mono text-sky-500 font-bold">{borderVal}px</span>
          </div>
          <input
            type="range"
            min="0"
            max="4"
            step="1"
            value={borderVal}
            onChange={(e) => {
              setBorderVal(parseInt(e.target.value));
              playSound("hover");
            }}
            className="range-slider"
          />
        </div>

        {/* Corner Radius slider */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-xs text-slate-500">
            <span>Corner Radius (px)</span>
            <span className="font-mono text-cyan-500 font-bold">{radiusVal}px</span>
          </div>
          <input
            type="range"
            min="0"
            max="32"
            step="2"
            value={radiusVal}
            onChange={(e) => {
              setRadiusVal(parseInt(e.target.value));
              playSound("hover");
            }}
            className="range-slider"
          />
        </div>
      </div>
    </div>
  );
}
