import { Users, ShieldCheck, BookOpenCheck } from "lucide-react";
import { SectionPlaceholder } from "./SectionPlaceholder";

export function FacultyManagement() {
  return (
    <SectionPlaceholder
      title="Faculty Management"
      description="Track faculty assignments, coordinator ownership, and instructional workload."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Faculty Members", value: "8", icon: Users },
          { label: "Active Courses", value: "12", icon: BookOpenCheck },
          { label: "Role Permissions", value: "4", icon: ShieldCheck },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-[12.5px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{item.label}</p>
                <Icon className="h-4 w-4 text-blue-600" />
              </div>
              <p className="mt-3 text-3xl font-black text-slate-900">{item.value}</p>
            </div>
          );
        })}
      </div>
    </SectionPlaceholder>
  );
}
