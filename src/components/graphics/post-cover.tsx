const tones = ["var(--color-run)", "var(--color-done)", "var(--color-fg)"];

/** Builds the same network graphic every time from the post slug. */
export function PostCover({ seed, className }: { seed: string; className?: string }) {
  const hash = [...seed].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483647, 7);
  /** The nth random number (0 to under 1). The same seed and n always give the same value. */
  const random = (n: number) => {
    let value = hash;
    for (let i = 0; i <= n; i++) value = (value * 48271) % 2147483647;
    return value / 2147483647;
  };
  const nodes = Array.from({ length: 9 }, (_, i) => ({
    x: Math.round(30 + (i % 3) * 140 + random(i * 4) * 80),
    y: Math.round(30 + Math.floor(i / 3) * 65 + random(i * 4 + 1) * 30),
    tone: tones[Math.floor(random(i * 4 + 2) * 3)],
    r: Math.round(4 + random(i * 4 + 3) * 9),
  }));

  return (
    <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <rect width="400" height="225" fill="var(--color-panel)" />
      {nodes.slice(1).map((node, i) => {
        const from = nodes[Math.floor(i / 2)];
        return (
          <path
            key={i}
            d={`M${from.x},${from.y} C${(from.x + node.x) / 2},${from.y} ${(from.x + node.x) / 2},${node.y} ${node.x},${node.y}`}
            fill="none"
            stroke="var(--color-line)"
            strokeWidth="1.5"
          />
        );
      })}
      {nodes.map((node, i) => (
        <g key={i}>
          <rect x={node.x - node.r} y={node.y - node.r} width={node.r * 2} height={node.r * 2} fill={node.tone} />
        </g>
      ))}
    </svg>
  );
}
