"use client";

import { useCallback, useEffect, useState } from "react";
import { PLAYBACK_SPEED } from "@/lib/playback";
import { useDict } from "@/i18n/client";
import { defaultLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { APPROVAL, DONE, levels, type Decision, type Status } from "./workflows";

/** Timeline of one scenario, in timeline ms. Real time is this divided by PLAYBACK_SPEED. */
const TICK = 100;
const STARTS = [0, 1100, 2300, 3300];
export const CURSOR_IN = 6800;
export const PRESS = 7500;
const DECIDE = 7700;
const ISSUE = 8500;
const FINISH = 9500;
const LENGTH = 12000;
/** Every language has the same workflows, so the count does not depend on it. */
const COUNT = dictionaries[defaultLocale].hero.scenarios.length;
/** The reviewer in the demo turns down the last scenario, to show that nothing runs without a yes. */
const demoDecision = (index: number): Exclude<Decision, null> => (index === COUNT - 1 ? "rejected" : "approved");

/** With `repeat`, the current scenario starts over instead of moving to the next one. */
export function usePlayback(active: boolean, repeat: boolean) {
  const { scenarios } = useDict().hero;
  const [state, setState] = useState<{ index: number; t: number; own: Decision }>({ index: 0, t: 0, own: null });

  useEffect(() => {
    if (!active) return;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setState((s) =>
        s.t + TICK < LENGTH ? { ...s, t: s.t + TICK } : { index: repeat ? s.index : (s.index + 1) % COUNT, t: 0, own: null },
      );
    }, TICK / PLAYBACK_SPEED);
    return () => clearInterval(timer);
  }, [active, repeat]);

  const { index, t, own } = state;
  const decision: Decision = t >= DECIDE ? (own ?? demoDecision(index)) : null;
  const rejected = decision === "rejected";
  const step = decision === "approved" && t >= ISSUE ? (t >= FINISH ? DONE : DONE - 1) : STARTS.findLastIndex((at) => t >= at);
  const waiting = step === APPROVAL && decision === null;
  const finished = step === DONE;

  const statuses: Status[] = levels.map((level) => {
    if (level < step) return "done";
    if (level > step) return "idle";
    if (level === APPROVAL) {
      if (rejected) return "rejected";
      return decision === "approved" ? "running" : "waiting";
    }
    return "running";
  });

  const select = useCallback((next: number, at = 0) => setState({ index: next, t: at, own: null }), []);
  /** A visitor's own click overrides the demo reviewer. */
  const decide = useCallback((value: Exclude<Decision, null>) => setState((s) => ({ ...s, t: DECIDE, own: value })), []);

  return { index, t, step, waiting, finished, rejected, decision, statuses, own, select, decide, scenario: scenarios[index] };
}

export type Playback = ReturnType<typeof usePlayback>;
