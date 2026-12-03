"use client";

import { useState } from "react";
import { Check, RotateCw, TriangleAlert } from "lucide-react";

export function ApprovalDemo() {
  const [approved, setApproved] = useState(false);
  return (
    <div className={approved ? "approval max-w-xl bg-panel text-sm" : "approval max-w-xl bg-hold text-sm"}>
      <p className="title">Wire $1,280 to supplier</p>
      <ul className="mt-4 divide-y divide-fg/20 border-y border-fg/20 [&>li]:py-2.5">
        <li>Matches the amount in the contract</li>
        <li>Confirmed 40 units received</li>
        <li>No prior payment for the same invoice</li>
      </ul>
      <button
        type="button"
        onClick={() => setApproved(!approved)}
        className={approved ? "btn btn-reject mt-5 w-full gap-2 text-done" : "btn btn-approve mt-5 w-full"}
      >
        {approved ? (
          <>
            <Check size={16} /> Approved, click to undo
          </>
        ) : (
          "Approve payment"
        )}
      </button>
    </div>
  );
}

const retrySteps = [
  { name: "Look up order", width: 22, start: 0, tone: "bg-done", note: "Done", icon: Check },
  { name: "Cancel payment", width: 20, start: 22, tone: "bg-fail", note: "Timed out", icon: TriangleAlert },
  { name: "Retry payment", width: 26, start: 48, tone: "bg-run", note: "Retry this step only", icon: RotateCw },
  { name: "Send notice", width: 24, start: 76, tone: "bg-done", note: "Done", icon: Check },
];

export function RetryTimeline() {
  return (
    <ul className="space-y-3 rounded-sm border border-line bg-panel p-4 text-xs">
      {retrySteps.map(({ name, width, start, tone, note, icon: Icon }) => (
        <li key={name}>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="font-medium">{name}</span>
            <span className="flex items-center gap-1 text-muted">
              <Icon size={12} aria-hidden="true" /> {note}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-raised">
            <div className={`h-full rounded-full ${tone}`} style={{ width: `${width}%`, marginLeft: `${start}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
/** Sample data. Uses integer math only so the server and browser produce the same values. */
const runs = (day: number, hour: number) => {
  const office = hour >= 9 && hour <= 18 ? 40 : 10;
  const weekend = day > 4 ? 3 : 1;
  return Math.round((office + ((day * 7 + hour * 13) % 17)) / weekend);
};

export function ActivityHeatmap() {
  const [cell, setCell] = useState<{ day: number; hour: number } | null>(null);
  return (
    <div className="rounded-sm border border-line bg-panel p-4">
      <p className="mb-3 text-xs text-muted" aria-live="polite">
        {cell
          ? `${days[cell.day]} at ${String(cell.hour).padStart(2, "0")}:00, ${runs(cell.day, cell.hour)} runs`
          : "Hover a cell to see runs per hour (sample data)"}
      </p>
      <div className="space-y-[3px]" onPointerLeave={() => setCell(null)}>
        {days.map((label, day) => (
          <div key={label} className="flex items-center gap-[3px]">
            <span className="w-8 shrink-0 text-[11px] text-muted">{label}</span>
            {Array.from({ length: 24 }, (_, hour) => (
              <span
                key={hour}
                onPointerEnter={() => setCell({ day, hour })}
                className="aspect-square flex-1 rounded-[2px] bg-run hover:ring-1 hover:ring-fg"
                style={{ opacity: 0.12 + (runs(day, hour) / 56) * 0.88 }}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between pl-9 text-[11px] text-muted">
        <span>00:00</span>
        <span>12:00</span>
        <span>23:00</span>
      </div>
    </div>
  );
}
