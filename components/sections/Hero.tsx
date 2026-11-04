"use client";

import { motion, useReducedMotion } from "framer-motion";
import { IDENTITY } from "@/lib/content";

const EDITION = "2026";

/**
 * Opening spread — an art-directed cover, not a stacked column:
 *
 *   kicker rule  → AI ENGINEER / FULL-STACK DEVELOPER ······ 2026
 *   wordmark     → PORTF(illustrated face)LIO, viewport-wide
 *   annotation   → hand-drawn arrow + RUPSHA DAS aimed at the face
 *   under-row    → ✳ ✦ ✱ marks ············· SCROLL TO EXPLORE ↓
 *   figure       → full-body print, rocking gently, crossing the rule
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
          <p className="stamp">{IDENTITY.kicker}</p>
          <p className="stamp">
            PORTFOLIO — <span className="text-red">VOL. 01</span> / {EDITION}
          </p>
        </motion.div>

        {/* ── stage ───────────────────────────────────────────────── */}
        <div className="hero-stage">
          <h1 className="sr-only">
            {IDENTITY.name} — AI Engineer and Full-Stack Developer portfolio
          </h1>

          <div className="hero-grid">
            {/* wordmark + annotation */}
            <div className="hero-head">
              <div aria-hidden className="hero-word">
                <motion.span {...rise(0.05)}>Portf</motion.span>
                <motion.span
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8, rotate: -8 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 0.95, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="hero-face"
                >
                  <img
                    src="/art/hero-face.png"
                    alt=""
                    width={1280}
                    height={1280}
                    decoding="async"
                  />
                </motion.span>
                <motion.span {...rise(0.14)}>lio</motion.span>
              </div>

              {/* arrow annotation pointing up at the illustrated face */}
              <motion.div {...rise(0.6)} className="hero-note">
                <svg viewBox="0 0 96 82" fill="none" aria-hidden>
                  <path
                    d="M7 75C17 47 43 24 84 9"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M79 23L86 8L70 7"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <p>{IDENTITY.annotation}</p>
              </motion.div>
            </div>

            {/* full-body print — rocks gently, crosses the kicker rule */}
            <motion.figure
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 44, rotate: -6 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 1, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="hero-figure"
            >
              <div className="photo-print">
                <img
                  src="/photos/rupsha-standing.jpg"
                  alt="Rupsha Das standing on a lit road at night, one hand raised to her hair"
                  width={2252}
                  height={4000}
                  decoding="async"
                />
              </div>
              <figcaption className="mono-meta mt-3 text-right">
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
