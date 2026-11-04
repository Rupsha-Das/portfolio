import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Visual for one project. Real screenshot where one exists; otherwise a
 * typographic plate — no fabricated mockups, ever.
 */
function Visual({ p }: { p: Project }) {
  if (p.image) {
    return (
      <div className="work-figure aspect-[16/10]">
        <img src={p.image} alt={p.imageAlt ?? p.title} width={1600} height={1000} loading="lazy" decoding="async" />
      </div>
    );
  }
  return (
    <div className="work-plate aspect-[16/10]">
      <div className="flex items-start justify-between gap-4">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-grey">
          Plate {p.index} · {p.year}
        </p>
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-red">
          {p.category}
        </p>
      </div>
      <p className="display relative z-[1] mt-6 max-w-[12ch] text-[clamp(1.7rem,4vw,3.2rem)] leading-[0.92]">
        {p.title}
      </p>
      <ul className="relative z-[1] mt-5 flex flex-wrap gap-1.5">
        {p.stack.slice(0, 5).map((s) => (
          <li
            key={s}
            className="border border-paper/45 px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-paper/85"
          >
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Row({ p, flip }: { p: Project; flip: boolean }) {
  return (
    <Reveal as="article" className="work-row lg:grid-cols-12">
      {/* visual */}
      <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <Link
          href={`/work/${p.slug}`}
          data-cursor="OPEN"
          aria-label={`${p.title} — read the case study`}
          className="block focus-visible:outline-offset-4"
        >
          <Visual p={p} />
        </Link>
      </div>

      {/* copy */}
      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <div className="flex items-baseline gap-4">
          <span className="work-index" aria-hidden>
            {p.index}
          </span>
          <div className="min-w-0">
            <p className="stamp !text-red">{p.category}</p>
            <p className="stamp mt-1">{p.year}</p>
          </div>
        </div>

        <h3 className="display mt-3 text-[clamp(1.75rem,4vw,3rem)] leading-[0.95]">
          <Link href={`/work/${p.slug}`} className="decoration-red decoration-2 underline-offset-[6px] hover:underline">
            {p.title}
          </Link>
        </h3>
        <p className="t-lede mt-2 max-w-[42ch] text-inksoft">{p.strapline}</p>
        <p className="mt-3 max-w-[46ch] text-sm text-inksoft">
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink">
            Role —{" "}
          </span>
          {p.role}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${p.title} stack`}>
          {p.stack.map((s) => (
            <li key={s} className="tag">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link href={`/work/${p.slug}`} className="btn btn-solid" data-cursor="READ">
            Case study <ArrowRight size={15} aria-hidden />
          </Link>
          {p.links.demo ? (
            <a
              href={p.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              data-cursor="LIVE"
            >
              Live <ArrowUpRight size={15} aria-hidden />
            </a>
          ) : null}
          {p.links.github ? (
            <a
              href={p.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              data-cursor="CODE"
            >
              <Code2 size={15} aria-hidden /> Repo
            </a>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}

export function SelectedWork() {
  return (
    <section
      aria-label="Selected work"
      id="work"
      className="scroll-mt-20 overflow-x-clip border-b-2 border-ink py-14 md:py-20"
    >
      <div className="wrap">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-5">
            <div>
              <p className="stamp !text-red">02 — Selected work</p>
              <h2 className="t-h1 mt-3">
                Selected work<span className="text-red">.</span>
              </h2>
            </div>
            <p className="max-w-[38ch] text-sm text-inksoft md:text-base">
              A collection of things I&apos;ve built, experimented with, and brought to life —
              each with the reasoning left in.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-14 md:gap-20">
          {PROJECTS.map((p, i) => (
            <Row key={p.slug} p={p} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
