"use client";

import { addDays, format, isSameDay } from "date-fns";
import { Clock3, Flag } from "lucide-react";
import { cn } from "@/lib/cn";

type UpcomingListProps = {
  anchorDate: Date;
};

const templates = [
  { title: "Weekly planning sprint", time: "09:30", tone: "amber" },
  { title: "Product check-in", time: "13:00", tone: "pine" },
  { title: "Personal reset block", time: "18:15", tone: "berry" }
] as const;

export function UpcomingList({ anchorDate }: UpcomingListProps) {
  const items = templates.map((item, index) => {
    const date = addDays(anchorDate, index);

    return {
      ...item,
      date,
      dayLabel: isSameDay(date, anchorDate) ? "Today" : format(date, "EEE, MMM d")
    };
  });

  return (
    <div className="space-y-3 rounded-[28px] border border-white/70 bg-white/50 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Pinned moments</h3>
        <p className="text-sm text-slate-500">Physical calendar energy</p>
      </div>
      <div className="space-y-3">
        {items.map((item, index) => (
          <div
            key={`${item.title}-${item.time}`}
            className={cn(
              "flex flex-col gap-3 rounded-3xl border p-4 sm:flex-row sm:items-center sm:justify-between",
              index === 0 ? "border-amber-100 bg-amber-50/80" : "border-white/80 bg-white/75"
            )}
          >
            <div className="flex items-start gap-3">
              <div
                className={cn(
                  "rounded-2xl p-3",
                  item.tone === "amber" && "bg-amber-100 text-amber-700",
                  item.tone === "pine" && "bg-emerald-100 text-emerald-700",
                  item.tone === "berry" && "bg-rose-100 text-rose-700"
                )}
              >
                <Flag className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                <p className="mt-1 text-sm text-slate-500">{item.dayLabel}</p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm text-slate-600 shadow-sm">
              <Clock3 className="h-4 w-4" />
              {item.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
