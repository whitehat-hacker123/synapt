"use client";

import { useEffect, useState } from "react";
import { Check, Hourglass, LoaderCircle, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Step = { label: string; log: string };

const scenarios: { name: string; prompt: string; question: string; evidence: string[]; steps: Step[] }[] = [
  {
    name: "Refund",
    prompt: "Handle the refund request for the delayed order according to policy",
    question: "Refund $38?",
    evidence: ["Order and $38 payment confirmed", "Delivery is 4 days past the promised date", "Policy allows a full refund for delays"],
    steps: [
      { label: "Intake", log: "Received 1 refund inquiry" },
      { label: "Order lookup", log: "Confirmed the order and a $38 payment" },
      { label: "Shipping lookup", log: "Delivery is 4 days past the promised date" },
      { label: "Draft refund", log: "Proposing a full refund under the delay-compensation policy" },
      { label: "Agent approval", log: "Waiting for the agent's approval" },
      { label: "Issue refund", log: "Refunded and sent the customer a notice" },
    ],
  },
  {
    name: "Invoice match",
    prompt: "Match this month's carrier invoices against dispatch records and tell me only the ones that differ",
    question: "Hold payment on 7 mismatches?",
    evidence: ["412 invoices read against 412 records", "405 amounts match", "7 differ from the contract rate"],
    steps: [
      { label: "Collect invoices", log: "Gathered 412 invoices" },
      { label: "Dispatch records", log: "Read 412 dispatch records" },
      { label: "Contract rates", log: "Checked each carrier's rate sheet" },
      { label: "Diff analysis", log: "405 match, 7 have different amounts" },
      { label: "Agent approval", log: "Waiting for the agent's approval" },
      { label: "Hold payment", log: "Held 7 items and asked the carrier to confirm" },
    ],
  },
  {
    name: "Onboarding",
    prompt: "Prepare accounts and equipment for the designer joining next week",
    question: "Issue design-tool admin rights?",
    evidence: ["Start date and role confirmed", "6 accounts needed for the role", "Only 1 of them is an admin right"],
    steps: [
      { label: "Hire record", log: "Confirmed the start date and role" },
      { label: "Account list", log: "Picked 6 accounts needed for the role" },
      { label: "Equipment stock", log: "Laptop and monitor are in stock" },
      { label: "Draft plan", log: "1 admin right needs approval" },
      { label: "Manager approval", log: "Waiting for the manager's approval" },
      { label: "Issue accounts", log: "Issued accounts and scheduled the welcome email" },
    ],
  },
];

const levels = [0, 1, 1, 2, 3, 4];
const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [4, 5]];
const APPROVAL = 3;
const DONE = 5;

type Status = "idle" | "running" | "waiting" | "done" | "rejected";
type Decision = "approved" | "rejected" | null;

const color: Record<Status, string> = {
  idle: "var(--color-line)",
  running: "var(--color-run)",
  waiting: "var(--color-hold)",
  done: "var(--color-done)",
  rejected: "var(--color-fg)",
};
const statusLabel: Record<Status, string> = {
  idle: "Idle",
  running: "Running",
  waiting: "Needs approval",
  done: "Done",
  rejected: "Rejected",
};

const layouts = {
  wide: {
    view: "0 0 960 320",
    w: 138,
    vertical: false,
    at: [[75, 160], [255, 70], [255, 250], [450, 160], [660, 160], [880, 160]],
  },
  tall: {
    view: "0 0 340 530",
    w: 152,
    vertical: true,
    at: [[170, 40], [86, 145], [254, 145], [170, 260], [170, 375], [170, 485]],
  },
};
const H = 62;

