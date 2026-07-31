import React from "react";
import { cn } from "../../lib/utils";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  variant?: "primary" | "secondary" | "glow" | "default";
  children: React.ReactNode;
}

export function Heading({
  level = 2,
  variant = "default",
  className,
  children,
  ...props
}: HeadingProps) {
  const Tag = `h${level}` as const;

  const sizeMap = {
    1: "text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight sm:leading-none",
    2: "text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight",
    3: "text-2xl sm:text-3xl font-bold",
    4: "text-xl sm:text-2xl font-semibold",
    5: "text-lg sm:text-xl font-medium",
    6: "text-base sm:text-lg font-medium",
  };

  const variantMap = {
    default: "text-slate-900",
    primary: "bg-gradient-to-r from-slate-900 via-blue-800 to-blue-600 bg-clip-text text-transparent",
    secondary: "bg-gradient-to-r from-blue-700 via-sky-600 to-cyan-600 bg-clip-text text-transparent",
    glow: "text-slate-900 drop-shadow-[0_0_14px_rgba(37,99,235,0.18)]",
  };

  return (
    // @ts-ignore
    <Tag
      className={cn(
        "font-display leading-tight",
        sizeMap[level],
        variantMap[variant],
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
