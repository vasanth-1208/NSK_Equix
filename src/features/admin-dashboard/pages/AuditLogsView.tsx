import { ScrollText, Clock3 } from "lucide-react";
import { SectionPlaceholder } from "./SectionPlaceholder";

export function AuditLogsView() {
  return (
    <SectionPlaceholder
      title="Audit Logs"
      description="Review sign-ins, edits, exports, and other administrative activity."
    >
      <div className="rounded-[12.5px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2 text-blue-600">
          <ScrollText className="h-4 w-4" />
          <p className="text-xs font-bold uppercase tracking-wide">Recent Activity</p>
        </div>
        <div className="mt-4 space-y-3">
          {[
            "Balakumar updated database permissions",
            "Vasanth viewed the coordinator dashboard",
            "Dataset import completed successfully",
          ].map((entry) => (
            <div key={entry} className="flex items-center gap-2 rounded-[12.5px] bg-slate-50 px-4 py-3 text-sm text-slate-700">
              <Clock3 className="h-4 w-4 text-slate-400" />
              {entry}
            </div>
          ))}
        </div>
      </div>
    </SectionPlaceholder>
  );
}
