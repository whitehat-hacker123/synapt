"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/lib/utils";
import { useScrollScenes } from "@/lib/use-media";

/*
 * A thin line down the right edge: the page read as one run. It fills with the reading line
 * (the middle of the screen), each section is a square that turns green once passed, and the last
 * one, the approval request, turns amber and is where the run stops. Hidden while the pinned hero
 * has its own progress, and decorative only (aria-hidden).
 */
const clamp = (n: number) => Math.min(1, Math.max(0, n));

type Layout = { tops: number[]; start: number; span: number };

export function ScrollRail() {
  const on = useScrollScenes();
  if (!on) return null;
  return <Rail />;
}

function Rail() {
  const { scrollY } = useScroll();
  const layout = useRef<Layout>({ tops: [], start: 0, span: 1 });
  const [fractions, setFractions] = useState<number[]>([]);
  const [passed, setPassed] = useState(0);
  const fill = useMotionValue(0);
  const opacity = useMotionValue(0);

  const update = (y: number) => {
    const { tops, start, span } = layout.current;
    if (!tops.length) return;
    const reading = y + window.innerHeight / 2;
    fill.set(clamp((reading - start) / span));
    opacity.set(clamp((reading - start + window.innerHeight * 0.5) / (window.innerHeight * 0.4)));
    setPassed(tops.filter((top) => reading >= top).length);
  };

  useEffect(() => {
    const measure = () => {
      const sections = [...document.querySelectorAll<HTMLElement>("main > section:not(.hero-pin)")];
      if (!sections.length) return;
      const tops = sections.map((section) => section.getBoundingClientRect().top + window.scrollY);
      const start = tops[0];
      const span = Math.max(1, document.documentElement.scrollHeight - window.innerHeight / 2 - start);
      layout.current = { tops, start, span };
      setFractions(tops.map((top) => clamp((top - start) / span)));
      update(window.scrollY);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    return () => observer.disconnect();
    // `update` only touches refs and motion values.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(scrollY, "change", update);

  const last = fractions.length - 1;
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-20 right-2 bottom-8 z-40 hidden w-2 lg:block"
      style={{ opacity }}
    >
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-line" />
      <motion.div className="absolute inset-y-0 left-1/2 w-px origin-top -translate-x-1/2 bg-run" style={{ scaleY: fill }} />
      {fractions.map((f, i) => {
        const done = i < passed;
        return (
          <span
            key={i}
            className={cn(
              "absolute left-0 size-2 border transition-colors duration-300 ease-out",
              done ? (i === last ? "border-hold bg-hold" : "border-done bg-done") : "border-line bg-raised",
            )}
            style={{ top: `calc(${f * 100}% - 4px)` }}
          />
        );
      })}
    </motion.div>
  );
}
