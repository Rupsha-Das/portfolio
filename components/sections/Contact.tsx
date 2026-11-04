"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/lib/content";
import { TornEdge } from "@/components/ui/TornEdge";
import { ContactForm } from "@/components/studio/ContactForm";
import { useActiveResume } from "@/components/ui/UseActiveResume";

const EMAIL_ROW = {
  platform: "Email",
  handle: PROFILE.email,
  url: `mailto:${PROFILE.email}`,
  blurb: "The fastest route to my inbox",
  external: false,
};

/**
 * Finale — a black sheet with a torn top edge: oversized invitation,
 * inverted link rows, and the working contact form.
 */
export function Contact() {
  const reduce = useReducedMotion();
  const resume = useActiveResume();

  const rows = [
    EMAIL_ROW,
    ...SOCIAL_LINKS.map((s) => ({ ...s, external: true })),
    {
      platform: "Resume",
      handle: resume.version,
      url: resume.fileUrl,
      blurb: "Download the CV (PDF)",
      external: true,
    },
  ];

  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 44 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-10%" },
    transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section
      aria-label="Contact"
      id="contact"
      className="sheet-black relative isolate scroll-mt-20 pt-[clamp(4rem,9vw,7rem)] pb-[clamp(3rem,6vw,5rem)]"
    >
      <TornEdge side="top" seed={41} />

      <div className="wrap">
        <motion.p {...rise(0)} className="stamp !text-paper">
          05 — Last call
        </motion.p>

        <motion.h2 {...rise(0.06)} className="t-h1 mt-4 max-w-[16ch] text-paper">
          Have an idea?
          <br />
          Let&apos;s build it<span className="text-red">.</span>
        </motion.h2>

        <motion.p {...rise(0.14)} className="mt-5 max-w-[52ch] text-paper/75">
          Open to interesting opportunities, ambitious projects, collaborations, and
          conversations around technology. {PROFILE.availability}.
        </motion.p>

        {/* oversized link rows */}
        <motion.ul {...rise(0.2)} className="mt-10">
          {rows.map((r) => (
            <li key={r.platform}>
              <a
                href={r.url}
                {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="contact-row"
                data-cursor={r.platform === "Resume" ? "PDF" : "OPEN"}
              >
                <span className="flex min-w-0 flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span>{r.platform}</span>
                  <span className="max-w-full truncate font-mono text-[0.7rem] font-normal normal-case tracking-[0.1em] text-grey">
                    {r.handle}
                  </span>
                </span>
                <ArrowUpRight className="contact-arrow" size={30} aria-hidden />
              </a>
            </li>
          ))}
        </motion.ul>

        {/* form */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <motion.div {...rise(0.26)} className="lg:col-span-7">
            <ContactForm />
          </motion.div>
          <motion.aside {...rise(0.32)} className="lg:col-span-5">
            <div className="border-2 border-paper/40 p-6">
              <p className="stamp !text-red">Direct</p>
              <p className="display mt-3 text-[clamp(1.1rem,2.2vw,1.5rem)] text-paper">
                Prefer to skip the form?
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-4 block break-all border-b border-paper/40 pb-1 font-mono text-sm text-paper hover:border-red hover:text-red"
              >
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.phoneHref}
                className="mt-3 block border-b border-paper/40 pb-1 font-mono text-sm text-paper hover:border-red hover:text-red"
              >
                {PROFILE.phone}
              </a>
              <a
                href={resume.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid mt-6 w-full"
              >
                <FileText size={15} aria-hidden /> Download resume
              </a>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
