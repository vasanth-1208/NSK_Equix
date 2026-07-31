"use client";

import { Filter, SlidersHorizontal } from "lucide-react";
import { cn } from "../../../lib/utils";
import { difficultyOptions, durationOptions, sortOptions, subjectOptions } from "../constants";
import type { CourseDifficulty, CourseDuration, CourseSort } from "../types";

interface FilterBarProps {
  difficulty: CourseDifficulty | "All";
  subject: string;
  duration: CourseDuration | "All";
  sort: CourseSort;
  onDifficultyChange: (value: CourseDifficulty | "All") => void;
  onSubjectChange: (value: string) => void;
  onDurationChange: (value: CourseDuration | "All") => void;
  onSortChange: (value: CourseSort) => void;
}

export function FilterBar({
  difficulty,
  subject,
  duration,
  sort,
  onDifficultyChange,
  onSubjectChange,
  onDurationChange,
  onSortChange,
}: FilterBarProps) {
  return (
    <div className="space-y-4 rounded-[28px] border border-blue-100 bg-white/85 p-4 shadow-[0_18px_60px_rgba(37,99,235,0.06)]">
      <div className="flex items-center gap-2 text-slate-900">
        <Filter className="h-4 w-4 text-blue-500" />
        <p className="text-sm font-semibold">Filters</p>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-1">
        <FilterGroup label="Difficulty">
          {difficultyOptions.map((option) => (
            <Chip key={option} active={difficulty === option} onClick={() => onDifficultyChange(option)}>
              {option}
            </Chip>
          ))}
        </FilterGroup>

        <FilterGroup label="Subject">
          {subjectOptions.map((option) => (
            <Chip key={option} active={subject === option} onClick={() => onSubjectChange(option)}>
              {option}
            </Chip>
          ))}
        </FilterGroup>

        <FilterGroup label="Duration">
          {durationOptions.map((option) => (
            <Chip key={option} active={duration === option} onClick={() => onDurationChange(option)}>
              {option}
            </Chip>
          ))}
        </FilterGroup>

        <FilterGroup label="Sort">
          {sortOptions.map((option) => (
            <Chip key={option} active={sort === option} onClick={() => onSortChange(option)}>
              {option}
            </Chip>
          ))}
        </FilterGroup>
      </div>
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-max rounded-2xl border border-blue-100 bg-blue-50/40 p-3">
      <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
        <SlidersHorizontal className="h-3.5 w-3.5" />
        {label}
      </div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1.5 text-xs font-medium transition",
        active
          ? "border-blue-500 bg-blue-600 text-white shadow-lg shadow-blue-500/20"
          : "border-blue-100 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-slate-900"
      )}
    >
      {children}
    </button>
  );
}

