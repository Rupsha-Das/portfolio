"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BLACK_MARQUEE, IDENTITY } from "@/lib/content";
import { Marquee } from "@/components/ui/Marquee";
import { TornEdge } from "@/components/ui/TornEdge";

/** One marquee row: terms joined by red asterisks. */
function Row({ reverse = false, stroke = false, duration }: { reverse?: boolean; stroke?: boolean; duration?: number }) {
  const terms = reverse ? [...BLACK_MARQUEE].reverse() : BLACK_MARQUEE;
  return (
    <Marquee duration={duration} reverse={reverse}>
      {terms.map((t) => (
        <span key={t} className="flex items-center gap-[0.35em] pr-[0.35em]">
          <span className={stroke ? "outline-paper" : ""}>{t}</span>
          <span aria-hidden className="text-red">
            ✳
          </span>
        </span>
      ))}
    </Marquee>
  );
}

/**
 * The signature sheet: full-width black paper with torn edges, oversized
 * scrolling typography, and the red-outlined cutout punching up through
 * the rip into the graph paper above.
 */
export function Manifesto() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Identity statement"
      className="sheet-black relative isolate pt-[clamp(5rem,12vw,8.5rem)] pb-[clamp(3.5rem,7vw,5.5rem)]"
    >
      <TornEdge side="top" seed={11} />
      <TornEdge side="bottom" seed={29} />

      {/* red-outlined cutout, bridging the rip */}
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-12%" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto -mt-[clamp(8rem,18vw,13rem)] flex w-full justify-center"
      >
        <figure className="portrait-frag">
          <TornEdge side="top" seed={17} fill="#080808" />
          <img
            src="/art/portrait-on-black.png"
            alt="Halftone portrait of Rupsha Das cut out with a bold red outline"
            width={1280}
            height={1280}
            loading="lazy"
            decoding="async"
          />
        </figure>
      </motion.div>

      {/* typography passing behind the cutout */}
      <div className="relative z-[1] -mt-[clamp(2.5rem,7vw,5rem)] space-y-[0.1em]">
        <div className="display text-[clamp(2.6rem,8.5vw,7rem)] text-paper">
          <Row duration={52} />
        </div>
        <div className="display text-[clamp(2rem,6vw,4.75rem)] text-paper/85">
          <Row reverse stroke duration={64} />
        </div>
      </div>

      {/* statement chips */}
      <div className="relative z-10 mt-[clamp(2rem,5vw,3.5rem)]">
        <ul className="wrap flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-center">
          {IDENTITY.statements.map((s, i) => (
            <li key={s} className="flex items-center gap-6">
              <span className="stamp !text-paper">{s}</span>
              {i < IDENTITY.statements.length - 1 ? (
                <span aria-hidden className="text-red">
                  ✦
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
