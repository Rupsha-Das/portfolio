"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { EDUCATION, EXPERIENCE, IDENTITY, SKILL_CATEGORIES } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

/** Small editorial metadata printed under the portrait. */
const METADATA: { k: string; v: string }[] = [
  { k: "Discipline", v: "Full-stack · AI/ML · Embedded" },
  { k: "Degree", v: "B.Tech, Computer Science & Engineering" },
  { k: "Institution", v: EDUCATION.school },
  { k: "Batch", v: EDUCATION.batch },
];

/**
 * Two-column editorial introduction.
 *
 * LEFT  — the portrait in a red crop frame, plus annotations and metadata
 * RIGHT — HELLO. → statement → education → skills → experience
 */
export function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0px", "0px"] : ["-24px", "24px"]);

  return (
    <section id="about" aria-label="Introduction" className="scroll-mt-20 border-b-2 border-ink">
      <div className="wrap grid gap-10 py-14 md:py-20 lg:grid-cols-12 lg:gap-14">
        {/* ── LEFT — portrait, annotations, metadata ─────────────── */}
        <div ref={ref} className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <Reveal>
              <figure className="relative">
                <div className="relative border-2 border-dashed border-red bg-white p-2 md:p-3">
                  <div className="overflow-hidden bg-[length:24px_24px] bg-[image:linear-gradient(to_right,rgba(8,8,8,.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(8,8,8,.05)_1px,transparent_1px)]">
                    <motion.img
                      src="/photos/rupsha-portrait.jpg"
                      alt="Close-up photograph of Rupsha Das smiling"
                      width={1672}
                      height={941}
                      loading="lazy"
                      decoding="async"
                      style={{ y }}
                      className="aspect-[4/5] w-full object-cover object-[53%_45%]"
                    />
                  </div>
                  {/* selection handles — the crop is deliberate */}
                  <span aria-hidden className="absolute -left-[7px] -top-[7px] h-4 w-4 border-l-2 border-t-2 border-red" />
                  <span aria-hidden className="absolute -right-[7px] -top-[7px] h-4 w-4 border-r-2 border-t-2 border-red" />
                  <span aria-hidden className="absolute -bottom-[7px] -left-[7px] h-4 w-4 border-b-2 border-l-2 border-red" />
                  <span aria-hidden className="absolute -bottom-[7px] -right-[7px] h-4 w-4 border-b-2 border-r-2 border-red" />
                </div>
                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <span className="mono-meta">Fig. 02 — {IDENTITY.name}</span>
                  <span className="mono-meta" style={{ color: "var(--red)" }}>
                    Crop · 4:5
                  </span>
                </figcaption>
              </figure>
            </Reveal>

            {/* editorial metadata */}
            <Reveal delay={90}>
              <dl className="mt-6 border-t-2 border-ink pt-4">
                {METADATA.map((m) => (
                  <div
                    key={m.k}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-line py-2"
                  >
                    <dt className="mono-meta">{m.k}</dt>
                    <dd className="text-right font-mono text-[0.74rem] uppercase tracking-[0.08em] text-ink">
                      {m.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        {/* ── RIGHT — the copy ────────────────────────────────────── */}
        <div className="lg:col-span-7">
          <Reveal>
            <p className="mono-meta" style={{ color: "var(--red)" }}>
              01 — Introduction
            </p>
            <h2 className="t-h1 mt-3">
              Hello<span className="text-red">.</span>
            </h2>
          </Reveal>

          <Reveal delay={70}>
            <p className="t-lede mt-5 max-w-[54ch] font-medium">
              I&apos;m {IDENTITY.name} — a Computer Science and Engineering graduate and
              software developer interested in artificial intelligence, full-stack
              engineering, and building useful digital products.
            </p>
            <p className="mt-3 max-w-[58ch] text-inksoft">
              I work across frontend development, backend engineering, AI/ML integration,
              and embedded systems.
            </p>
            <p className="mt-3 max-w-[58ch] text-inksoft">
              I enjoy taking ideas from initial concepts to working products.
            </p>
          </Reveal>

          {/* EDUCATION */}
          <Reveal delay={110}>
            <div className="mt-9 border-t-2 border-ink pt-4">
              <p className="mono-meta">Education</p>
              <p className="display mt-2 text-[clamp(1.1rem,2.3vw,1.55rem)]">
                {EDUCATION.degree}
              </p>
              <p className="mt-2 font-mono text-[0.76rem] uppercase tracking-[0.1em] text-inksoft">
                {EDUCATION.school} <span className="text-grey">·</span>{" "}
                <span className="text-ink">{EDUCATION.batch}</span>
              </p>
            </div>
          </Reveal>

          {/* SKILLS */}
          <Reveal delay={130}>
            <div className="mt-8 border-t-2 border-ink pt-4">
              <p className="mono-meta">Technical skills</p>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {SKILL_CATEGORIES.map((cat) => (
                  <div key={cat.id}>
                    <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-red">
                      {cat.label}
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {cat.items.map((item) => (
                        <li key={item.name} className="tag">
                          {item.icon ? (
                            <img
                              src={`/tech/${item.icon}.svg`}
                              alt=""
                              width={14}
                              height={14}
                              loading="lazy"
                              decoding="async"
                            />
                          ) : null}
                          {item.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* EXPERIENCE */}
          <Reveal delay={150}>
            <div className="mt-8 border-t-2 border-ink pt-4">
              <p className="mono-meta">Professional experience</p>
              <ol className="mt-4 grid gap-6">
                {EXPERIENCE.map((e) => (
                  <li key={e.id} className="grid gap-2 border-l-2 border-red pl-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="display text-[clamp(1.02rem,2vw,1.35rem)]">{e.company}</p>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-grey">
                        Internship
                      </p>
                    </div>
                    <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-red">
                      {e.role}
                    </p>
                    <p className="t-small max-w-[58ch] text-inksoft">{e.summary}</p>
                    <ul className="mt-1 flex flex-wrap gap-1.5">
                      {e.stack.map((s) => (
                        <li key={s} className="tag !text-[0.62rem]">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
