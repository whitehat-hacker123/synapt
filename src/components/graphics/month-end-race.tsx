"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useInView } from "motion/react";
import { Check, RotateCcw } from "lucide-react";
import { customers } from "@/content/customers";
import { useDict } from "@/i18n/client";
import { defaultLocale } from "@/i18n/config";
import { cn } from "@/lib/utils";

/*
 * The same month-end on one time scale. Both clocks start together and run at the same speed,
 * so the shorter job visibly finishes first. One second on screen is 12 hours of work.
 */
// The figures are the same in every language.
const customer = customers[defaultLocale].find((c) => c.slug === "hanbit-logistics")!;
const [time, checks] = customer.metrics;

const HOURS_PER_SECOND = 12;
const SUMMARY_MS = 200;

const PER_SQUARE = 10;
const COLS = 28;
const SQUARES = checks.before / PER_SQUARE;
const ROWS = Math.ceil(SQUARES / COLS);
const EXCEPTIONS = checks.after / PER_SQUARE;
// Scatters the squares a person still has to look at. 137 shares no factor with 420, so none repeat.
const exceptions = new Set(Array.from({ length: EXCEPTIONS }, (_, i) => (i * 137 + 29) % SQUARES));

const CELL = 40;
const GAP = 10;

const num = (n: number) => Math.round(n).toLocaleString("en-US");
const RACE_MS = (time.before / HOURS_PER_SECOND) * 1000; // plays the full "without" close
const hoursBack = time.before - time.after;
const fewer = Math.round((1 - checks.after / checks.before) * 100);

const reducedQuery = "(prefers-reduced-motion: reduce)";
function subscribeReduced(notify: () => void) {
  const media = window.matchMedia(reducedQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

function Squares({ progress, assisted }: { progress: number; assisted: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const filled = Math.floor(progress * SQUARES);

  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const css = getComputedStyle(document.documentElement);
    const color = (name: string) => css.getPropertyValue(name).trim();
    const idle = color("--color-raised");
    const hold = color("--color-hold");
    const done = color("--color-done");
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    for (let i = 0; i < SQUARES; i++) {
      ctx.fillStyle = i >= filled ? idle : !assisted || exceptions.has(i) ? hold : done;
      ctx.fillRect((i % COLS) * CELL, Math.floor(i / COLS) * CELL, CELL - GAP, CELL - GAP);
    }
  }, [filled, assisted]);

  return <canvas ref={ref} width={COLS * CELL - GAP} height={ROWS * CELL - GAP} className="mt-6 block h-auto w-full" aria-hidden="true" />;
}

function Lane({ title, hours, total, count, assisted }: { title: string; hours: number; total: number; count: number; assisted: boolean }) {
  const d = useDict().race;
  const progress = Math.min(1, hours / total);
  const finished = progress === 1;
  return (
    <div className="min-w-0 bg-panel p-5 sm:p-8">
      <h3 className="title">{title}</h3>
      <div aria-hidden="true">
        <p className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4">
          <span className="font-display text-6xl font-[780] tabular-nums [font-stretch:80%] sm:text-7xl">{d.hours(num(progress * total))}</span>
          <span className={cn("flex items-center gap-1.5 text-sm font-semibold text-done", !finished && "invisible")}>
            <Check size={16} /> {d.closed}
          </span>
        </p>
        <Squares progress={progress} assisted={assisted} />
        <p className="mt-4 text-muted tabular-nums">
          <span className="font-semibold text-fg">{num(progress * count)}</span>
          {d.checks}
        </p>
      </div>
      <p className="sr-only">
        {d.srLane(total, num(count))}
      </p>
    </div>
  );
}

export function MonthEndRace() {
  const d = useDict().race;
  const ref = useRef<HTMLDivElement>(null);
  // Starts when the top passes just above mid-screen. A share of the block would never be reached on short screens.
  const inView = useInView(ref, { once: true, margin: "0px 0px -45% 0px" });
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => false);
  const [elapsed, setElapsed] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    let frame = 0;
    let start: number | undefined;
    const tick = (now: number) => {
      start ??= now;
      const t = Math.min(RACE_MS, now - start);
      setElapsed(t);
      if (t < RACE_MS) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, run]);

  const t = reduced ? RACE_MS : elapsed;
  const hours = (t / RACE_MS) * time.before;
  const finished = t >= RACE_MS;

  return (
    <div ref={ref}>
      <div className="grid gap-px overflow-hidden rounded-sm border border-line bg-line lg:grid-cols-2">
        <Lane title={d.without} hours={hours} total={time.before} count={checks.before} assisted={false} />
        <Lane title={d.with} hours={hours} total={time.after} count={checks.after} assisted />
      </div>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
        <p
          className={cn("heading transition-opacity ease-out", finished ? "opacity-100" : "opacity-0")}
          style={{ transitionDuration: `${SUMMARY_MS}ms` }}
        >
          {d.summary(num(hoursBack), fewer)}
        </p>
        <button
          type="button"
          className="btn btn-ghost gap-2 motion-reduce:hidden"
          onClick={() => {
            setElapsed(0);
            setRun(run + 1);
          }}
        >
          <RotateCcw size={15} aria-hidden="true" /> {d.replay}
        </button>
      </div>
    </div>
  );
}
