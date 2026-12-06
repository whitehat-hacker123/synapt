"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { Check, CreditCard, Database, Mail, MessageSquare, Pause, Play, type LucideIcon } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "./product-showcase";
import { useDict } from "@/i18n/client";

/*
 * One refund request, followed through the tools a team already uses. The screens are drawn in code
 * with sample data and generic tool names. Each tool holds the stage for `HOLD` ticks.
 */
const TICK = 100;
const HOLD = 45;

const icons: LucideIcon[] = [Mail, Database, CreditCard, MessageSquare];

function Inbox({ t }: { t: number }) {
  const d = useDict().tour;
  return (
    <div className="grid h-full md:grid-cols-[15rem_1fr]">
      <ul className="hidden border-r border-line text-sm md:block">
        {d.inbox.map(([subject, tag], i) => (
          <li key={subject} className={cn("border-b border-line p-4", i === 0 && "bg-raised")}>
            <p className="font-semibold">{subject}</p>
            <p className="mt-1 text-muted">{tag}</p>
          </li>
        ))}
      </ul>
      <div className="p-5 sm:p-7">
        <p className="text-sm text-muted">{d.from}</p>
        <p className="title mt-2">{d.subject}</p>
        <p className="mt-4 max-w-[48ch] leading-relaxed">
          {d.mailBefore}<mark className={cn("px-1 transition-colors duration-500", t >= 12 ? "bg-run text-ink" : "bg-transparent text-fg")}>#1042</mark>
          {d.mailAfter}
        </p>
        <p className={cn("mt-6 inline-flex items-center gap-2 rounded-sm border border-run px-3 py-2 text-sm transition-opacity duration-500", t >= 20 ? "opacity-100" : "opacity-0")}>
          <Check size={15} className="text-run" aria-hidden="true" /> {d.tagged}
        </p>
      </div>
    </div>
  );
}

function Orders({ t }: { t: number }) {
  const d = useDict().tour;
  return (
    <div className="p-4 sm:p-7">
      <p className="rounded-sm border border-line bg-bg px-3 py-2.5 font-mono text-xs sm:text-sm">{d.query}</p>
      <table className="mt-4 w-full text-left text-xs sm:text-sm">
        <thead className="text-muted">
          <tr className="border-b border-line">
            {d.columns.map((head) => <th key={head} className="py-2.5 pr-2 font-medium">{head}</th>)}
          </tr>
        </thead>
        <tbody>
          {d.orders.map((row) => {
            const hit = row[0] === "#1042" && t >= 12;
            return (
              <tr key={row[0]} className={cn("border-b border-line transition-all duration-500", hit ? "bg-run/20" : t >= 12 && "opacity-35")}>
                {row.map((cell) => <td key={cell} className="py-2.5 pr-2 pl-1">{cell}</td>)}
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className={cn("mt-4 text-sm text-muted transition-opacity duration-500", t >= 24 ? "opacity-100" : "opacity-0")}>{d.delayed}</p>
    </div>
  );
}

function Payments({ t }: { t: number }) {
  const d = useDict().tour;
  const approved = t >= 30;
  return (
    <div className="grid h-full content-center gap-5 p-4 sm:p-7 md:grid-cols-2 md:items-center">
      <dl className="divide-y divide-line border-y border-line text-sm">
        {[[d.terms.order, "#1042"], [d.terms.amount, "$38"], [d.terms.reason, d.reason], [d.terms.status, approved ? d.refunded : d.notSent]].map(([term, value]) => (
          <div key={term} className="flex justify-between gap-3 py-3">
            <dt className="text-muted">{term}</dt>
            <dd className={cn("font-semibold", value === d.refunded && "text-done")}>{value}</dd>
          </div>
        ))}
      </dl>
      <div className={cn("approval !p-5 transition-colors duration-500", approved ? "border border-done bg-bg" : "bg-hold")}>
        <p className="text-sm">{approved ? d.approvedBy : d.waiting}</p>
        <p className="title mt-1">{approved ? d.refund : d.refundAsk}</p>
        <p className={cn("mt-4 flex min-h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold transition-transform", approved ? "text-done" : "bg-ink text-white", t >= 27 && !approved && "scale-95")}>
          {approved ? <><Check size={16} aria-hidden="true" /> {d.sent}</> : d.approve}
        </p>
      </div>
    </div>
  );
}

function Chat({ t }: { t: number }) {
  const d = useDict().tour;
  return (
    <div className="flex h-full flex-col justify-end gap-4 p-4 sm:p-7">
      <div className="flex gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-sm bg-raised text-sm font-bold">{d.leadInitials}</span>
        <p className="text-sm leading-relaxed"><span className="font-semibold">{d.lead}</span><br />{d.ask}</p>
      </div>
      <div className={cn("flex gap-3 transition-all duration-500", t >= 10 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0")}>
        <span className="grid size-9 shrink-0 place-items-center rounded-sm bg-fg text-sm font-bold text-panel">S</span>
        <div className="min-w-0 flex-1 text-sm leading-relaxed">
          <p className="font-semibold">{d.agent}</p>
          <p>{d.reply}</p>
          <ul className="mt-3 flex flex-wrap gap-2 text-xs text-muted">
            {d.trail.map((step, i) => (
              <li key={step} className={cn("flex items-center gap-1 rounded-sm border border-line px-2 py-1 transition-opacity duration-300", t >= 16 + i * 4 ? "opacity-100" : "opacity-0")}>
                <Check size={12} className="text-done" aria-hidden="true" /> {step}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="rounded-sm border border-line bg-bg px-3 py-3 text-sm text-muted">{d.message}</p>
    </div>
  );
}

const screens = [Inbox, Orders, Payments, Chat];
const END = screens.length * HOLD - 1;

export function ToolShowcase() {
  const d = useDict().tour;
  const { tools } = d;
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
        <p className="hidden text-sm text-muted sm:block">{d.run}</p>
        {!reduced && (
          <button type="button" className="btn btn-ghost gap-2 px-3" onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            {playing ? d.pause : d.play}
          </button>
        )}
      </div>

      <div className="grid lg:grid-cols-[19rem_1fr]">
        <div className="grid grid-cols-2 border-line lg:block lg:border-r" role="group" aria-label={d.group}>
          {tools.map(({ name, action }, i) => {
            const Icon = icons[i];
            return (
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
            );
          })}
        </div>

        <div className="flex min-w-0 flex-col bg-panel">
          <p className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 text-sm sm:px-7">
            <span className="font-semibold">{tool.address}</span>
            <span className="flex items-center gap-2 text-muted">
              <span className="size-2 rounded-full bg-done" aria-hidden="true" /> {d.connected}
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
