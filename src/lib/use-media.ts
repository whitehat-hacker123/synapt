"use client";

import { useSyncExternalStore } from "react";

export const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";
export const WIDE_QUERY = "(min-width: 1024px)";

/** True when the query matches. False on the server and during hydration. */
export function useMedia(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Scroll-linked scenes are for wide screens that allow motion. Everything else keeps its timed or still form. */
export function useScrollScenes() {
  const wide = useMedia(WIDE_QUERY);
  const motionOk = useMedia(MOTION_QUERY);
  return wide && motionOk;
}
