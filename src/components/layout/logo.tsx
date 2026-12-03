import { site } from "@/lib/site";

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 font-display text-xl font-[800] tracking-tight [font-stretch:80%]">
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
        {/* A run that stops at the square where a person decides. */}
        <path d="M3 11h10" stroke="var(--color-fg)" strokeWidth="2" />
        <circle cx="4" cy="11" r="3" fill="var(--color-fg)" />
        <rect x="12" y="6" width="10" height="10" rx="2" fill="var(--color-hold)" />
      </svg>
      {site.name}
    </span>
  );
}
