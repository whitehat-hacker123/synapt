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
