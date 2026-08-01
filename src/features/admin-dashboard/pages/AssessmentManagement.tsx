import { ClipboardCheck, TimerReset, FileText } from "lucide-react";
import { SectionPlaceholder } from "./SectionPlaceholder";

export function AssessmentManagement() {
  const assessments = [
    { name: "Fractions Mastery Check", status: "Scheduled", due: "Tomorrow" },
    { name: "Linear Equations Quiz", status: "Live", due: "Today" },
    { name: "Coordinate Geometry Review", status: "Draft", due: "Next Week" },
  ];

  return (
    <SectionPlaceholder
      title="Assessments"
      description="Create, schedule, and monitor graded assessments across courses."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Assessment Packs", value: "14", icon: ClipboardCheck },
          { label: "Auto-Graded", value: "11", icon: TimerReset },
          { label: "Reports Ready", value: "9", icon: FileText },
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

      <div className="overflow-hidden rounded-[12.5px] border border-slate-200 bg-white shadow-sm">
        {assessments.map((assessment) => (
          <div key={assessment.name} className="flex items-center justify-between border-b border-slate-100 px-5 py-4 last:border-b-0">
            <div>
              <p className="font-semibold text-slate-900">{assessment.name}</p>
              <p className="text-xs text-slate-500">Due {assessment.due}</p>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">{assessment.status}</span>
          </div>
        ))}
      </div>
    </SectionPlaceholder>
  );
}
