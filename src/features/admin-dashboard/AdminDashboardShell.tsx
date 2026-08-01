"use client";

import { useState, type ReactNode } from "react";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";

export function AdminDashboardShell({ children }: { children: ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(219,234,254,0.9),_transparent_36%),linear-gradient(180deg,_#ffffff_0%,_#f8fbff_100%)] text-slate-900 font-sans flex">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute right-0 top-32 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-cyan-100/40 blur-3xl" />
      </div>
      <Sidebar
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      <div className="relative z-10 flex min-w-0 flex-1 flex-col transition-all duration-300">
        <Header onMobileOpen={() => setIsMobileOpen(true)} />

        <main className="flex-1 w-full max-w-full p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}



