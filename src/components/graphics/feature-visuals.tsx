"use client";

import { useState } from "react";
import { Check, RotateCw, TriangleAlert } from "lucide-react";
import { useDict } from "@/i18n/client";

export function ApprovalDemo() {
  const [approved, setApproved] = useState(false);
  const t = useDict().product;
  return (
    <div className={approved ? "approval max-w-xl bg-panel text-sm" : "approval max-w-xl bg-hold text-sm"}>
      <p className="title">{t.wire}</p>
      <ul className="mt-4 divide-y divide-fg/20 border-y border-fg/20 [&>li]:py-2.5">
        {t.findings.map((finding) => (
          <li key={finding}>{finding}</li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => setApproved(!approved)}
        className={approved ? "btn btn-reject mt-5 w-full gap-2 text-done" : "btn btn-approve mt-5 w-full"}
      >
        {approved ? (
          <>
            <Check size={16} /> {t.approvedUndo}
          </>
        ) : (
          t.approvePayment
        )}
      </button>
    </div>
  );
}

const retrySteps = [
  { width: 22, start: 0, tone: "bg-done", icon: Check },
  { width: 20, start: 22, tone: "bg-fail", icon: TriangleAlert },
  { width: 26, start: 48, tone: "bg-run", icon: RotateCw },
  { width: 24, start: 76, tone: "bg-done", icon: Check },
];

export function RetryTimeline() {
  const words = useDict().product.retrySteps;
  return (
    <ul className="space-y-3 rounded-sm border border-line bg-panel p-4 text-xs">
      {retrySteps.map(({ width, start, tone, icon: Icon }, i) => {
        const { name, note } = words[i];
        return (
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
        );
      })}
    </ul>
  );
}
