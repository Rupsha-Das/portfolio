"use client";

import { useState } from "react";
import Link from "next/link";
import { PROFILE, SOCIAL_LINKS } from "@/lib/content";

const CLOSERS = [
  "Set in Archivo Black, Space Grotesk, Inter & IBM Plex Mono, on paper white.",
  "No gradients were used in the making of this site.",
  "Red used sparingly. Black used enthusiastically.",
  "Thanks for scrolling all the way down here.",
];

export function SiteFooter() {
  const [n, setN] = useState(0);

  return (
    <footer className="border-t border-ink/15 bg-paper2/60">
      <div className="wrap py-14 md:py-20">
        <p className="font-cond text-[16vw] uppercase leading-[0.82] tracking-tight md:text-[13vw]">
          RUPSHA<span className="text-red">.</span>DAS
        </p>

        <div className="mt-10 grid gap-10 border-t border-ink/15 pt-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="mono-meta">CLOSING NOTE</p>
            <p className="t-small mt-3 max-w-sm text-inksoft">
              Personal studio — reliable software, honest writing, and the
              occasional hand-drawn circle.{" "}
              <Link
                href="/#contact"
                className="font-semibold text-ink underline underline-offset-4 hover:text-red"
              >
                Say hello
              </Link>
              .
            </p>
            <button
              type="button"
              onClick={() => setN((v) => (v + 1) % CLOSERS.length)}
              aria-label="Show another closing note"
              className="t-small mt-5 min-h-11 border border-ink/25 px-4 py-2 text-inksoft transition-colors hover:border-ink hover:text-ink"
            >
              {CLOSERS[n]} <span className="text-red">(again?)</span>
            </button>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="mono-meta mb-3">INDEX</p>
            <ul>
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/#about" },
                { label: "Selected work", href: "/#work" },
                { label: "Journey", href: "/#journey" },
                { label: "Contact", href: "/#contact" },
              ].map((l) => (
                <li key={l.href + l.label}>
                  <Link
                    href={l.href}
                    className="inline-flex min-h-11 items-center py-1.5 font-medium text-inksoft hover:text-ink hover:underline hover:underline-offset-4"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="mono-meta mb-3">ELSEWHERE</p>
            <ul>
              {SOCIAL_LINKS.map((s) => (
                <li key={s.platform}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 py-1.5 font-medium text-inksoft hover:text-ink hover:underline hover:underline-offset-4"
                  >
                    {s.platform}
                    <span className="mono-meta">· {s.handle}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-11 items-center py-1.5 font-medium text-inksoft hover:text-ink hover:underline hover:underline-offset-4"
                >
                  {PROFILE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-ink/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono-meta">RUPSHA DAS © 2026</p>
          <p className="mono-meta">
            DESIGNED WITH CURIOSITY. BUILT WITH CODE.
          </p>
        </div>
      </div>
    </footer>
  );
}
