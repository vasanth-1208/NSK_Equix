import { MessageSquareText, ThumbsUp } from "lucide-react";
import { SectionPlaceholder } from "./SectionPlaceholder";

export function FeedbackView() {
  return (
    <SectionPlaceholder
      title="Feedback"
      description="Review learner feedback, bug reports, and support requests."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[12.5px] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-blue-600">
            <MessageSquareText className="h-4 w-4" />
            <p className="text-xs font-bold uppercase tracking-wide">Open Tickets</p>
          </div>
          <p className="mt-3 text-3xl font-black text-slate-900">6</p>
        </div>
        <div className="rounded-[12.5px] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-emerald-600">
            <ThumbsUp className="h-4 w-4" />
            <p className="text-xs font-bold uppercase tracking-wide">Resolved Today</p>
          </div>
          <p className="mt-3 text-3xl font-black text-slate-900">18</p>
        </div>
      </div>
    </SectionPlaceholder>
  );
}
