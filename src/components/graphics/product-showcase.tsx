"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useInView } from "motion/react";
import { Check, FileText, LoaderCircle, Pause, Play, RotateCw, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Three product scenes that play themselves while on screen. Each is one loop of `LOOP` ticks,
 * and the finished picture is the last tick (also what reduced motion shows). All data is sample data.
 */
const TICK = 100;
const LOOP = 90;

const REDUCED = "(prefers-reduced-motion: reduce)";

/* False on the server and during hydration, so both render the same markup first. */
export function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(REDUCED);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
}

function useScene(playing: boolean) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!inView || !playing || reduced) return;
    const timer = setInterval(() => setT((v) => (v + 1) % LOOP), TICK);
    return () => clearInterval(timer);
  }, [inView, playing, reduced]);
  return { ref, t: reduced ? LOOP - 1 : t };
}

function Scene({ playing, title, body, className, children }: {
  playing: boolean;
  title: string;
  body: string;
  className?: string;
  children: (t: number) => React.ReactNode;
}) {
  const { ref, t } = useScene(playing);
  return (
    <article ref={ref} className={cn("flex min-w-0 flex-col rounded-sm border border-line bg-panel", className)}>
      <div className="p-6 sm:p-10">
        <h3 className="heading">{title}</h3>
        <p className="lead mt-3 max-w-[44ch]">{body}</p>
      </div>
      <div className="min-w-0 flex-1 px-4 pb-4 sm:px-10 sm:pb-10">{children(t)}</div>
    </article>
  );
}

const sources = [
  { name: "Supplier contract", field: "Amount due", value: "$1,280", finding: "Matches the amount in the contract" },
  { name: "Receiving log", field: "Units received", value: "40 of 40", finding: "Confirmed 40 units received" },
  { name: "Payment history", field: "Same invoice", value: "None", finding: "No prior payment for the same invoice" },
];

function Evidence({ t }: { t: number }) {
  const checked = (i: number) => t >= 18 + i * 14;
  const reading = (i: number) => !checked(i) && t >= 4 + i * 14;
  const asking = t >= 50;
  const approved = t >= 72;
  return (
    <div className="grid gap-4 md:grid-cols-[1fr_4rem_1.15fr] md:items-center md:gap-0">
      <ul className="space-y-3">
        {sources.map((source, i) => (
          <li
            key={source.name}
            className={cn("rounded-sm border bg-bg p-4 transition-colors duration-500", checked(i) ? "border-done" : reading(i) ? "border-run" : "border-line")}
          >
            <p className="flex items-center gap-2 text-sm text-muted">
              <FileText size={15} aria-hidden="true" /> {source.name}
              <span className="ml-auto">
                {checked(i) ? <Check size={16} className="text-done" /> : reading(i) ? <LoaderCircle size={16} className="animate-spin text-run" /> : null}
              </span>
            </p>
            <p className="mt-3 flex items-baseline justify-between gap-3">
              <span className="text-sm">{source.field}</span>
              <span className="font-mono text-lg">{source.value}</span>
            </p>
            <div className="mt-2 h-px bg-line">
              <div className={cn("h-px transition-[width] duration-[1400ms] ease-linear", checked(i) ? "bg-done" : "bg-run")} style={{ width: checked(i) || reading(i) ? "100%" : "0%" }} />
            </div>
          </li>
        ))}
      </ul>
      {/* Each source feeds the one request. */}
      <svg viewBox="0 0 64 300" preserveAspectRatio="none" className="hidden h-full w-full md:block" aria-hidden="true">
        {[50, 150, 250].map((y, i) => (
          <path key={y} d={`M0,${y} C32,${y} 32,150 64,150`} fill="none" vectorEffect="non-scaling-stroke" strokeWidth="1.5" stroke={checked(i) ? "var(--color-done)" : "var(--color-line)"} />
        ))}
      </svg>
      <div className={cn("approval min-h-[21rem] transition-colors duration-500", asking && !approved ? "bg-hold" : "border border-line bg-bg")}>
        <p className="text-sm">{approved ? "Approved by a person" : asking ? "Waiting for your approval" : "Checking the evidence"}</p>
        <p className="mt-2 text-3xl font-[780] tracking-tight [font-family:var(--font-display)] [font-stretch:80%]">Wire $1,280 to supplier</p>
        <ul className="mt-5 divide-y divide-fg/20 border-y border-fg/20 text-sm">
          {sources.map((source, i) => (
            <li key={source.finding} className={cn("py-3 transition-opacity duration-500", checked(i) ? "opacity-100" : "opacity-25")}>{source.finding}</li>
          ))}
        </ul>
        <p
          className={cn(
            "mt-5 flex min-h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all duration-300",
            approved ? "border border-done text-done" : asking ? "bg-ink text-white" : "border border-line text-muted",
            t >= 69 && !approved && "scale-95",
          )}
        >
          {approved ? <><Check size={16} aria-hidden="true" /> Payment approved</> : "Approve payment"}
        </p>
      </div>
    </div>
  );
}

/* Sample runs per hour. Integer math only, so server and browser agree. */
const hours = Array.from({ length: 24 }, (_, i) => {
  const hour = (18 + i) % 24;
  const office = hour >= 9 && hour <= 18 ? 42 : 14;
  return { hour, runs: office + ((hour * 13) % 17), held: hour === 22 || hour === 2 || hour === 5 };
});

