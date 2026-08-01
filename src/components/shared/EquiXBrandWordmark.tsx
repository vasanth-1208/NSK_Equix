import React from "react";
import { cn } from "../../lib/utils";

interface EquiXBrandWordmarkProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showDot?: boolean;
}

const sizeClasses = {
  sm: "text-base",
  md: "text-xl",
  lg: "text-2xl",
  xl: "text-3xl sm:text-4xl",
};

export function EquiXBrandWordmark({
  className,
  size = "md",
  showDot = false,
}: EquiXBrandWordmarkProps) {
  return (
    <span className={cn("equix-brand-wordmark", sizeClasses[size], className)}>
      <span className="wordmark-equi">Equi</span>
      <span className="wordmark-x">X</span>
      {showDot && (
        <span className="bg-gradient-to-r from-blue-500 to-sky-400 bg-clip-text text-transparent ml-[1px]">
          .
        </span>
      )}
    </span>
  );
}
