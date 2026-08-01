import { Megaphone } from "lucide-react";
import { SectionPlaceholder } from "./SectionPlaceholder";

export function AnnouncementsView() {
  return (
    <SectionPlaceholder
      title="Announcements"
      description="Publish platform-wide updates, maintenance notices, and curriculum alerts."
    >
      <div className="rounded-[12.5px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2 text-blue-600">
          <Megaphone className="h-4 w-4" />
          <p className="text-xs font-bold uppercase tracking-wide">Latest Broadcast</p>
        </div>
        <p className="mt-3 text-sm text-slate-700">
          EquiX admin access, reports, and dataset monitoring are now connected to the new dashboard shell.
        </p>
      </div>
    </SectionPlaceholder>
  );
}
