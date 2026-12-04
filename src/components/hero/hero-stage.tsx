"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { ConsoleScreen, headline } from "./console-screen";
import { chapterAt, CHAPTER_STOPS, copyAt, smooth, suckAt, TO_CENTRE, TO_LEFT, veilAt, zoomAt } from "./scroll";
import { usePlayback } from "./use-playback";
import { APPROVAL, color, DONE, Graph, scenarios } from "./workflows";

const LaptopScene = dynamic(() => import("./laptop-scene"), { ssr: false });

/** What each scenario says beside the laptop. One line per phase: work, draft, decision. */
const story = [
  { title: "Refunds, checked before they go out.", lines: ["Reads the order and shipping record.", "Drafts the refund under policy.", "Waits for an agent to approve $38."] },
  { title: "412 invoices. 7 questions for you.", lines: ["Matches every invoice to dispatch.", "405 agree and need nothing.", "Asks before holding the other 7."] },
  { title: "Admin rights need a yes.", lines: ["Plans 6 accounts for the new hire.", "Flags the 1 admin right.", "Rejected means nothing runs."] },
];

const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";
const WIDE_QUERY = "(min-width: 1024px)";

function useMedia(query: string) {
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

let webgl: boolean | undefined;
const hasWebGL = () => (webgl ??= !!document.createElement("canvas").getContext("webgl2"));
const noSubscribe = () => () => {};

class SceneBoundary extends Component<{ onError: () => void; children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function HeroStage({ children }: { children: React.ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState<boolean | null>(null);
  const [held, setHeld] = useState(false);
  const [broken, setBroken] = useState(false);
  const [intro, setIntro] = useState(true);
  const [chapter, setChapter] = useState(-1);

  const motionOk = useMedia(MOTION_QUERY);
  const wide = useMedia(WIDE_QUERY);
  const gl = useSyncExternalStore(noSubscribe, hasWebGL, () => true);
  const failed = broken || !gl;
  const three = wide && motionOk && !failed;

  /* With reduced motion nothing plays until the visitor asks. */
  const isPaused = paused ?? !motionOk;
  /* Inside a scroll chapter its workflow repeats; elsewhere the three play in turn. */
  const play = usePlayback(visible && !isPaused && !held, three && chapter >= 0);
  const { select } = play;

  /* Entering a chapter starts its workflow from the top (or shows its decision, if paused). */
  const pausedRef = useRef(isPaused);
  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);
  useEffect(() => {
    if (three && chapter >= 0) select(chapter, pausedRef.current ? 4000 : 0);
  }, [three, chapter, select]);

  useEffect(() => {
    if (!window.matchMedia(MOTION_QUERY).matches) select(0, 4000);
  }, [select]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(section.current!);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start 64px", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setIntro(p < TO_CENTRE[1] * 0.7);
    setChapter(chapterAt(p));
  });

  const background = useTransform(scrollYProgress, [0, TO_CENTRE[1]], ["#1d1d22", "#000000"]);
  const introOpacity = useTransform(scrollYProgress, [0.008, 0.075], [1, 0]);
  const introY = useTransform(scrollYProgress, [0.008, 0.075], [0, -90]);
  const veil = useTransform(scrollYProgress, veilAt);
  /* The controls step back while the display fills the view. */
  const controlsOpacity = useTransform(scrollYProgress, (p) => 1 - zoomAt(p).zoom * 0.9);
  /* The explanation shrinks toward the display as the camera dives into it. */
  const copyX = useTransform(scrollYProgress, (p) => `${suckAt(p) * -150}%`);
  const copyScale = useTransform(scrollYProgress, (p) => 1 - suckAt(p) * 0.85);
  const titleOpacity = useTransform(scrollYProgress, (p) => copyAt(p, 0));
  const line1 = useTransform(scrollYProgress, (p) => copyAt(p, 1));
  const line2 = useTransform(scrollYProgress, (p) => copyAt(p, 2));
  const line3 = useTransform(scrollYProgress, (p) => copyAt(p, 3));
  const lineOpacity = [line1, line2, line3];

  /* The glow follows the laptop: right of the headline, centred, then left. */
  const glowX = useTransform(scrollYProgress, (p) => {
    const centre = smooth(p, ...TO_CENTRE);
    return `${27 * (1 - centre) - 14 * smooth(p, ...TO_LEFT)}%`;
  });
  const glowState = play.waiting ? "waiting" : play.rejected ? "rejected" : play.finished ? "done" : "running";

  /* In the pinned scene a workflow button scrolls to its chapter, so screen and text stay together. */
  const choose = (i: number) => {
    if (!three) return play.select(i, isPaused ? 4000 : 0);
    const el = section.current!;
    const range = el.offsetHeight - el.firstElementChild!.clientHeight;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64 + range * CHAPTER_STOPS[i], behavior: "instant" });
    play.select(i, isPaused ? 4000 : 0);
  };

  const phase = play.step >= APPROVAL ? 2 : play.step >= 2 ? 1 : 0;
  const copy = story[play.index];

  const controls = (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Workflow demo controls">
      {scenarios.map((item, i) => (
        <button
          key={item.name}
          type="button"
          aria-pressed={i === play.index}
          onClick={() => choose(i)}
          className={cn("min-h-11 cursor-pointer border-b-2 px-3 text-sm font-semibold", i === play.index ? "border-fg text-fg" : "border-line text-muted hover:text-fg")}
        >
          {item.name}
        </button>
      ))}
      <button type="button" className="btn btn-ghost gap-2" onClick={() => setPaused(!isPaused)}>
        {isPaused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
        {isPaused ? "Play demo" : "Pause demo"}
      </button>
    </div>
  );

  return (
    <motion.section
      ref={section}
      data-3d={failed ? "off" : "on"}
      className="hero-pin relative border-b border-fg"
      style={three ? { backgroundColor: background } : undefined}
    >
      <div className="hero-stage">
        <motion.div
          className={cn("hero-intro frame py-10 sm:py-14", three && !intro && "pointer-events-none invisible")}
          style={three ? { opacity: introOpacity, y: introY } : undefined}
        >
          {children}
        </motion.div>

        {three ? (
          <>
            <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ x: glowX }}>
              <div
                className="state-glow absolute top-[2%] left-[5%] h-[96%] w-[90%]"
                style={{ backgroundColor: color[glowState], opacity: glowState === "rejected" ? 0.16 : 0.34 }}
              />
            </motion.div>
            {/* A second, smaller light behind the explanation, so its glass reads as glass. */}
            <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ opacity: titleOpacity }}>
              <div
                className="state-glow absolute top-[8%] -right-[6%] h-[58%] w-[34%]"
                style={{ backgroundColor: color[glowState], opacity: glowState === "rejected" ? 0.18 : 0.42 }}
              />
            </motion.div>
            <div className="absolute inset-0">
              <SceneBoundary onError={() => setBroken(true)}>
                <LaptopScene progress={scrollYProgress} screen={screen} />
              </SceneBoundary>
              {/* Hidden until the scene has placed it on the laptop display. */}
              <div ref={screen} className="invisible absolute top-0 left-0 origin-top-left">
                <ConsoleScreen play={play} onHold={setHeld} />
              </div>
              <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: veil }} />
            </div>
            {/* Opacity sits on the glass itself: a faded ancestor would stop the blur from seeing the scene. */}
            <div className="pointer-events-none absolute top-1/2 right-[3%] z-10 w-[33%] -translate-y-1/2">
              <motion.div className="glass p-7 xl:p-9" style={{ x: copyX, scale: copyScale, opacity: titleOpacity }}>
                <h2 className="heading max-xl:!text-4xl">{copy.title}</h2>
                <ul className="mt-8 space-y-4">
                  {copy.lines.map((line, i) => (
                    <motion.li key={line} style={{ opacity: lineOpacity[i] }}>
                      <span className={cn("block border-l-2 pl-4 text-lg transition-colors", i === phase ? "border-fg text-fg" : "border-fg/20 text-muted")}>{line}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex justify-center">
              <motion.div className="glass pointer-events-auto flex items-center gap-4 p-1.5" style={{ opacity: controlsOpacity }}>
                {controls}
                <a href="#tasks" className="btn btn-ghost">Skip demo</a>
              </motion.div>
            </div>
          </>
        ) : (
          /* Narrow screens, reduced motion and no WebGL: the same run as a flat card and graph. */
          <div className="frame pb-10">
            <h2 className="title">{copy.title}</h2>
            <ul className="mt-3 text-muted">
              {copy.lines.map((line) => <li key={line}>{line}</li>)}
            </ul>
            <div className={cn("approval mt-6 min-h-[21rem] max-w-xl transition-colors", play.waiting ? "bg-hold" : "bg-panel")}>
              <p className="font-medium">{play.scenario.prompt}</p>
              <p className="mt-4 text-sm">Step {Math.min(play.step + 1, DONE)} of {DONE}</p>
              <h3 className="mt-2 text-3xl leading-none font-[780] [font-stretch:80%]">{headline(play)}</h3>
              {play.waiting && (
                <>
                  <ul className="mt-4 divide-y divide-fg/25 border-y border-fg/25 text-sm">
                    {play.scenario.evidence.map((item) => <li key={item} className="py-2">{item}</li>)}
                  </ul>
                  <div className="mt-5 flex gap-3">
                    <button type="button" className="btn btn-approve" onClick={() => play.decide("approved")}>Approve</button>
                    <button type="button" className="btn btn-reject" onClick={() => play.decide("rejected")}>Reject</button>
                  </div>
                </>
              )}
              {play.rejected && <p className="mt-4 text-muted">Nothing was executed.</p>}
            </div>
            <div className="mt-5">{controls}</div>
            <Graph layout="tall" steps={play.scenario.steps} statuses={play.statuses} className="mt-6 w-full max-w-sm" />
          </div>
        )}
      </div>
    </motion.section>
  );
}
