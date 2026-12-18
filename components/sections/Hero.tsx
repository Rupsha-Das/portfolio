"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { IDENTITY } from "@/lib/content";
import {
  booEmojiForPoke,
  chatForPoke,
  isVanishPoke,
  PHOTO_HIDDEN_MS,
  POKE_THROTTLE_MS,
} from "@/components/studio/portrait-config";

const EDITION = "2026";
const WELCOME = { id: 0, text: "Hi, I’m Rupsha! 👋" };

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
  const [greeting, setGreeting] = useState(WELCOME);
  const [greetingSide, setGreetingSide] = useState<"left" | "right">("right");
  const [photoHidden, setPhotoHidden] = useState(false);
  const pokeCount = useRef(0);
  const lastPokeAt = useRef(0);

  useEffect(() => {
    if (greeting.id === 0) return;
    const timeout = window.setTimeout(() => setGreeting(WELCOME), 6000);
    return () => window.clearTimeout(timeout);
  }, [greeting]);

  useEffect(() => {
    if (!photoHidden) return;
    const timeout = window.setTimeout(() => setPhotoHidden(false), PHOTO_HIDDEN_MS);
    return () => window.clearTimeout(timeout);
  }, [photoHidden]);

  const poke = () => {
    const now = performance.now();
    if (lastPokeAt.current > 0 && now - lastPokeAt.current < POKE_THROTTLE_MS) return;
    lastPokeAt.current = now;

    const id = pokeCount.current + 1;
    pokeCount.current = id;
    setGreeting({ id, text: chatForPoke(id) });
    setGreetingSide(id % 2 === 0 ? "left" : "right");
    if (isVanishPoke(id)) setPhotoHidden(true);
  };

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
              <div className="hero-portrait-stage">
                <div className="hero-cutout-frame">
                  <div className="hero-cutout-wrap">
                    <motion.button
                      type="button"
                      onClick={poke}
                      disabled={photoHidden}
                      aria-label={photoHidden ? "Rupsha has vanished — an emoji stand-in is saying boo" : "Tap Rupsha’s portrait to say hello"}
                      data-cursor="SAY HI"
                      className="hero-photo-button"
                      whileTap={reduce ? undefined : { scale: 0.96, rotate: -1 }}
                      animate={photoHidden
                        ? reduce
                          ? { opacity: 0 }
                          : { opacity: 0, y: -8, scale: 0.96, filter: "blur(10px) brightness(0)" }
                        : { opacity: 1, y: 0, scale: 1, filter: "blur(0px) brightness(1)" }}
                      transition={{ duration: reduce ? 0.01 : photoHidden ? 0.35 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <img
                        className="hero-cutout"
                        src="/photos/rupsha-portrait-cutout.png"
                        alt="Rupsha Das smiling with one hand raised beside her hair"
                        width={1671}
                        height={941}
                        decoding="async"
                        fetchPriority="high"
                      />
                    </motion.button>
                  </div>
                  {photoHidden && (
                    <motion.div
                      key={greeting.id}
                      aria-hidden="true"
                      className="hero-boo"
                      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, rotate: -6 }}
                      animate={{ opacity: 1, scale: 1, rotate: -3 }}
                      transition={reduce ? { duration: 0.01 } : { type: "spring", stiffness: 260, damping: 16 }}
                    >
                      <span className="hero-boo-emoji">{booEmojiForPoke(greeting.id)}</span>
                      <span className="hero-boo-word">BOO!</span>
                    </motion.div>
                  )}
                </div>
                <svg className="hero-greeting-arrow" viewBox="0 0 352 128" aria-hidden="true">
                  {greetingSide === "right" ? (
                    <>
                      <path d="M 288 42 C 274 61, 237 83, 196 100" />
                      <path d="M 214 97 L 194 102 L 204 84" />
                    </>
                  ) : (
                    <>
                      <path d="M 64 42 C 78 61, 115 83, 156 100" />
                      <path d="M 138 97 L 158 102 L 148 84" />
                    </>
                  )}
                </svg>
                <motion.p
                  key={greeting.id}
                  role="status"
                  aria-live="polite"
                  className={`mono-meta hero-greeting hero-greeting--${greetingSide}`}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 5, rotate: greetingSide === "left" ? -9 : 9 }}
                  animate={{ opacity: 1, y: 0, rotate: greetingSide === "left" ? -6 : 6 }}
                  transition={{ duration: 0.24 }}
                >
                  {greeting.text}
                </motion.p>
              </div>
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
