type Step = { label: string; log: string };

export const scenarios: { name: string; prompt: string; question: string; evidence: string[]; steps: Step[] }[] = [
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

export const levels = [0, 1, 1, 2, 3, 4];
const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [4, 5]];
export const APPROVAL = 3;
export const DONE = 5;

export type Status = "idle" | "running" | "waiting" | "done" | "rejected";
export type Decision = "approved" | "rejected" | null;

export const color: Record<Status, string> = {
  idle: "var(--color-line)",
  running: "var(--color-run)",
  waiting: "var(--color-hold)",
  done: "var(--color-done)",
  rejected: "var(--color-fg)",
};
export const statusLabel: Record<Status, string> = {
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

export function Graph({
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
