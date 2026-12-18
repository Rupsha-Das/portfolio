/**
 * Torn-paper edge — an irregular SVG strip that sits outside a section
 * and reads as a physical rip in the sheet.
 *
 * The path is generated from a fixed seed, so server and client render
 * identical markup (no hydration mismatch) while still looking random.
 */

type TornEdgeProps = {
  /** Which edge of the sheet this strip attaches to. */
  side: "top" | "bottom";
  /** Fill colour — matches the sheet it extends from. */
  fill?: string;
  /** Distinct seed per section so no two rips repeat. */
  seed?: number;
  className?: string;
};

/** Deterministic pseudo-random in [0, 1). */
function rand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const W = 1200;
const H = 40;

/**
 * Jagged rip running left → right. `side` decides which half is ink:
 * "top" fills the lower half (rip biting up into the paper),
 * "bottom" fills the upper half (rip hanging down over the paper).
 */
function buildPath(seed: number, side: "top" | "bottom"): string {
  const r = rand(seed);
  const steps = 46;
  const step = W / steps;
  const ink = (y: number) => (side === "top" ? y : H - y);

  const pts: string[] = [];
  let y = H * (0.34 + r() * 0.3);
  pts.push(`M0 ${ink(y).toFixed(1)}`);

  for (let i = 1; i <= steps; i++) {
    const x = i * step;
    const jitter = (r() - 0.5) * H * 0.95;
    y = Math.min(H * 0.97, Math.max(H * 0.06, y + jitter));
    // Occasional sharp notch — torn fibres, not a sine wave.
    const notch = r() > 0.86 ? -H * (0.18 + r() * 0.3) : 0;
    if (notch !== 0) {
      y = Math.min(H * 0.97, Math.max(H * 0.06, y + notch));
      pts.push(`L${x.toFixed(1)} ${ink(y).toFixed(1)}`);
      y = Math.min(H * 0.97, y + H * (0.2 + r() * 0.26));
      pts.push(`L${(x + step * 0.45).toFixed(1)} ${ink(y).toFixed(1)}`);
    } else {
      pts.push(`L${x.toFixed(1)} ${ink(y).toFixed(1)}`);
    }
  }

  const closeY = side === "top" ? H : 0;
  pts.push(`L${W} ${closeY}`, `L0 ${closeY}`, "Z");
  return pts.join(" ");
}

export function TornEdge({ side, fill, seed = 7, className = "" }: TornEdgeProps) {
  const d = buildPath(seed, side);

  return (
    <div className={`torn ${side === "top" ? "torn-top" : "torn-bottom"} ${className}`} aria-hidden>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="presentation">
        {/* var(--ink) so the rip follows the active theme (incl. anime indigo). */}
        <path d={d} style={{ fill: fill ?? "var(--ink)" }} />
      </svg>
    </div>
  );
}
