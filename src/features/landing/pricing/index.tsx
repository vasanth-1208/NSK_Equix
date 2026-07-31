"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Container } from "../../../components/layout/Container";
import { Grid } from "../../../components/layout/Grid";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { Card } from "../../../components/ui/Card";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { useSound } from "../../../providers/SoundProvider";
import { Check } from "lucide-react";

export function Pricing() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const router = useRouter();
  const { playSound } = useSound();

  const handleBillingToggle = () => {
    playSound("toggle");
    setBilling((prev) => (prev === "monthly" ? "yearly" : "monthly"));
  };

  const plans = [
    {
      name: "Explorer",
      description: "Ideal for individual self-learners starting out with active visual math.",
      priceMonthly: 0,
      priceYearly: 0,
      features: [
        "Access to Wave Sandbox & Logic Gates",
        "Linear spline graphing editors",
        "Community forum study rooms",
        "Up to 2 active workspaces",
      ],
      cta: "Start Learning Free",
      variant: "outline" as const,
      glow: "none" as const,
      popular: false,
    },
    {
      name: "Scholar Pro",
      description: "For active students and educators wanting complete mathematical tools.",
      priceMonthly: 19,
      priceYearly: 12,
      features: [
        "Everything in Free, plus:",
        "All 5+ Interactive Demo sandboxes",
        "Galton Board probability tallies",
        "Infinite node canvas layers",
        "Offline KaTeX rendering templates",
        "Priority instructor support",
      ],
      cta: "Get Scholar Pro",
      variant: "primary" as const,
      glow: "indigo" as const,
      popular: true,
    },
    {
      name: "Academy Team",
      description: "Complete class licenses for departments and schools with student tracking.",
      priceMonthly: 49,
      priceYearly: 39,
      features: [
        "Everything in Scholar Pro, plus:",
        "Unlimited classrooms & students",
        "Student progress diagnostics",
        "SSO & administrative tools",
        "Custom curricula creation portals",
        "Dedicated account engineering",
      ],
      cta: "Contact Academy Sales",
      variant: "outline" as const,
      glow: "none" as const,
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-gradient-to-b from-white to-blue-50 border-t border-b border-blue-100">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-[10%] left-[-10%] w-[350px] h-[350px] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col items-center gap-4">
          <Badge variant="primary" className="px-3 py-1">
            Subscription Tiers
          </Badge>
          <Heading level={2} variant="primary" className="font-extrabold">
            Honest, Value-Driven Pricing
          </Heading>
          <Text variant="lead">
            Select a learning structure that matches your current active study timeline. Save up to 35% with yearly plans.
          </Text>

          {/* Billing Cycle Toggle */}
          <div className="flex items-center gap-3 mt-6 p-1 bg-blue-50 border border-blue-100 rounded-xl w-fit">
            <button
              onClick={() => {
                if (billing !== "monthly") handleBillingToggle();
              }}
              className={`px-4 py-2 rounded-lg text-xs font-semibold font-display transition-all focus:outline-none ${
                billing === "monthly"
                  ? "bg-white text-blue-700 shadow-md"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Monthly billing
            </button>
            <button
              onClick={() => {
                if (billing !== "yearly") handleBillingToggle();
              }}
              className={`px-4 py-2 rounded-lg text-xs font-semibold font-display transition-all focus:outline-none flex items-center gap-1.5 ${
                billing === "yearly"
                  ? "bg-white text-blue-700 shadow-md"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <span>Yearly billing</span>
                <span className="bg-sky-500/10 text-sky-600 border border-sky-500/20 px-1.5 py-0.5 rounded text-[9px] font-bold">
                Save 35%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <Grid cols={1} colsMd={2} colsLg={3} gap="lg" className="items-stretch">
          {plans.map((plan, i) => {
            const price = billing === "monthly" ? plan.priceMonthly : plan.priceYearly;
            return (
              <Card
                key={i}
                glowColor={plan.glow}
                tilt={false}
                className={`flex flex-col justify-between border p-8 bg-white relative shadow-sm ${
                  plan.popular ? "border-blue-500/40 ring-1 ring-blue-500/20" : "border-blue-100"
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <Badge variant="accent" className="absolute top-4 right-4 text-[9px] py-0.5 font-bold uppercase tracking-widest">
                    Most Popular
                  </Badge>
                )}

                <div className="text-left flex flex-col gap-6">
                  {/* Plan Name */}
                  <div>
                    <span className="text-xs font-mono text-blue-500 font-bold uppercase tracking-widest">
                      {plan.name}
                    </span>
                    <Heading level={3} className="text-2xl font-bold mt-1.5">
                      {plan.name}
                    </Heading>
                    <Text className="mt-2 text-xs leading-normal">{plan.description}</Text>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-slate-900 font-display">
                      ${price}
                    </span>
                      <span className="text-xs text-slate-500 font-sans">
                      / month {billing === "yearly" && "billed annually"}
                    </span>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="flex flex-col gap-3 border-t border-blue-100 pt-6">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-xs text-slate-600 leading-normal">
                        <Check className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-blue-100">
                  <Button
                    variant={plan.variant}
                    isMagnetic={plan.popular}
                    glow={plan.popular}
                    className="w-full justify-center text-xs py-3"
                    onClick={() => router.push(plan.popular ? "/signup" : "/dashboard")}
                  >
                    {plan.cta}
                  </Button>
                </div>
              </Card>
            );
          })}
        </Grid>
      </Container>
    </section>
  );
}
