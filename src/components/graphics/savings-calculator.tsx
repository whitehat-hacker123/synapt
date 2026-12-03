"use client";

import { useState } from "react";

const RATE = 0.7;
const W = 600;
const H = 240;
const PAD = { left: 70, right: 14, top: 14, bottom: 36 };
const months = Array.from({ length: 12 }, (_, i) => i + 1);
const num = (n: number) => Math.round(n).toLocaleString("en-US");

function Slider(props: { label: string; unit: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <label className="block">
      <span className="flex justify-between gap-3 text-sm">
        <span className="text-muted">{props.label}</span>
        <span className="font-semibold tabular-nums">
          {num(props.value)}
          {props.unit}
        </span>
      </span>
      <input
        type="range"
        className="mt-3 w-full accent-run"
        value={props.value}
        min={props.min}
        max={props.max}
        step={props.step}
        onChange={(e) => props.onChange(Number(e.target.value))}
      />
    </label>
  );
}

export function SavingsCalculator() {
  const [tasks, setTasks] = useState(1200);
  const [minutes, setMinutes] = useState(8);
  const [active, setActive] = useState<number | null>(null);

  const monthly = (tasks * minutes * RATE) / 60;
  const max = monthly * 12;
  const x = (month: number) => PAD.left + ((month - 1) / 11) * (W - PAD.left - PAD.right);
  const y = (value: number) => H - PAD.bottom - (value / max) * (H - PAD.top - PAD.bottom);
  const line = months.map((m) => `${m === 1 ? "M" : "L"}${x(m)},${y(monthly * m)}`).join(" ");
  const shown = active ?? 12;

  return (
    <div className="grid gap-px overflow-hidden rounded-sm border border-line bg-line lg:grid-cols-[1fr_1.6fr]">
      <div className="space-y-8 bg-panel p-6">
        <Slider label="Repeated tasks per month" unit=" tasks" value={tasks} min={100} max={5000} step={100} onChange={setTasks} />
        <Slider label="Minutes per task" unit=" min" value={minutes} min={2} max={30} step={1} onChange={setMinutes} />
        <div>
          <p className="text-sm text-muted">Hours back each month</p>
          <p className="mt-1 font-display text-6xl font-[780] tabular-nums [font-stretch:80%]">{num(monthly)} hrs</p>
        </div>
        <p className="text-xs leading-relaxed text-muted">
          Sample calculation assuming agents handle {RATE * 100}% of the work. Actual results vary by task.
        </p>
      </div>

      <figure className="bg-panel p-4 sm:p-6">
        <figcaption className="flex flex-wrap justify-between gap-2 text-sm">
          <span className="font-semibold">Cumulative hours saved</span>
          <span className="text-muted tabular-nums" aria-live="polite">
            Through month {shown}: {num(monthly * shown)} hrs
          </span>
        </figcaption>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="mt-4 w-full touch-pan-y"
          role="img"
          aria-label={`Cumulative hours saved over 12 months: ${num(max)} hrs`}
          tabIndex={0}
          onPointerMove={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            const px = ((e.clientX - box.left) / box.width) * W;
            const month = Math.round(((px - PAD.left) / (W - PAD.left - PAD.right)) * 11) + 1;
            setActive(Math.min(12, Math.max(1, month)));
          }}
          onPointerLeave={() => setActive(null)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.preventDefault();
            setActive(Math.min(12, Math.max(1, shown + (e.key === "ArrowLeft" ? -1 : 1))));
          }}
          onBlur={() => setActive(null)}
        >
          {[0, 0.5, 1].map((t) => (
            <g key={t}>
              <line x1={PAD.left} x2={W - PAD.right} y1={y(max * t)} y2={y(max * t)} stroke="var(--color-line)" />
              <text x={PAD.left - 8} y={y(max * t) + 4} textAnchor="end" className="text-[22px] sm:text-xs" fill="var(--color-muted)">
                {num(max * t)}
              </text>
            </g>
          ))}
          {[1, 4, 8, 12].map((m) => (
            <text key={m} x={x(m)} y={H - 8} textAnchor={m === 12 ? "end" : "middle"} className="text-[22px] sm:text-xs" fill="var(--color-muted)">
              M{m}
            </text>
          ))}
          <path d={`${line} L${x(12)},${y(0)} L${x(1)},${y(0)} Z`} fill="var(--color-run)" opacity={0.14} />
          <path d={line} fill="none" stroke="var(--color-run)" strokeWidth={2} />
          <line x1={x(shown)} x2={x(shown)} y1={PAD.top} y2={y(0)} stroke="var(--color-muted)" strokeDasharray="3 4" />
          <circle cx={x(shown)} cy={y(monthly * shown)} r={5} fill="var(--color-run)" stroke="var(--color-panel)" strokeWidth={2} />
        </svg>
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer text-muted">View as table</summary>
          <table className="mt-3 w-full text-left tabular-nums">
            <thead>
              <tr className="border-b border-line text-muted">
                <th className="py-1.5 font-medium">Month</th>
                <th className="py-1.5 font-medium">Cumulative hours</th>
              </tr>
            </thead>
            <tbody>
              {months.map((m) => (
                <tr key={m}>
                  <td className="py-1">{m}</td>
                  <td>{num(monthly * m)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </figure>
    </div>
  );
}
