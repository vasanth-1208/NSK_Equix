"use client";

import { motion } from "framer-motion";
import { cn } from "../../../lib/utils";

interface ProgressBadgeProps {
  progress: number;
  label?: string;
  compact?: boolean;
}

export function ProgressBadge({ progress, label = "progress", compact = false }: ProgressBadgeProps) {
  return (
    <div className={cn("space-y-2", compact && "space-y-1")}>
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>{label}</span>
        <span>{progress}%</span>
      </div>
      <div className="h-2 rounded-full bg-blue-100">
        <motion.div
          className="h-2 rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400"
          initial={{ width: 0 }}
          whileInView={{ width: `${progress}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

