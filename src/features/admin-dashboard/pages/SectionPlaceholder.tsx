import type { ReactNode } from "react";

interface SectionPlaceholderProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export function SectionPlaceholder({ title, description, children }: SectionPlaceholderProps) {
  return (
    <div className="space-y-6 pb-12">
      <div className="rounded-[12.5px] border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">{title}</h1>
        <p className="mt-1 text-sm text-slate-600">{description}</p>
      </div>

      {children ? <div className="space-y-4">{children}</div> : null}
    </div>
  );
}
