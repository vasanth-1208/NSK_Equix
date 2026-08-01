import { ShieldCheck, UserCog } from "lucide-react";
import { SectionPlaceholder } from "./SectionPlaceholder";

export function UserManagementView() {
  return (
    <SectionPlaceholder
      title="User Management"
      description="Manage access roles, permissions, and account states across the platform."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[12.5px] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-blue-600">
            <UserCog className="h-4 w-4" />
            <p className="text-xs font-bold uppercase tracking-wide">Accounts</p>
          </div>
          <p className="mt-3 text-3xl font-black text-slate-900">42</p>
        </div>
        <div className="rounded-[12.5px] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-emerald-600">
            <ShieldCheck className="h-4 w-4" />
            <p className="text-xs font-bold uppercase tracking-wide">Privileged Roles</p>
          </div>
          <p className="mt-3 text-3xl font-black text-slate-900">5</p>
        </div>
      </div>
    </SectionPlaceholder>
  );
}
