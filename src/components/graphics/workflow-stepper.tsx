"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const stages = [
  {
    title: "Describe it in words",
    body: "Write the task the way you would normally say it.",
    file: "request",
    code: "Handle refund requests for delayed\norders according to policy.\nAsk me if it is over $30.",
  },
  {
    title: "Review the flow",
    body: "Read and edit the steps and permissions the agent built.",
    file: "refund.flow.yaml",
    code: "trigger: refund inquiry\nsteps:\n  - lookup: [order, shipping]\n  - draft: refund plan\n  - approve:\n      when: amount > 30\n  - execute: refund",
  },
  {
    title: "Dry run",
    body: "Run it on past tasks first and compare the results. Nothing is actually executed.",
    file: "dry-run",
    code: "$ synapt run refund --dry-run\nChecked 50 recent inquiries\n  auto-handled  41\n  need approval  7\n  cannot handle  2",
  },
  {
    title: "Hand it off",
    body: "Turn it on and it runs whenever work arrives, leaving a record.",
    file: "run log",
    code: "09:02  #1042  refund done\n09:07  #1043  awaiting approval\n09:11  #1044  refund done\n09:15  #1045  refund done",
  },
];

export function WorkflowStepper() {
  const [active, setActive] = useState(0);
  const stage = stages[active];
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ol className="space-y-2">
        {stages.map((item, i) => (
          <li key={item.title}>
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "w-full cursor-pointer rounded-sm border p-5 text-left transition-colors",
                i === active ? "border-run bg-raised" : "border-line hover:bg-panel",
              )}
            >
              <span className="font-bold">
                {i + 1}. {item.title}
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">{item.body}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="overflow-hidden rounded-sm border border-line bg-panel">
        <p className="border-b border-line px-5 py-3 font-mono text-xs text-muted">{stage.file}</p>
        <pre className="overflow-x-auto p-5 font-mono text-sm leading-7 whitespace-pre-wrap" aria-live="polite">
          {stage.code}
        </pre>
      </div>
    </div>
  );
}
