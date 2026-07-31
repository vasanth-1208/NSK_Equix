"use client";

import React from "react";
import { Container } from "../../../components/layout/Container";
import { Grid } from "../../../components/layout/Grid";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { Card } from "../../../components/ui/Card";
import { Badge } from "../../../components/ui/Badge";
import { Network, Activity, Volume2, Cpu, Zap, Eye } from "lucide-react";

export function Features() {
  const list = [
    {
      title: "Tactile Math Workspaces",
      description: "Directly grab coordinates, edit parameters, and watch graphs shape themselves. Transition from rote formula manipulation to active tactile understanding.",
      icon: <Network className="w-6 h-6 text-blue-500" />,
      glow: "indigo" as const,
    },
    {
      title: "Real-Time Wave Synthesis",
      description: "Synthesize sound harmonics visually using Fourier sums. Inspect constructively building peaks and valleys with responsive sliders.",
      icon: <Activity className="w-6 h-6 text-sky-500" />,
      glow: "emerald" as const,
    },
    {
      title: "WebGL 3D Orbit Universe",
      description: "Fly through coordinates in a 3D gravity matrix. Our WebGL scene is isolated and lazy-loaded to preserve immediate initial page loads.",
      icon: <Eye className="w-6 h-6 text-cyan-500" />,
      glow: "pink" as const,
    },
    {
      title: "Zustand State Engines",
      description: "Your configurations, sandbox values, and preferences are synchronized globally without duplicate rendering, utilizing lightweight state nodes.",
      icon: <Cpu className="w-6 h-6 text-blue-600" />,
      glow: "indigo" as const,
    },
    {
      title: "Micro-Auditory Synthesizer",
      description: "Haptic browser click and hover sounds synthesized directly via Web Audio. OBJ-free loading and immediate mute toggle controls.",
      icon: <Volume2 className="w-6 h-6 text-sky-500" />,
      glow: "pink" as const,
    },
    {
      title: "Accessibility AA Built-In",
      description: "Full keyboard focus traps, aria controls, page skip links, and media checks that disable motions if prefers-reduced-motion is active.",
      icon: <Zap className="w-6 h-6 text-blue-500" />,
      glow: "emerald" as const,
    },
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden bg-white border-t border-b border-blue-100">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[30%] right-[-10%] w-[350px] h-[350px] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-4">
          <Badge variant="primary" className="px-3 py-1">
            Engineered Capabilities
          </Badge>
          <Heading level={2} variant="primary" className="font-extrabold">
            Crafted for Deeper Intuition
          </Heading>
          <Text variant="lead">
            EquiX provides robust tools and interactive environments built to make difficult STEM subjects readable.
          </Text>
        </div>

        {/* Feature Grid */}
        <Grid cols={1} colsMd={2} colsLg={3} gap="lg" className="w-full">
          {list.map((item, i) => (
            <Card
              key={i}
              glowColor={item.glow}
              tilt
              className="group border border-blue-100 p-6 hover:-translate-y-1 transition-all duration-300 bg-white relative shadow-sm"
            >
              <div className="flex flex-col gap-4 text-left">
                {/* Icon wrapper */}
                <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 w-fit group-hover:scale-105 transition-all">
                  {item.icon}
                </div>
                {/* Title & description */}
                <Heading level={3} className="text-lg font-bold">
                  {item.title}
                </Heading>
                <Text>{item.description}</Text>
              </div>
            </Card>
          ))}
        </Grid>
      </Container>
    </section>
  );
}
