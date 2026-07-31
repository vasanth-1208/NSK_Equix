"use client";

import React from "react";

export function CursorProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function useCursor() {
  return {
    cursorType: "default" as const,
    setCursorType: (_cursorType: string) => {},
    setMagneticTarget: (_target: HTMLElement | null) => {},
  };
}
