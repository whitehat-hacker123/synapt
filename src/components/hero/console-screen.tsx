"use client";

import { Check, Hourglass, LoaderCircle, MousePointer2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { CURSOR_IN, PRESS, type Playback } from "./use-playback";
import { color, Graph } from "./workflows";
import { useDict } from "@/i18n/client";
import type { Dictionary } from "@/i18n/en";

/** Virtual size of the laptop display: the 16-inch panel's 1.547 aspect. */
export const SCREEN = { w: 1120, h: 724 };

export const headline = (p: Playback, words: Dictionary["hero"]["headline"]) =>
  p.waiting ? p.scenario.question : p.rejected ? words.rejected : p.finished ? words.done : p.decision ? words.approved : words.working;

const note = (p: Playback, words: Dictionary["hero"]["note"]) =>
  p.rejected ? words.rejected : p.finished ? words.done : p.decision ? words.approved : words.working;

/** The Synapt console as it appears on the laptop. Every pixel position is relative to SCREEN. */
export function ConsoleScreen({ play, onHold }: { play: Playback; onHold: (held: boolean) => void }) {
  const { scenario, statuses, index, t, step, waiting, rejected, own } = play;
  const hero = useDict().hero;
  const { scenarios, status: statusLabel, console: words } = hero;
  const log = scenario.steps.filter((_, i) => statuses[i] !== "idle").slice(-5);
  const rejectDemo = index === scenarios.length - 1;
  const cursorOn = own === null && t >= CURSOR_IN && t < PRESS + 900;
  const target = rejectDemo ? { x: 986, y: 480 } : { x: 842, y: 480 };

  return (
    <div className="relative flex flex-col overflow-hidden rounded-t-[18px] bg-bg text-left text-fg select-none" style={{ width: SCREEN.w, height: SCREEN.h }}>
      <div className="flex h-8 shrink-0 items-center justify-between bg-black px-5 text-[13px] text-muted">
        <span className="font-semibold text-fg">{words.title}</span>
        <span>{words.workspace}</span>
      </div>
      <div className="absolute top-0 left-1/2 z-10 h-7 w-36 -translate-x-1/2 rounded-b-xl bg-black" aria-hidden="true">
        <span className="absolute top-2.5 left-1/2 size-2 -translate-x-1/2 rounded-full bg-[#16161c]" />
      </div>

      <div className="flex min-h-0 flex-1 border-t border-line">
        <aside className="w-[220px] shrink-0 border-r border-line bg-panel p-4" aria-label={words.runs}>
          <p className="text-[15px] text-muted">{words.runs}</p>
          <ul className="mt-3 space-y-2">
            {scenarios.map((item, i) => (
              <li key={item.name} className={cn("rounded-sm border px-3 py-3", i === index ? "border-fg/60 bg-raised" : "border-line")}>
                <p className="text-[18px] font-semibold">{item.name}</p>
                <p className="mt-1 text-[15px] text-muted">
                  {i === index ? statusLabel[waiting ? "waiting" : rejected ? "rejected" : play.finished ? "done" : "running"] : i < index ? (i === scenarios.length - 1 ? statusLabel.rejected : statusLabel.done) : words.queued}
                </p>
              </li>
            ))}
          </ul>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <p className="border-b border-line px-5 py-4 text-[19px] leading-snug font-medium">{scenario.prompt}</p>
          <div className="grid min-h-0 flex-1 place-items-center overflow-hidden">
            <Graph layout="tall" steps={scenario.steps} statuses={statuses} className="h-[420px] w-full" />
          </div>
          <ol className="h-[150px] shrink-0 space-y-0 overflow-hidden border-t border-line bg-panel px-5 py-3 font-mono text-[14px] leading-6" aria-label={words.log}>
            {log.map((entry) => {
              const status = statuses[scenario.steps.indexOf(entry)];
              return (
                <li key={entry.label} className="flex items-center gap-2.5">
                  <span className="shrink-0" style={{ color: status === "waiting" ? "var(--color-fg)" : color[status] }}>
                    {status === "done" ? <Check size={15} /> : status === "waiting" ? <Hourglass size={15} /> : status === "rejected" ? <X size={15} /> : <LoaderCircle size={15} className="animate-spin" />}
                  </span>
                  <span className={cn("truncate", status === "waiting" ? "bg-hold px-1 text-ink" : "text-muted")}>{entry.log}</span>
                </li>
              );
            })}
          </ol>
        </section>

        <aside className="w-[340px] shrink-0 border-l border-line p-4" aria-label={words.approval}>
          <div
            className={cn("approval relative h-[500px] !p-6 transition-colors duration-300", waiting ? "bg-hold" : "bg-panel")}
            onPointerEnter={() => onHold(true)}
            onPointerLeave={() => onHold(false)}
          >
            <p className="text-[15px]">{hero.step(Math.min(step + 1, 5), 5)}</p>
            <h2 className="mt-3 text-[34px] leading-[1.05] font-[780] tracking-tight [font-stretch:80%]">{headline(play, hero.headline)}</h2>
            {waiting ? (
              <ul className="mt-5 divide-y divide-fg/25 border-y border-fg/25 text-[17px] leading-snug">
                {scenario.evidence.map((item) => (
                  <li key={item} className="py-3">{item}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-[17px] text-muted">{note(play, hero.note)}</p>
            )}
          </div>
        </aside>
      </div>

      {waiting && (
        <div className="absolute flex gap-3" style={{ left: 804, top: 462 }} onPointerEnter={() => onHold(true)} onPointerLeave={() => onHold(false)}>
          <button type="button" className={cn("btn btn-approve w-[132px] !bg-ink !text-white text-[17px]", own === null && !rejectDemo && t >= PRESS && "scale-95")} onClick={() => play.decide("approved")}>{hero.approve}</button>
          <button type="button" className={cn("btn btn-reject w-[132px] !border-ink/50 !text-ink text-[17px]", own === null && rejectDemo && t >= PRESS && "scale-95")} onClick={() => play.decide("rejected")}>{hero.reject}</button>
        </div>
      )}

      {/* The demo reviewer: shows that a person, not a timeout, makes the call. */}
      <div
        aria-hidden="true"
        className={cn("pointer-events-none absolute top-0 left-0 z-20 transition-[transform,opacity] duration-350 ease-[cubic-bezier(.45,0,.55,1)]", cursorOn ? "opacity-100" : "opacity-0")}
        style={{ transform: cursorOn ? `translate(${target.x}px, ${target.y}px)` : "translate(720px, 640px)" }}
      >
        <MousePointer2 size={34} className="fill-white text-black" />
        <span className="ml-6 block rounded-sm bg-white px-2 py-1 text-[14px] font-semibold whitespace-nowrap text-black">{words.reviewer}</span>
      </div>
    </div>
  );
}
