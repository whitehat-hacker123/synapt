"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { useDict } from "@/i18n/client";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "./product-showcase";
import { RATE } from "./savings-calculator";

/*
 * Hours handed back over one year, for three sample workloads at once, so a visitor finds their own
 * size without entering anything. The three share one scale and one clock. Plays once, then holds.
 */
const MINUTES = 8;
const WORKDAY_HOURS = 8;
const MONTH_MS = 300;
const END = 12 * MONTH_MS;

const teams = [400, 1200, 3000].map((tasks) => ({ tasks, monthly: (tasks * MINUTES * RATE) / 60 }));
const maxYear = Math.max(...teams.map((team) => team.monthly)) * 12;
const months = Array.from({ length: 12 }, (_, i) => i + 1);
const num = (n: number) => Math.round(n).toLocaleString("en-US");

export function TeamHours() {
  const dict = useDict();
  const d = dict.teamHours;
  const hrs = dict.race.hours;
  const ref = useRef<HTMLDivElement>(null);
  // Starts when the top passes just above mid-screen, whatever the screen height.
  const inView = useInView(ref, { once: true, margin: "0px 0px -45% 0px" });
  const reduced = useReducedMotion();
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    let frame = 0;
    let start: number | undefined;
    const tick = (now: number) => {
      start ??= now;
      const t = Math.min(END, now - start);
      setElapsed(t);
      if (t < END) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced]);

  const passed = (reduced ? END : elapsed) / MONTH_MS;
  const month = Math.floor(passed);

  return (
    <div ref={ref}>
      <div className="grid gap-px overflow-hidden rounded-sm border border-line bg-line lg:grid-cols-3">
        {teams.map((team) => (
          <div key={team.tasks} className="min-w-0 bg-panel p-5 sm:p-8">
            <h3 className="title">{d.workload(num(team.tasks))}</h3>
            <p className="sr-only">
              {d.sr(num(team.monthly), num(team.monthly * 12))}
            </p>
            <div aria-hidden="true">
              <p className="mt-4 font-display text-6xl font-[780] tabular-nums [font-stretch:80%] sm:text-7xl">{hrs(num(team.monthly * passed))}</p>
              <p className="mt-1 text-muted">{month === 12 ? d.inYear : d.byMonth(Math.max(1, month))}</p>
              <div className="mt-8 flex h-44 items-end gap-1 border-b border-line">
                {months.map((m) => (
                  <div
                    key={m}
                    className={cn("flex-1 transition-[height] duration-300 ease-out", m <= month && "bg-done")}
                    style={{ height: m <= month ? `${((team.monthly * m) / maxYear) * 100}%` : "0%" }}
                  />
                ))}
              </div>
              <p className="mt-2 flex justify-between text-xs text-muted">
                <span>{d.month(1)}</span>
                <span>{d.month(12)}</span>
              </p>
              <p className={cn("mt-5 border-t border-line pt-4 transition-opacity duration-300", month === 12 ? "opacity-100" : "opacity-0")}>
                <span className="font-semibold tabular-nums">{num((team.monthly * 12) / WORKDAY_HOURS)}</span>
                <span className="text-muted">{d.days(WORKDAY_HOURS)}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted">
        {d.note(MINUTES, RATE * 100)}
      </p>
    </div>
  );
}
