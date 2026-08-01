import { DatabaseZap, HardDriveDownload } from "lucide-react";
import { SectionPlaceholder } from "./SectionPlaceholder";

export function DatabaseMonitor() {
  return (
    <SectionPlaceholder
      title="Database Monitor"
      description="Inspect storage, sync health, and dataset ingestion status."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[12.5px] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-blue-600">
            <DatabaseZap className="h-4 w-4" />
            <p className="text-xs font-bold uppercase tracking-wide">Sync Health</p>
          </div>
          <p className="mt-3 text-3xl font-black text-slate-900">99.8%</p>
        </div>
        <div className="rounded-[12.5px] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-sky-600">
            <HardDriveDownload className="h-4 w-4" />
            <p className="text-xs font-bold uppercase tracking-wide">Stored Files</p>
          </div>
          <p className="mt-3 text-3xl font-black text-slate-900">218</p>
        </div>
      </div>
    </SectionPlaceholder>
  );
}
