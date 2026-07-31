import React from "react";
import { cn } from "../../lib/utils";

interface GradientProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "primary" | "secondary" | "accent" | "mixed";
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
}

export function Gradient({
  variant = "primary",
  size = "md",
  animated = true,
  className,
  ...props
}: GradientProps) {
  const sizeMap = {
    sm: "w-48 h-48 blur-2xl",
    md: "w-80 h-80 blur-3xl",
    lg: "w-[500px] h-[500px] blur-[100px]",
    xl: "w-[800px] h-[800px] blur-[150px]",
  };

  const variantMap = {
    primary: "bg-blue-500/20",
    secondary: "bg-sky-500/20",
    accent: "bg-cyan-500/20",
    mixed: "bg-gradient-to-tr from-blue-500/20 via-sky-400/15 to-cyan-400/10",
  };

  return (
    <div
      className={cn(
        "rounded-full pointer-events-none absolute",
        sizeMap[size],
        variantMap[variant],
        animated && "animate-pulse-slow",
        className
      )}
      {...props}
    />
  );
}
