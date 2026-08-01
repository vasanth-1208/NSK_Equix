"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { Glass } from "../../../components/ui/Glass";
import { PracticeWorkspaceShell } from "./PracticeWorkspaceShell";

type LabSection = {
  title: string;
  items: string[];
};

type PracticeStaticLabPageProps = {
  title: string;
  subtitle: string;
  category: string;
  difficulty: string;
  time: string;
  objective: string;
  leftSections: LabSection[];
  rightSections: LabSection[];
  statusItems: Array<{ label: string; value: string }>;
};

export function PracticeStaticLabPage({
  title,
  subtitle,
  category,
  difficulty,
  time,
  objective,
  leftSections,
  rightSections,
  statusItems,
}: PracticeStaticLabPageProps) {
  return (
    <PracticeWorkspaceShell
      title={title}
      subtitle={subtitle}
      category={category}
      difficulty={difficulty}
      time={time}
      leftTitle="Tools"
      rightTitle="Hints"
      statusItems={statusItems}
      leftContent={
        <div className="space-y-4">
          <div className="rounded-2xl border border-blue-100 bg-white p-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Objective</p>
            <p className="mt-2 text-sm leading-6 text-slate-700">{objective}</p>
          </div>

          {leftSections.map((section) => (
            <div key={section.title} className="rounded-2xl border border-blue-100 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{section.title}</p>
              <div className="mt-3 space-y-2">
                {section.items.map((item) => (
                  <div key={item} className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-brand-700" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}

          <Button variant="outline" className="justify-center rounded-full">
            Undo / Reset
          </Button>
        </div>
      }
      mainContent={
        <Glass intensity="light" borderIntensity="low" className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-700">Interactive workspace</p>
              <p className="mt-1 text-sm text-slate-500">This is the dedicated lab surface for the module.</p>
            </div>
            <Badge
              variant="outline"
              className="rounded-full border-blue-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500"
            >
              Ready
            </Badge>
          </div>

          <div className="mt-4 rounded-[18px] border border-blue-100 bg-white p-5 shadow-sm">
            <div className="space-y-3">
              <div className="rounded-2xl border border-blue-100 bg-slate-50 px-4 py-3">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Main canvas</p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  Replace this canvas with the interactive controls, editor, graph, or plane for the lab.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {["Smooth motion", "Keyboard ready", "Accessible focus"].map((label) => (
                  <div key={label} className="rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm font-semibold text-slate-700">
                    {label}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Button variant="primary" className="rounded-full px-5" glow={false}>
                Start
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="rounded-full px-5">
                Save progress
              </Button>
            </div>
          </div>
        </Glass>
      }
      rightContent={
        <div className="space-y-4">
          {rightSections.map((section) => (
            <div key={section.title} className="rounded-2xl border border-blue-100 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{section.title}</p>
              <div className="mt-3 space-y-2 text-sm text-slate-700">
                {section.items.map((item) => (
                  <div key={item} className="rounded-xl bg-slate-50 px-3 py-2">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      }
    />
  );
}

export default PracticeStaticLabPage;
