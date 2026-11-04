import { ACHIEVEMENTS, EXPERIENCE } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

/**
 * THE JOURNEY — magazine timeline: oversized dates, red rules, compact
 * responsibilities, then the verified numbers.
 */
export function Journey() {
  return (
    <section
      aria-label="Experience and achievements"
      id="journey"
      className="scroll-mt-20 overflow-x-clip py-14 md:py-20"
    >
      <div className="wrap">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-5">
            <div>
              <p className="stamp !text-red">03 — Experience & recognition</p>
              <h2 className="t-h1 mt-3">
                The journey<span className="text-red">.</span>
              </h2>
            </div>
            <p className="max-w-[36ch] text-sm text-inksoft md:text-base">
              Two engineering chapters, a product built in public, and a shelf of
              verified wins.
            </p>
          </div>
        </Reveal>

        {/* timeline */}
        <ol className="mt-10 grid gap-12">
          {EXPERIENCE.map((e, i) => (
            <Reveal
              as="li"
              key={e.id}
              delay={i * 70}
              className="grid gap-5 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <p className="display text-[clamp(3.5rem,9vw,7rem)] leading-[0.8] text-red">
                  {e.index}
                </p>
              </div>

              <div className="md:col-span-8">
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-red">
                  {e.role}
                </p>
                <h3 className="display mt-2 text-[clamp(1.5rem,3.6vw,2.6rem)]">
                  {e.company}
                </h3>
                <p className="mt-3 max-w-[62ch] text-inksoft">{e.summary}</p>

                <div className="mt-4">
                  <p className="stamp !text-ink">What I owned</p>
                  <ul className="mt-2 grid gap-2">
                    {e.responsibilities.map((r) => (
                      <li key={r} className="flex gap-2.5 text-sm text-inksoft">
                        <span aria-hidden className="mt-[0.55em] h-[3px] w-3 shrink-0 bg-red" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`Technologies at ${e.company}`}>
                  {e.stack.map((s) => (
                    <li key={s} className="tag">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>

        {/* achievements */}
        <Reveal>
          <div className="mt-14 border-t-2 border-ink pt-5">
            <p className="stamp">Recognition & proof</p>
            <ul className="mt-4 grid gap-px border-2 border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3">
              {ACHIEVEMENTS.map((a) => (
                <li
                  key={a.title}
                  className="group bg-paper p-5 transition-colors duration-200 hover:bg-ink hover:text-paper"
                >
                  <p className="display text-[clamp(2.2rem,5vw,3.4rem)] leading-none text-red">
                    {a.value}
                  </p>
                  <p className="display mt-2 text-[clamp(0.95rem,1.6vw,1.15rem)]">
                    {a.title}
                  </p>
                  <p className="mt-1.5 text-sm text-inksoft group-hover:text-grey">{a.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
