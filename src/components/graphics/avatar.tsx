const tones = ["var(--color-run)", "var(--color-done)", "var(--color-fg)"];

/** An abstract portrait used instead of a photo: each person has a different dot position and color on the orbit. */
export function Avatar({ variant, className }: { variant: number; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {[32, 56, 80].map((r, ring) => {
        const angle = variant * 1.7 + ring * 2.3;
        return (
          <g key={r}>
            <circle cx="100" cy="100" r={r} fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
            <circle
              cx={Math.round(100 + r * Math.cos(angle))}
              cy={Math.round(100 + r * Math.sin(angle))}
              r={7 + ring * 2}
              fill={tones[(variant + ring) % 3]}
            />
          </g>
        );
      })}
      <circle cx="100" cy="100" r="14" fill={tones[variant % 3]} opacity="0.35" />
    </svg>
  );
}
