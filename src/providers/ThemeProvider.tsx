"use client";

import React, { useEffect } from "react";
import { useAppStore } from "../lib/store";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const setTheme = useAppStore((state) => state.setTheme);

  useEffect(() => {
    setTheme("light");
  }, [setTheme]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add("light");
    localStorage.setItem("theme", "light");
  }, []);

  return <>{children}</>;
}
