import React from "react";
import { cn } from "../../lib/utils";

interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: "lead" | "body" | "muted" | "code";
  children: React.ReactNode;
}

export function Text({ variant = "body", className, children, ...props }: TextProps) {
  const variantMap = {
    lead: "text-lg sm:text-xl text-slate-700 font-normal leading-relaxed",
    body: "text-sm sm:text-base text-slate-600 font-normal leading-relaxed",
    muted: "text-xs sm:text-sm text-slate-500 font-normal",
    code: "font-mono text-xs sm:text-sm text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100",
  };

  return (
    <p className={cn("font-sans", variantMap[variant], className)} {...props}>
      {children}
    </p>
  );
}
