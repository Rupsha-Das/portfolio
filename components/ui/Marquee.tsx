import type { ReactNode } from "react";

type MarqueeProps = {
  /** One copy of the content. Rendered twice for a seamless loop. */
  children: ReactNode;
  /** Seconds for one full loop. */
  duration?: number;
  /** Travel right → left (default) or left → right. */
  reverse?: boolean;
  /** Visually hides the duplicated copy from assistive tech (always applied). */
  className?: string;
};

/**
 * Seamless CSS marquee. One visible track, two identical groups, a
 * -50% translate — no gaps, no layout thrash, GPU-composited transform
 * only. Under prefers-reduced-motion the animation is stopped by
 * globals.css and the first group simply sits still.
 */
export function Marquee({ children, duration = 44, reverse = false, className = "" }: MarqueeProps) {
  return (
    <div
      className={`marquee ${reverse ? "marquee--reverse" : ""} ${className}`}
      style={{ ["--marquee-duration" as string]: `${duration}s` }}
    >
      <div className="marquee-track">
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
