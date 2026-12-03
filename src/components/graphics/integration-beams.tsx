"use client";

import { useRef, useState, type RefObject } from "react";
import { useReducedMotion } from "motion/react";
import { Calendar, CreditCard, Database, FileText, Mail, MessageSquare, type LucideIcon } from "lucide-react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { Logo } from "@/components/layout/logo";

type NodeProps = {
  icon: LucideIcon;
  label: string;
  ref: RefObject<HTMLButtonElement | null>;
  active: boolean;
  onSelect: () => void;
};

function Node({ icon: Icon, label, ref, active, onSelect }: NodeProps) {
  return (
    <button
      type="button"
      ref={ref}
      aria-pressed={active}
      onClick={onSelect}
      className={`relative z-10 flex w-20 cursor-pointer flex-col items-center gap-2 rounded-sm border py-3 sm:w-32 ${active ? "border-run bg-run text-panel" : "border-line bg-panel hover:border-fg"}`}
    >
      <Icon size={20} aria-hidden="true" />
      <span className="text-xs">{label}</span>
    </button>
  );
}

export function IntegrationBeams() {
  const container = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLDivElement>(null);
  const a = useRef<HTMLButtonElement>(null);
  const b = useRef<HTMLButtonElement>(null);
  const c = useRef<HTMLButtonElement>(null);
  const d = useRef<HTMLButtonElement>(null);
  const e = useRef<HTMLButtonElement>(null);
  const f = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState("Email");
  const node = (label: string) => ({ label, active: active === label, onSelect: () => setActive(label) });

  const beam = (from: RefObject<HTMLButtonElement | null>, label: string, reverse = false) => {
    const on = active === label;
    return (
      <AnimatedBeam
        key={`${label}-${on}`}
        containerRef={container}
        fromRef={from}
        toRef={hub}
        reverse={reverse}
        duration={1.8}
        repeat={on && !reduce ? Infinity : 0}
        pathColor={on ? "var(--color-run)" : "var(--color-muted)"}
        pathOpacity={on ? 0.45 : 0.25}
        pathWidth={2.5}
        gradientStartColor={on ? "#7c8fff" : "transparent"}
        gradientStopColor={on ? "#7c8fff" : "transparent"}
      />
    );
  };

  return (
    <div ref={container} className="relative flex items-center justify-between gap-2 overflow-hidden rounded-sm border border-line bg-panel p-4 sm:p-10">
      <div className="grid gap-8">
        <Node ref={a} icon={Mail} {...node("Email")} />
        <Node ref={b} icon={MessageSquare} {...node("Chat")} />
        <Node ref={c} icon={Calendar} {...node("Calendar")} />
      </div>
      <div ref={hub} className="relative z-10 rounded-sm border border-fg bg-panel p-3 whitespace-nowrap sm:p-5">
        <Logo />
      </div>
      <div className="grid gap-8">
        <Node ref={d} icon={Database} {...node("Database")} />
        <Node ref={e} icon={CreditCard} {...node("Payments")} />
        <Node ref={f} icon={FileText} {...node("Docs")} />
      </div>
      {beam(a, "Email")}
      {beam(b, "Chat")}
      {beam(c, "Calendar")}
      {beam(d, "Database", true)}
      {beam(e, "Payments", true)}
      {beam(f, "Docs", true)}
    </div>
  );
}
