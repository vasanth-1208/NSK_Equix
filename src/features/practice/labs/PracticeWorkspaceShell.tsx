"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, ChevronUp, ChevronDown, X, PanelLeftClose, PanelRightClose } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { Glass } from "../../../components/ui/Glass";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { cn } from "../../../lib/utils";

type StatusItem = {
  label: string;
  value: string;
};

type PracticeWorkspaceShellProps = {
  title: string;
  subtitle: string;
  category: string;
  difficulty: string;
  time: string;
  leftTitle: string;
  rightTitle: string;
  leftContent: ReactNode;
  mainContent: ReactNode;
  rightContent: ReactNode;
  statusItems: StatusItem[];
};

function SidePanel({
  title,
  collapsed,
  onToggle,
  onClose,
  children,
  align = "left",
}: {
  title: string;
  collapsed: boolean;
  onToggle: () => void;
  onClose: () => void;
  children: ReactNode;
  align?: "left" | "right";
}) {
  return (
    <Glass
      intensity="light"
      borderIntensity="low"
      className={cn(
        "fixed top-[92px] z-40 hidden overflow-hidden xl:block",
        align === "left" ? "left-4" : "right-4"
      )}
      style={{ width: collapsed ? 64 : 320, height: "calc(100vh - 120px)" }}
    >
      <div className="flex items-center justify-between border-b border-blue-100 px-4 py-3">
        <span className={cn("text-xs font-bold uppercase tracking-[0.22em] text-slate-500", collapsed && "sr-only")}>{title}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggle}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-blue-100 bg-white text-slate-500 transition hover:border-blue-200 hover:text-brand-700"
            aria-label={collapsed ? `Expand ${title}` : `Collapse ${title}`}
          >
            {align === "left" ? (collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />) : collapsed ? (
              <ChevronLeft className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-blue-100 bg-white text-slate-500 transition hover:border-blue-200 hover:text-brand-700"
            aria-label={`Close ${title}`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
      {!collapsed ? <div className="h-[calc(100%-57px)] overflow-y-auto overscroll-contain touch-pan-y p-4">{children}</div> : null}
    </Glass>
  );
}

export function PracticeWorkspaceShell({
  title,
  subtitle,
  category,
  difficulty,
  time,
  leftTitle,
  rightTitle,
  leftContent,
  mainContent,
  rightContent,
  statusItems,
}: PracticeWorkspaceShellProps) {
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);
  const [topCollapsed, setTopCollapsed] = useState(false);
  const [topClosed, setTopClosed] = useState(false);
  const [showLeftPanel, setShowLeftPanel] = useState(false);
  const [showRightPanel, setShowRightPanel] = useState(false);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(219,234,254,0.85),_transparent_38%),linear-gradient(180deg,_#ffffff_0%,_#f8fbff_100%)] text-slate-900">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-blue-200/25 blur-3xl" />
        <div className="absolute right-0 top-32 h-80 w-80 rounded-full bg-sky-200/20 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1700px] flex-col px-3 py-3 sm:px-5 lg:px-6">
        {!topClosed ? (
          <Glass intensity="light" borderIntensity="low" className="sticky top-3 z-30 px-4 py-3 shadow-[0_10px_24px_rgba(37,99,235,0.08)]">
            <div className="flex items-center justify-between gap-4">
              <div className={cn("min-w-0 transition-all duration-200", topCollapsed && "max-h-0 overflow-hidden opacity-0") }>
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href="/practice"
                    className="inline-flex h-8 items-center gap-2 rounded-full border border-blue-100 bg-white px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500 transition hover:border-blue-200 hover:text-brand-700"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back
                  </Link>
                  <Badge variant="outline" className="rounded-full border-blue-100 bg-blue-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-700">
                    {category}
                  </Badge>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">{difficulty}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">{time}</span>
                </div>
                <Heading level={4} className="mt-1 text-[1rem] font-bold tracking-[-0.03em] text-slate-900 sm:text-[1.1rem]">
                  {title}
                </Heading>
                <Text variant="body" className="mt-0.5 max-w-4xl text-[13px] leading-5 text-slate-600">
                  {subtitle}
                </Text>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowLeftPanel((value) => !value)}
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-blue-100 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:text-brand-700"
                >
                  <PanelLeftClose className="h-4 w-4" />
                  Tools
                </button>
                <button
                  type="button"
                  onClick={() => setShowRightPanel((value) => !value)}
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-blue-100 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:text-brand-700"
                >
                  <PanelRightClose className="h-4 w-4" />
                  Hints
                </button>
                <button
                  type="button"
                  onClick={() => setTopCollapsed((value) => !value)}
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-blue-100 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:text-brand-700"
                >
                  {topCollapsed ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
                  {topCollapsed ? "Expand" : "Collapse"}
                </button>
                <button
                  type="button"
                  onClick={() => setTopClosed(true)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blue-100 bg-white text-slate-500 transition hover:border-blue-200 hover:text-brand-700"
                  aria-label="Close top bar"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Glass>
        ) : (
          <button
            type="button"
            onClick={() => setTopClosed(false)}
            className="sticky top-3 z-30 inline-flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-brand-700"
          >
            <ChevronDown className="h-4 w-4" />
            Open lab header
          </button>
        )}

        <div className="mt-4 flex-1 grid gap-5 lg:grid-cols-12 items-start">
          {/* Left Sidebar Panel: Independent internal scroll */}
          <motion.aside
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-3 space-y-4 max-h-[calc(100vh-120px)] overflow-y-auto overscroll-contain touch-pan-y sticky top-[90px] pr-1.5"
          >
            {leftContent}
          </motion.aside>

          {/* Main Canvas Viewport Center (Sticky so graph stays visible) */}
          <motion.main
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-6 min-w-0 flex flex-col space-y-4 sticky top-[90px]"
          >
            {mainContent}
          </motion.main>

          {/* Right Sidebar Panel: Independent internal scroll */}
          <motion.aside
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-3 space-y-4 max-h-[calc(100vh-120px)] overflow-y-auto overscroll-contain touch-pan-y sticky top-[90px] pr-1.5"
          >
            {rightContent}
          </motion.aside>
        </div>

        {showLeftPanel ? (
          <SidePanel
            title={leftTitle}
            collapsed={leftCollapsed}
            onToggle={() => setLeftCollapsed((value) => !value)}
            onClose={() => setShowLeftPanel(false)}
            align="left"
          >
            {leftContent}
          </SidePanel>
        ) : null}

        {showRightPanel ? (
          <SidePanel
            title={rightTitle}
            collapsed={rightCollapsed}
            onToggle={() => setRightCollapsed((value) => !value)}
            onClose={() => setShowRightPanel(false)}
            align="right"
          >
            {rightContent}
          </SidePanel>
        ) : null}

        <Glass intensity="light" borderIntensity="low" className="sticky bottom-3 z-20 mt-4 p-2.5 shadow-[0_10px_24px_rgba(37,99,235,0.08)]">
          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
            {statusItems.map((item) => (
              <div key={item.label} className="rounded-2xl border border-blue-100 bg-white px-3 py-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">{item.label}</p>
                <p className="mt-1 text-xs font-semibold text-slate-900">{item.value}</p>
              </div>
            ))}
          </div>
        </Glass>
      </div>
    </div>
  );
}
