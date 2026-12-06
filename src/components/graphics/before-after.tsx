import type { Customer } from "@/content/customers";
import { getDict } from "@/i18n/server";

export async function BeforeAfter({ metric }: { metric: Customer["metrics"][number] }) {
  const t = (await getDict()).customersPage;
  const rows = [
    { label: t.before, value: metric.before, bar: "bg-muted/50" },
    { label: t.after, value: metric.after, bar: "bg-done" },
  ];
  const max = Math.max(metric.before, metric.after);
  return (
    <figure>
      <figcaption className="font-semibold">{metric.label}</figcaption>
      <dl className="mt-4 space-y-3 text-sm">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[4rem_1fr_5rem] items-center gap-3">
            <dt className="text-muted">{row.label}</dt>
            <dd className="h-3">
              <div className={`h-full rounded-r ${row.bar}`} style={{ width: `${Math.max((row.value / max) * 100, 1.5)}%` }} />
            </dd>
            <dd className="text-right tabular-nums">
              {row.value.toLocaleString("en-US")}
              {metric.unit && ` ${metric.unit}`}
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
