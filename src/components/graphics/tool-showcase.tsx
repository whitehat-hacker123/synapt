"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { Check, CreditCard, Database, Mail, MessageSquare, Pause, Play, type LucideIcon } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "./product-showcase";

/*
 * One refund request, followed through the tools a team already uses. The screens are drawn in code
 * with sample data and generic tool names. Each tool holds the stage for `HOLD` ticks.
 */
const TICK = 100;
const HOLD = 45;

type Tool = { name: string; icon: LucideIcon; address: string; action: string };

const tools: Tool[] = [
  { name: "Email", icon: Mail, address: "Support inbox", action: "Reads the request and finds the order number" },
  { name: "Database", icon: Database, address: "Orders table", action: "Looks up the order and its delivery date" },
  { name: "Payments", icon: CreditCard, address: "Refunds", action: "Prepares the refund and waits for approval" },
  { name: "Chat", icon: MessageSquare, address: "#support-refunds", action: "Tells the team what happened" },
];

function Inbox({ t }: { t: number }) {
  return (
    <div className="grid h-full md:grid-cols-[15rem_1fr]">
      <ul className="hidden border-r border-line text-sm md:block">
        {[
          ["Where is my order?", "Delayed delivery", true],
          ["Invoice copy", "Billing question", false],
          ["Change of address", "Account", false],
        ].map(([subject, tag, open]) => (
          <li key={String(subject)} className={cn("border-b border-line p-4", open && "bg-raised")}>
            <p className="font-semibold">{subject}</p>
            <p className="mt-1 text-muted">{tag}</p>
          </li>
        ))}
      </ul>
      <div className="p-5 sm:p-7">
        <p className="text-sm text-muted">From alex@example.com</p>
        <p className="title mt-2">Where is my order?</p>
        <p className="mt-4 max-w-[48ch] leading-relaxed">
          My order <mark className={cn("px-1 transition-colors duration-500", t >= 12 ? "bg-run text-ink" : "bg-transparent text-fg")}>#1042</mark> was
          promised last week and has not arrived. Can I get my money back?
        </p>
        <p className={cn("mt-6 inline-flex items-center gap-2 rounded-sm border border-run px-3 py-2 text-sm transition-opacity duration-500", t >= 20 ? "opacity-100" : "opacity-0")}>
          <Check size={15} className="text-run" aria-hidden="true" /> Refund request, order #1042
        </p>
      </div>
    </div>
  );
}

const orders = [
  ["#1041", "$22", "On time", "Delivered"],
  ["#1042", "$38", "4 days late", "In transit"],
  ["#1043", "$64", "On time", "Delivered"],
  ["#1044", "$19", "On time", "Packed"],
];