function Graph({
  layout,
  steps,
  statuses,
  className,
}: {
  layout: keyof typeof layouts;
  steps: Step[];
  statuses: Status[];
  className: string;
}) {
  const { view, w, vertical, at } = layouts[layout];
  return (
    <svg viewBox={view} className={className} aria-hidden="true">
      {edges.map(([a, b]) => {
        const [x1, y1] = vertical ? [at[a][0], at[a][1] + H / 2] : [at[a][0] + w / 2, at[a][1]];
        const [x2, y2] = vertical ? [at[b][0], at[b][1] - H / 2] : [at[b][0] - w / 2, at[b][1]];
        const d = vertical
          ? `M${x1},${y1} C${x1},${(y1 + y2) / 2} ${x2},${(y1 + y2) / 2} ${x2},${y2}`
          : `M${x1},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2},${y2}`;
        const target = statuses[b];
        const lit = target !== "idle";
        return (
          <path
            key={`${a}-${b}`}
            d={d}
            fill="none"
            strokeWidth={lit ? 2 : 1.5}
            stroke={color[target]}
            className={target === "running" || target === "waiting" ? "flow" : undefined}
          />
        );
      })}
      {steps.map((step, i) => {
        const [x, y] = at[i];
        const status = statuses[i];
        return (
          <g key={step.label} transform={`translate(${x - w / 2} ${y - H / 2})`}>
            <rect
              width={w}
              height={H}
              rx={2}
              fill={status === "waiting" ? "var(--color-hold)" : "var(--color-panel)"}
              stroke={color[status]}
              strokeWidth={status === "idle" ? 1 : 1.5}
              className="transition-all duration-500"
            />
            <text x={14} y={27} fontSize={15} fontWeight={650} fill={status === "waiting" ? "var(--color-ink)" : "var(--color-fg)"}>
              {step.label}
            </text>
            <circle cx={18} cy={45} r={4} fill={status === "waiting" ? "var(--color-ink)" : color[status]} className={status === "running" ? "animate-pulse" : undefined} />
            <text x={29} y={49} fontSize={12} fill={status === "waiting" ? "var(--color-ink)" : "var(--color-muted)"}>
              {statusLabel[status]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** The home page's one orchestrated moment: a run flows, then stops until the visitor decides. */
export function RunGraph({ children }: { children: React.ReactNode }) {
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [decision, setDecision] = useState<Decision>(null);
  const scenario = scenarios[index];

  const waiting = step === APPROVAL && decision === null;
  const finished = step === DONE;
  const rejected = decision === "rejected";

  useEffect(() => {
    if (finished || waiting || rejected) return;
    const timer = setTimeout(() => setStep((s) => s + 1), 900);
    return () => clearTimeout(timer);
  }, [step, finished, waiting, rejected]);

  const restart = (next = index) => {
    setIndex(next);
    setStep(0);
    setDecision(null);
  };

  const statuses: Status[] = levels.map((level) => {
    if (level < step) return "done";
    if (level > step) return "idle";
    if (level === APPROVAL) {
      if (rejected) return "rejected";
      return decision === "approved" ? "running" : "waiting";
    }
    return "running";
  });

  const log = scenario.steps.filter((_, i) => levels[i] <= step);

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-7">{children}</div>
        <div
          className={cn(
            "approval flex min-h-[23rem] flex-col transition-colors duration-300 lg:col-span-5",
            waiting ? "bg-hold" : "bg-panel",
          )}
          aria-live="polite"
        >
          <p className="font-medium">{scenario.prompt}</p>
          <h2 className="mt-5 text-3xl leading-none font-[780] tracking-tight [font-stretch:80%] sm:text-4xl">
            {waiting
              ? scenario.question
              : rejected
                ? "Rejected"
                : finished
                  ? "Done"
                  : decision === "approved"
                    ? "Approved"
                    : "Working"}
          </h2>
          {waiting ? (
            <>
              <ul className="mt-5 divide-y divide-fg/25 border-y border-fg/25 text-sm">
                {scenario.evidence.map((item) => (
                  <li key={item} className="py-2.5">{item}</li>
                ))}
              </ul>
              <div className="mt-auto flex gap-3 pt-6">
                <button type="button" className="btn btn-approve" onClick={() => setDecision("approved")}>Approve</button>
                <button type="button" className="btn btn-reject" onClick={() => setDecision("rejected")}>Reject</button>
              </div>
            </>
          ) : (
            <>
              <p className="mt-4 text-muted">
                {rejected
                  ? "Nothing was executed."
                  : finished
                    ? "The task is complete, and every step is on record."
                    : decision === "approved"
                      ? "Carrying out the step you approved."
                      : "The agent will stop here when it needs your decision."}
              </p>
              <button type="button" className="btn btn-reject mt-auto w-fit gap-2" onClick={() => restart()}>
                <RotateCcw size={15} aria-hidden="true" /> Run again
              </button>
            </>
          )}
        </div>
      </div>

      <div className="mt-10 border border-line bg-panel">
        <div className="flex flex-wrap border-b border-line" role="group" aria-label="Choose an example task">
          {scenarios.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={i === index}
              onClick={() => restart(i)}
              className={cn(
                "min-h-11 flex-1 cursor-pointer border-r border-line px-4 text-sm font-semibold sm:flex-none sm:px-8",
                i === index ? "bg-fg text-panel" : "text-muted hover:text-fg",
              )}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className="px-2 py-4 sm:px-5">
          <Graph layout="wide" steps={scenario.steps} statuses={statuses} className="mx-auto hidden max-h-72 w-full md:block" />
          <Graph layout="tall" steps={scenario.steps} statuses={statuses} className="mx-auto w-full max-w-sm md:hidden" />
        </div>
        <div className="border-t border-line">
          <ol className="h-44 space-y-1.5 overflow-hidden p-4 font-mono text-xs leading-5 sm:p-5" aria-label="Run log">
            {log.map((entry) => {
              const status = statuses[scenario.steps.indexOf(entry)];
              return (
                <li key={entry.label} className="flex gap-2.5">
                  <span className="mt-0.5 shrink-0" style={{ color: status === "waiting" ? "var(--color-fg)" : color[status] }}>
                    {status === "done" ? <Check size={14} /> : status === "waiting" ? <Hourglass size={14} /> : status === "rejected" ? <X size={14} /> : <LoaderCircle size={14} className="animate-spin" />}
                  </span>
                  <span className="sr-only">{statusLabel[status]}</span>
                  <span className={status === "waiting" ? "bg-hold px-1" : "text-muted"}>{entry.log}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </>
  );
}
