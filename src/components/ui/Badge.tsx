import React from "react";
import { cn } from "../../lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "secondary" | "accent" | "outline";
  children: React.ReactNode;
}

export function Badge({ variant = "primary", className, children, ...props }: BadgeProps) {
  const variantStyles = {
    primary: "bg-blue-500/10 text-blue-600 border-blue-500/25",
    secondary: "bg-sky-500/10 text-sky-600 border-sky-500/25",
    accent: "bg-cyan-500/10 text-cyan-600 border-cyan-500/25",
    outline: "bg-transparent text-slate-500 border-slate-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border font-display tracking-wide",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
