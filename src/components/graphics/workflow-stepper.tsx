"use client";

import { useState } from "react";
import { useDict } from "@/i18n/client";
import { cn } from "@/lib/utils";

export function WorkflowStepper() {
  const [active, setActive] = useState(0);
  const { stages } = useDict().product;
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
