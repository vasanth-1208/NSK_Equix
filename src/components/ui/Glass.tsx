import React from "react";
import { cn } from "../../lib/utils";

interface GlassProps extends React.HTMLAttributes<HTMLDivElement> {
  intensity?: "light" | "medium" | "heavy";
  borderIntensity?: "none" | "low" | "high";
  children: React.ReactNode;
}

export function Glass({
  intensity = "medium",
  borderIntensity = "low",
  className,
  children,
  ...props
}: GlassProps) {
  const blurMap = {
    light: "backdrop-blur-sm bg-white/70",
    medium: "backdrop-blur-md bg-white/80",
    heavy: "backdrop-blur-xl bg-white/90",
  };

  const borderMap = {
    none: "border-0",
    low: "border border-blue-100",
    high: "border border-blue-200",
  };

  return (
    <div
      className={cn(
        "rounded-2xl shadow-xl transition-all duration-300 relative overflow-hidden",
        blurMap[intensity],
        borderMap[borderIntensity],
        className
      )}
      {...props}
    >
      {/* Light Reflection overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-blue-50/40 to-white/60 pointer-events-none" />
      {children}
    </div>
  );
}