function Night({ t }: { t: number }) {
  const now = Math.min(24, Math.floor(t / 3));
  const shown = hours.slice(0, now);
  const held = shown.filter((h) => h.held).length;
  const handled = shown.reduce((sum, h) => sum + h.runs, 0) - held;
  const clock = String((18 + Math.min(now, 23)) % 24).padStart(2, "0");
  return (
    <div className="rounded-sm border border-line bg-bg p-4 sm:p-5">
      <div className="flex items-end justify-between gap-4">
        <p className="font-mono text-4xl tabular-nums">{clock}:00</p>
        <p className="text-right text-sm text-muted">Sample day</p>
      </div>
      <div className="mt-5 flex h-36 items-end gap-[3px]" role="img" aria-label="Sample chart: runs continue through the night, and three items wait for a person in the morning">
        {hours.map((h, i) => (
          <div key={h.hour} className="relative flex h-full flex-1 items-end">
            <div
              className={cn("w-full rounded-t-[2px] transition-[height] duration-300", i < now ? "bg-run" : "bg-raised")}
              style={{ height: i < now ? `${(h.runs / 60) * 100}%` : "6%" }}
            />
            {h.held && i < now && <span className="absolute top-0 left-1/2 size-2.5 -translate-x-1/2 bg-hold" />}
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-xs text-muted">
        <span>18:00</span>
        <span>Night</span>
        <span>06:00</span>
        <span>Office hours</span>
        <span>17:00</span>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-px bg-line">
        <div className="bg-bg pt-4">
          <dt className="text-sm text-muted">Handled on arrival</dt>
          <dd className="mt-1 text-3xl font-bold tabular-nums">{handled}</dd>
        </div>
        <div className="bg-bg pt-4 pl-4">
          <dt className="text-sm text-muted">Held for a person</dt>
          <dd className={cn("mt-1 inline-block text-3xl font-bold tabular-nums", held > 0 && "bg-hold px-2 text-ink")}>{held}</dd>
        </div>
      </dl>
    </div>
  );
}

const steps = ["Look up order", "Cancel payment", "Send notice"];

function Retry({ t }: { t: number }) {
  const failed = t >= 34 && t < 50;
  const retrying = t >= 50 && t < 68;
  const state = (i: number) => {
    if (i === 0) return t >= 18 ? "done" : "running";
    if (i === 1) return t >= 68 ? "done" : retrying ? "retrying" : failed ? "failed" : t >= 18 ? "running" : "idle";
    return t >= 82 ? "done" : t >= 68 ? "running" : "idle";
  };
  const label = { idle: "Queued", running: "Running", failed: "Timed out", retrying: "Retrying this step only", done: "Done" };
  return (
    <div className="rounded-sm border border-line bg-bg p-4 sm:p-5">
      <ol className="space-y-3">
        {steps.map((name, i) => {
          const s = state(i);
          return (
            <li
              key={name}
              className={cn(
                "flex items-center gap-3 rounded-sm border p-4 transition-colors duration-300",
                s === "done" ? "border-done" : s === "failed" ? "border-fail" : s === "idle" ? "border-line" : "border-run",
              )}
            >
              <span className={cn("shrink-0", s === "done" ? "text-done" : s === "failed" ? "text-fail" : s === "idle" ? "text-muted" : "text-run")}>
                {s === "done" ? <Check size={20} /> : s === "failed" ? <TriangleAlert size={20} /> : s === "retrying" ? <RotateCw size={20} className="animate-spin" /> : <LoaderCircle size={20} className={s === "running" ? "animate-spin" : undefined} />}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{name}</span>
                <span className="block text-sm text-muted">{label[s]}</span>
              </span>
              {i === 0 && t >= 50 && <span className="ml-auto rounded-sm border border-line px-2 py-1 text-xs text-muted">Kept, not repeated</span>}
            </li>
          );
        })}
      </ol>
      <p className="mt-4 font-mono text-xs text-muted">
        {t >= 82 ? "Run complete. 1 step retried, 0 repeated." : t >= 34 ? "Resuming from the point of failure." : "Each step saves its result."}
      </p>
    </div>
  );
}

export function ProductShowcase() {
  const [playing, setPlaying] = useState(true);
  const reduced = useReducedMotion();
  return (
    <>
      <div className="grid gap-4 lg:grid-cols-2">
        <Scene playing={playing} className="lg:col-span-2" title="Asks with evidence" body="Every approval request carries the material the agent checked.">
          {(t) => <Evidence t={t} />}
        </Scene>
        <Scene playing={playing} title="Same speed at night" body="Work is handled the moment it arrives, and only items needing approval are gathered for the morning.">
          {(t) => <Night t={t} />}
        </Scene>
        <Scene playing={playing} title="Retry only what failed" body="Finished work is never repeated. If a run is interrupted, it picks up where it stopped.">
          {(t) => <Retry t={t} />}
        </Scene>
      </div>
      <div className="mt-6 flex flex-wrap justify-between gap-3">
        {!reduced && (
          <button type="button" className="btn btn-ghost gap-2" onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            {playing ? "Pause scenes" : "Play scenes"}
          </button>
        )}
        <Link href="/product" className="btn btn-solid ml-auto">Explore the product</Link>
      </div>
    </>
  );
}