function Orders({ t }: { t: number }) {
  return (
    <div className="p-4 sm:p-7">
      <p className="rounded-sm border border-line bg-bg px-3 py-2.5 font-mono text-xs sm:text-sm">find order = #1042</p>
      <table className="mt-4 w-full text-left text-xs sm:text-sm">
        <thead className="text-muted">
          <tr className="border-b border-line">
            {["Order", "Paid", "Delivery", "Status"].map((head) => <th key={head} className="py-2.5 pr-2 font-medium">{head}</th>)}
          </tr>
        </thead>
        <tbody>
          {orders.map((row) => {
            const hit = row[0] === "#1042" && t >= 12;
            return (
              <tr key={row[0]} className={cn("border-b border-line transition-all duration-500", hit ? "bg-run/20" : t >= 12 && "opacity-35")}>
                {row.map((cell) => <td key={cell} className="py-2.5 pr-2 pl-1">{cell}</td>)}
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className={cn("mt-4 text-sm text-muted transition-opacity duration-500", t >= 24 ? "opacity-100" : "opacity-0")}>Delay confirmed against the promised date.</p>
    </div>
  );
}

function Payments({ t }: { t: number }) {
  const approved = t >= 30;
  return (
    <div className="grid h-full content-center gap-5 p-4 sm:p-7 md:grid-cols-2 md:items-center">
      <dl className="divide-y divide-line border-y border-line text-sm">
        {[["Order", "#1042"], ["Amount", "$38"], ["Reason", "Late delivery"], ["Status", approved ? "Refunded" : "Not sent"]].map(([term, value]) => (
          <div key={term} className="flex justify-between gap-3 py-3">
            <dt className="text-muted">{term}</dt>
            <dd className={cn("font-semibold", value === "Refunded" && "text-done")}>{value}</dd>
          </div>
        ))}
      </dl>
      <div className={cn("approval !p-5 transition-colors duration-500", approved ? "border border-done bg-bg" : "bg-hold")}>
        <p className="text-sm">{approved ? "Approved by a person" : "Waiting for approval"}</p>
        <p className="title mt-1">{approved ? "Refund $38" : "Refund $38?"}</p>
        <p className={cn("mt-4 flex min-h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold transition-transform", approved ? "text-done" : "bg-ink text-white", t >= 27 && !approved && "scale-95")}>
          {approved ? <><Check size={16} aria-hidden="true" /> Refund sent</> : "Approve"}
        </p>
      </div>
    </div>
  );
}

function Chat({ t }: { t: number }) {
  return (
    <div className="flex h-full flex-col justify-end gap-4 p-4 sm:p-7">
      <div className="flex gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-sm bg-raised text-sm font-bold">MK</span>
        <p className="text-sm leading-relaxed"><span className="font-semibold">Support lead</span><br />Anything on the late orders today?</p>
      </div>
      <div className={cn("flex gap-3 transition-all duration-500", t >= 10 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0")}>
        <span className="grid size-9 shrink-0 place-items-center rounded-sm bg-fg text-sm font-bold text-panel">S</span>
        <div className="min-w-0 flex-1 text-sm leading-relaxed">
          <p className="font-semibold">Synapt agent</p>
          <p>Order #1042 was 4 days late. $38 refunded after approval, and the customer has been told.</p>
          <ul className="mt-3 flex flex-wrap gap-2 text-xs text-muted">
            {["Email read", "Order checked", "Approved", "Refunded"].map((step, i) => (
              <li key={step} className={cn("flex items-center gap-1 rounded-sm border border-line px-2 py-1 transition-opacity duration-300", t >= 16 + i * 4 ? "opacity-100" : "opacity-0")}>
                <Check size={12} className="text-done" aria-hidden="true" /> {step}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="rounded-sm border border-line bg-bg px-3 py-3 text-sm text-muted">Message #support-refunds</p>
    </div>
  );
}

const screens = [Inbox, Orders, Payments, Chat];
const END = tools.length * HOLD - 1;

export function ToolShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!inView || !playing || reduced) return;
    const timer = setInterval(() => setTick((v) => (v >= END ? 0 : v + 1)), TICK);
    return () => clearInterval(timer);
  }, [inView, playing, reduced]);

  const current = Math.floor(tick / HOLD);
  /* With reduced motion each screen is shown finished. */
  const local = reduced ? HOLD - 1 : tick % HOLD;
  const tool = tools[current];
  const Screen = screens[current];

  return (
    <div ref={ref} className="overflow-hidden rounded-sm border border-line bg-panel">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-bg px-4 py-2">
        <Logo />
        <p className="hidden text-sm text-muted sm:block">Run: refund for order #1042 (sample)</p>
        {!reduced && (
          <button type="button" className="btn btn-ghost gap-2 px-3" onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            {playing ? "Pause tour" : "Play tour"}
          </button>
        )}
      </div>

      <div className="grid lg:grid-cols-[19rem_1fr]">
        <div className="grid grid-cols-2 border-line lg:block lg:border-r" role="group" aria-label="Connected tools">
          {tools.map(({ name, icon: Icon, action }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === current}
              /* A visitor's pick stays on screen, finished, until they press play. */
              onClick={() => {
                setPlaying(false);
                setTick(i * HOLD + HOLD - 1);
              }}
              className={cn("relative flex w-full cursor-pointer items-start gap-3 border-b border-line p-4 text-left lg:p-5", i === current ? "bg-raised" : "hover:bg-bg")}
            >
              <Icon size={20} aria-hidden="true" className={cn("mt-0.5 shrink-0", i < current ? "text-done" : i === current ? "text-run" : "text-muted")} />
              <span className="min-w-0">
                <span className="block font-semibold">{name}</span>
                <span className="mt-1 hidden text-sm leading-snug text-muted lg:block">{action}</span>
              </span>
              {i === current && <span className="absolute bottom-0 left-0 h-0.5 bg-run" style={{ width: `${((local + 1) / HOLD) * 100}%` }} />}
            </button>
          ))}
        </div>

        <div className="flex min-w-0 flex-col bg-panel">
          <p className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 text-sm sm:px-7">
            <span className="font-semibold">{tool.address}</span>
            <span className="flex items-center gap-2 text-muted">
              <span className="size-2 rounded-full bg-done" aria-hidden="true" /> Connected
            </span>
          </p>
          <p className="px-4 pt-3 text-sm text-muted lg:hidden">{tool.action}</p>
          <div className="h-[23rem] overflow-hidden">
            <Screen t={local} />
          </div>
        </div>
      </div>
    </div>
  );
}
