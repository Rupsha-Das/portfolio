"use client";

import { motion, useReducedMotion } from "framer-motion";
import { IDENTITY } from "@/lib/content";

const EDITION = "2026";

/**
 * Opening spread — an art-directed cover, not a stacked column:
 *
 *   kicker rule  → RUPSHA DAS ······ PORTFOLIO / 2026
 *   wordmark     → PORTFOLIO, balanced against the portrait cutout
 *   bio          → a personal introduction, in a compact intro
 *   under-row    → ✳ ✦ ✱ marks ············· SCROLL TO EXPLORE ↓
 *   figure       → transparent portrait cutout with a silhouette outline
 */
export function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 34 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section aria-label="Portfolio cover" className="hero border-b-2 border-ink">
      <div className="wrap-wide hero-inner">
        {/* ── kicker rule ─────────────────────────────────────────── */}
        <motion.div {...rise(0.5)} className="hero-kicker">
          <p className="stamp">{IDENTITY.name}</p>
          <p className="stamp">
            PORTFOLIO — <span className="text-red">VOL. 01</span> / {EDITION}
          </p>
        </motion.div>

        {/* ── stage ───────────────────────────────────────────────── */}
        <div className="hero-stage">
          <h1 className="sr-only">
            Personal portfolio of {IDENTITY.name}
          </h1>

          <div className="hero-grid">
            {/* title + bio stay together as one compact editorial column */}
            <div className="hero-copy">
              <div aria-hidden className="hero-word">
                <motion.span {...rise(0.05)}>Portfolio</motion.span>
              </div>
              <motion.p {...rise(0.18)} className="hero-bio">
                Hi, I&apos;m {IDENTITY.name} — a Computer Science and Engineering graduate
                and software developer. I work across frontend, backend, artificial
                intelligence, and embedded systems, and enjoy turning early ideas into
                useful digital products.
              </motion.p>
            </div>

            {/* transparent portrait cutout — gently turning in place */}
            <motion.figure
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 44 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="hero-figure"
            >
              <div className="hero-cutout-frame">
                <div className="hero-cutout-wrap">
                  <img
                    className="hero-cutout"
                    src="/photos/rupsha-portrait-cutout.png"
                    alt="Rupsha Das smiling with one hand raised beside her hair"
                    width={1671}
                    height={941}
                    decoding="async"
                    fetchPriority="high"
                  />
                </div>
              </div>
              <figcaption className="mono-meta hero-caption">
                Fig. 01 — {IDENTITY.name}
              </figcaption>
            </motion.figure>

            {/* marks + scroll cue */}
            <motion.div {...rise(0.72)} className="hero-under">
              <p className="hero-marks" aria-hidden>
                {IDENTITY.marks.map((m, i) => (
                  <span key={i} className="hero-mark">
                    {m}
                  </span>
                ))}
              </p>
              <p className="hero-scroll mono-meta">
                SCROLL TO EXPLORE <span className="cue" aria-hidden>↓</span>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
