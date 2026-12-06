"use client";

import { useRef, useState, type RefObject } from "react";
import { useReducedMotion } from "motion/react";
import { Calendar, CreditCard, Database, FileText, Mail, MessageSquare, type LucideIcon } from "lucide-react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { Logo } from "@/components/layout/logo";
import { useDict } from "@/i18n/client";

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
  const labels = useDict().product.integrations;
  type Id = keyof typeof labels;
  const [active, setActive] = useState<Id>("email");
  const node = (id: Id) => ({ label: labels[id], active: active === id, onSelect: () => setActive(id) });

  const beam = (from: RefObject<HTMLButtonElement | null>, id: Id, reverse = false) => {
    const on = active === id;
    return (
      <AnimatedBeam
        key={`${id}-${on}`}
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
        <Node ref={a} icon={Mail} {...node("email")} />
        <Node ref={b} icon={MessageSquare} {...node("chat")} />
        <Node ref={c} icon={Calendar} {...node("calendar")} />
      </div>
      <div ref={hub} className="relative z-10 rounded-sm border border-fg bg-panel p-3 whitespace-nowrap sm:p-5">
        <Logo />
      </div>
      <div className="grid gap-8">
        <Node ref={d} icon={Database} {...node("database")} />
        <Node ref={e} icon={CreditCard} {...node("payments")} />
        <Node ref={f} icon={FileText} {...node("docs")} />
      </div>
      {beam(a, "email")}
      {beam(b, "chat")}
      {beam(c, "calendar")}
      {beam(d, "database", true)}
      {beam(e, "payments", true)}
      {beam(f, "docs", true)}
    </div>
  );
}
