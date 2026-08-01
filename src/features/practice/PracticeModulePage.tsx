"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AppFrame } from "../app-shell/AppFrame";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Heading } from "../../components/ui/Heading";
import { Text } from "../../components/ui/Text";
import { cn } from "../../lib/utils";
import { practiceLabs, type PracticeLabKey } from "./practice-module-data";

export function PracticeModulePage({ slug }: { slug: PracticeLabKey }) {
  const module = practiceLabs[slug];
  const Icon = module.icon;

  return (
    <AppFrame>
      <div className="space-y-6 pb-12">
        <Link
          href="/practice"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-brand-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to practice
        </Link>

        <section className="rounded-[18px] border border-blue-100 bg-white p-6 shadow-sm sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="rounded-full border-blue-100 bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-700"
            >
              Practice Lab
            </Badge>
            <Badge
              variant="outline"
              className="rounded-full border-blue-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500"
            >
              {module.difficulty}
            </Badge>
            <Badge
              variant="outline"
              className="rounded-full border-blue-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500"
            >
              {module.time}
            </Badge>
          </div>

          <div className="mt-5 grid gap-6 lg:grid-cols-[1.3fr_0.9fr] lg:items-start">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-brand-600 shadow-sm">
                  <Icon className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">{module.label}</p>
                  <Heading level={1} className="text-3xl font-black tracking-[-0.04em] text-slate-900 sm:text-4xl">
                    {module.title}
                  </Heading>
                </div>
              </div>

              <Text variant="body" className="max-w-2xl text-[16px] leading-7 text-slate-600">
                {module.description}
              </Text>
              <Text variant="body" className="max-w-2xl text-sm leading-6 text-slate-500">
                {module.details}
              </Text>

              <div className="flex flex-wrap gap-2 pt-1">
                {module.features.map((feature) => (
                  <span
                    key={feature}
                    className="rounded-full border border-blue-100 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button variant="primary" className="rounded-full px-5" glow={false}>
                  Open Lab
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Link
                  href="/practice"
                  className={cn(
                    "inline-flex items-center justify-center rounded-full border border-blue-100 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-brand-700"
                  )}
                >
                  Back to practice
                </Link>
              </div>
            </div>

            <div className="rounded-[18px] border border-blue-100 bg-slate-50 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-700">What you can do</p>
              <div className="mt-4 space-y-3">
                {module.examples.map((example, index) => (
                  <div
                    key={example}
                    className="flex items-center justify-between rounded-2xl border border-blue-100 bg-white px-4 py-3 shadow-sm"
                  >
                    <span className="text-sm font-semibold text-slate-800">{example}</span>
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </AppFrame>
  );
}
