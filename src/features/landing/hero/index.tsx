"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "../../../components/ui/Button";
import { Container } from "../../../components/layout/Container";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { Card } from "../../../components/ui/Card";
import { Badge } from "../../../components/ui/Badge";
import { ArrowRight, Sparkles, Trophy, Users } from "lucide-react";
import {
  heroContainer,
  heroText,
  heroCanvasFade,
  heroCardFade,
} from "../../../motion/variants/hero";

// Lazy-load the WebGL Canvas engine (disabled during SSR to keep FCP < 1.0s)
const Scene = dynamic(() => import("../../../canvas/Scene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-white animate-pulse" />,
});

export function Hero() {
  const router = useRouter();

  const handleScrollToDemo = () => {
    const el = document.getElementById("interactive-demo");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center pt-24 overflow-hidden bg-gradient-to-b from-white via-blue-50/60 to-white"
    >
      {/* 1. Animated Living Background Layers (Blobs, Grids) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Glowing Orb 1 */}
        <div className="absolute top-[10%] left-[20%] w-[350px] h-[350px] rounded-full bg-blue-500/10 blur-[100px] animate-pulse-slow" />
        {/* Glowing Orb 2 */}
        <div className="absolute bottom-[20%] right-[10%] w-[450px] h-[450px] rounded-full bg-sky-500/8 blur-[120px] animate-pulse-slow" style={{ animationDelay: "2s" }} />
        {/* Star Grid overlay texture using standard CSS grid dots */}
        <div className="absolute inset-0 bg-[radial-gradient(#3b82f610_1px,transparent_1px)] [background-size:24px_24px] opacity-70" />
      </div>

      {/* 2. WebGL Canvas Engine (Lazy-Loaded Particles & Grid) */}
      <motion.div
        variants={heroCanvasFade}
        initial="hidden"
        animate="visible"
        className="absolute inset-0 z-0"
      >
        <Scene />
      </motion.div>

      {/* 3. Hero Copy & Floating Glass Card Layout */}
      <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-12">
        {/* Left Side: Staggered Copy Block */}
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start text-left gap-6"
        >
          <motion.div variants={heroText}>
            <Badge variant="primary" className="flex items-center gap-1.5 py-1 px-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Next-Gen Tactile Mathematics</span>
            </Badge>
          </motion.div>

          <motion.div variants={heroText}>
            <Heading level={1} variant="secondary" className="max-w-2xl font-extrabold tracking-tight">
              Understand Math, Don't Just Memorize.
            </Heading>
          </motion.div>

          <motion.div variants={heroText}>
            <Text variant="lead" className="max-w-xl">
              EquiX transforms abstract equations into interactive, tactile simulations. 
              Drag points, synthesize waveforms, and watch formulas adapt in real-time.
            </Text>
          </motion.div>

          <motion.div variants={heroText} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Button
              variant="primary"
              size="lg"
              isMagnetic
              glow
              onClick={handleScrollToDemo}
              className="w-full sm:w-auto group"
            >
              <span>Explore Interactive Demos</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => router.push("/dashboard")}
            >
              View Curriculums
            </Button>
          </motion.div>

          {/* Social Proof Trust Badges */}
          <motion.div
            variants={heroText}
            className="flex flex-wrap items-center gap-6 mt-4 pt-6 border-t border-blue-100 w-full"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border border-blue-100 bg-blue-50 flex items-center justify-center text-[10px] font-bold text-blue-700"
                  >
                    U{i}
                  </div>
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-blue-500" />
                  <span className="text-xs font-bold text-slate-900">45,000+ Students</span>
                </div>
                <span className="text-[10px] text-slate-500">Learning mathematical concepts actively</span>
              </div>
            </div>

            <div className="h-6 w-px bg-blue-100" />

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-sky-500/10 flex items-center justify-center">
                <Trophy className="w-4 h-4 text-sky-500" />
              </div>
              <div className="text-left">
                <span className="text-xs font-bold text-slate-900 block">Award-Winning UI/UX</span>
                <span className="text-[10px] text-slate-500">EdTech Innovation Excellence 2026</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Interactive Floating Glass Card Visualizer */}
        <motion.div
          variants={heroCardFade}
          initial="hidden"
          animate="visible"
          className="lg:col-span-5 relative flex justify-center items-center"
        >
          {/* Decorative glowing backdrops */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-sky-400/5 blur-2xl pointer-events-none rounded-3xl" />
          
          <Card
            glowColor="indigo"
            tilt={false}
            className="w-full max-w-[420px] glass-panel p-6 border border-blue-100 relative z-10"
          >
            {/* Wave graphing simulation (animated SVG) */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-blue-100 pb-3">
                <span className="text-xs font-mono text-blue-500">Trigonometric Sandbox v1.4</span>
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                </div>
              </div>

              <div className="relative h-44 w-full bg-white rounded-xl overflow-hidden border border-blue-100 flex items-center justify-center">
                {/* SVG coordinate axis grid lines */}
                <svg className="absolute inset-0 w-full h-full text-blue-100" fill="none">
                  <line x1="0" y1="88" x2="100%" y2="88" stroke="currentColor" strokeWidth="1" />
                  <line x1="180" y1="0" x2="180" y2="100%" stroke="currentColor" strokeWidth="1" />
                  <circle cx="180" cy="88" r="4" fill="rgba(59,130,246,0.2)" stroke="#2563eb" strokeWidth="1.5" />
                </svg>

                {/* Plotting Sine and Cosine waves */}
                <motion.svg
                  className="w-full h-full"
                  viewBox="0 0 360 176"
                  fill="none"
                >
                  {/* Sine wave pathway */}
                  <motion.path
                    d="M 0 88 Q 45 10, 90 88 T 180 88 T 270 88 T 360 88"
                    stroke="#2563eb"
                    strokeWidth="2.5"
                    animate={{
                      d: [
                        "M 0 88 Q 45 10, 90 88 T 180 88 T 270 88 T 360 88",
                        "M 0 88 Q 45 166, 90 88 T 180 88 T 270 88 T 360 88",
                        "M 0 88 Q 45 10, 90 88 T 180 88 T 270 88 T 360 88",
                      ],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 4,
                      ease: "easeInOut",
                    }}
                  />
                  {/* Cosine wave pathway */}
                  <motion.path
                    d="M 0 30 Q 90 150, 180 30 T 360 30"
                    stroke="#0ea5e9"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    animate={{
                      d: [
                        "M 0 30 Q 90 150, 180 30 T 360 30",
                        "M 0 150 Q 90 30, 180 150 T 360 150",
                        "M 0 30 Q 90 150, 180 30 T 360 30",
                      ],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 4,
                      ease: "easeInOut",
                    }}
                  />
                </motion.svg>
              </div>

              {/* Slider widgets */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Amplitude (a)</span>
                    <span className="font-mono text-blue-500 font-bold">1.24 rad</span>
                  </div>
                  <div className="h-1.5 w-full bg-blue-50 rounded-full overflow-hidden border border-blue-100 relative">
                    <motion.div
                      animate={{ left: ["20%", "75%", "20%"] }}
                      transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                      className="absolute top-0 bottom-0 w-2.5 bg-blue-500 rounded-full"
                    />
                    <div className="absolute top-0 bottom-0 left-0 right-[40%] bg-blue-500/20" />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Frequency (f)</span>
                    <span className="font-mono text-sky-500 font-bold">2.40 Hz</span>
                  </div>
                  <div className="h-1.5 w-full bg-blue-50 rounded-full overflow-hidden border border-blue-100 relative">
                    <motion.div
                      animate={{ left: ["60%", "30%", "60%"] }}
                      transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                      className="absolute top-0 bottom-0 w-2.5 bg-sky-500 rounded-full"
                    />
                    <div className="absolute top-0 bottom-0 left-0 right-[50%] bg-sky-500/20" />
                  </div>
                </div>
              </div>

              {/* Text indicator */}
              <div className="border-t border-blue-100 pt-3 mt-1 flex justify-between items-center">
                <span className="text-[11px] text-slate-500">Wave Superposition:</span>
                <Badge variant="secondary" className="font-mono text-[9px] font-bold">
                  Constructive
                </Badge>
              </div>
            </div>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}
