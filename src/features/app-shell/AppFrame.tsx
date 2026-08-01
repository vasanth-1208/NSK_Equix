"use client";

import type { ReactNode } from "react";
import { useCallback, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Sidebar } from "../dashboard/components/Sidebar";
import { TopBar } from "../dashboard/components/TopBar";
import { appNavItems } from "./constants";

export function AppFrame({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const activeId = pathname.startsWith("/courses") ? "/courses" : pathname;

  const handleNavigate = useCallback(
    (id: string) => {
      router.push(id);
    },
    [router]
  );

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(219,234,254,0.9),_transparent_36%),linear-gradient(180deg,_#ffffff_0%,_#f8fbff_100%)] text-slate-900">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute right-0 top-32 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-cyan-100/40 blur-3xl" />
      </div>

      <div className="relative z-10 flex min-h-screen">
          <Sidebar
            collapsed={collapsed}
            onToggle={() => setCollapsed((value) => !value)}
            onNavigate={handleNavigate}
            items={appNavItems}
            activeId={activeId}
          />

        <div className="min-w-0 flex-1">
          <TopBar
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            onSearchFocus={() => {
              if (pathname !== "/courses") {
                router.push("/courses");
              }
            }}
          />

          <main className="space-y-8 px-4 py-6 pb-28 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}


