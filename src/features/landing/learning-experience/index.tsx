"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Container } from "../../../components/layout/Container";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { Card } from "../../../components/ui/Card";
import { Badge } from "../../../components/ui/Badge";
import { Compass, Sparkles, Trophy } from "lucide-react";

export function LearningExperience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  
  // Track scroll position inside this specific component viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  // Animate SVG path offset (0 is fully drawn, 1000 is fully hidden)
  const drawLength = useTransform(scrollYProgress, [0.1, 0.9], [600, 0]);

  const steps = [
    {
      id: "step-1",
      number: "01",
      title: "Interactive Probe",
      description: "Instead of staring at a static textbook, drag nodes and sliders. EquiX simulates mathematical functions instantly, building direct visual intuition.",
      icon: <Compass className="w-6 h-6 text-blue-500" />,
      align: "left",
      glow: "indigo" as const,
    },
    {
      id: "step-2",
      number: "02",
      title: "Visual Synthesis",
      description: "Witness waveforms merge, equations graph, and probability distributions stack in real-time. Watch abstract notation transform into tactile fluid animations.",
      icon: <Sparkles className="w-6 h-6 text-sky-500" />,
      align: "right",
      glow: "emerald" as const,
    },
    {
      id: "step-3",
      number: "03",
      title: "SaaS Mastery",
      description: "Solve micro-puzzles, wire logic gates, and write coding parameters in our playground. Earn badges as you solidify your active learning process.",
      icon: <Trophy className="w-6 h-6 text-cyan-500" />,
      align: "left",
      glow: "pink" as const,
    },
  ];

  return (
    <section
      id="learning-path"
      ref={containerRef}
      className="py-24 relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:32px_32px] opacity-50 pointer-events-none" />

      <Container className="flex flex-col items-center">
        {/* Header */}
        <div className="text-center max-w-3xl mb-20 flex flex-col items-center gap-4">
          <Badge variant="primary" className="px-3 py-1">
            Active Workflow
          </Badge>
          <Heading level={2} variant="primary" className="font-extrabold">
            How EquiX Works
          </Heading>
          <Text variant="lead">
            An engineered learning lifecycle designed to build mathematical intuition through direct tactile interactions.
          </Text>
        </div>

        {/* Steps grid */}
        <div className="relative w-full max-w-4xl flex flex-col gap-16 md:gap-24">
          {/* Animated Connecting SVG Path (Desktop ONLY) */}
          <div className="absolute left-[50%] translate-x-[-50%] top-12 bottom-12 w-1 hidden md:block pointer-events-none z-0">
            {/* Background trace line */}
            <svg className="w-1 h-full min-h-[500px]" fill="none" preserveAspectRatio="none">
                <line x1="2" y1="0" x2="2" y2="100%" stroke="rgba(37, 99, 235, 0.12)" strokeWidth="4" />
            </svg>
            {/* Scroll-animated drawing trace line */}
            <svg
              className="absolute inset-0 w-1 h-full min-h-[500px]"
              fill="none"
              preserveAspectRatio="none"
            >
              <motion.line
                x1="2"
                y1="0"
                x2="2"
                y2="100%"
                stroke="#2563eb"
                strokeWidth="4"
                strokeDasharray="600"
                style={{
                  strokeDashoffset: drawLength,
                  filter: "drop-shadow(0 0 8px rgba(37, 99, 235, 0.35))",
                }}
              />
            </svg>
          </div>

          {/* Individual steps */}
          {steps.map((step, idx) => {
            const isLeft = step.align === "left";
            return (
              <div
                key={step.id}
                className={`flex flex-col md:flex-row items-center w-full relative z-10 ${
                  isLeft ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* Node peg in center axis */}
                <div className="absolute left-[50%] translate-x-[-50%] w-6 h-6 rounded-full bg-white border-4 border-blue-500 hidden md:flex items-center justify-center shadow-[0_0_10px_rgba(37,99,235,0.35)]" />

                {/* Card block */}
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ type: "spring", stiffness: 80, damping: 15 }}
                  className="w-full md:w-[45%]"
                >
                  <Card
                    glowColor={step.glow}
                    tilt
                    className="p-6 md:p-8 bg-white border border-blue-100 relative shadow-sm"
                  >
                    <div className="flex flex-col gap-4 text-left">
                      <div className="flex items-center justify-between">
                        <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 shrink-0">
                          {step.icon}
                        </div>
                        <span className="font-display font-black text-3xl text-blue-200/80">
                          {step.number}
                        </span>
                      </div>

                      <div className="flex flex-col gap-2">
                        <Heading level={3} className="text-xl font-bold">
                          {step.title}
                        </Heading>
                        <Text>{step.description}</Text>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
