import { INTERESTS } from "@/lib/content";
import { ArtGallery } from "@/components/studio/ArtGallery";
import { Reveal } from "@/components/ui/Reveal";

/**
 * BEYOND THE CODE — interests as an index, one desk plate, and the
 * sketchbook. Personality without the autobiography.
 */
export function BeyondCode() {
  return (
    <section
      aria-label="Beyond the code"
      className="scroll-mt-20 overflow-x-clip border-y-2 border-ink py-14 md:py-20"
    >
      <div className="wrap">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="stamp !text-red">04 — Off the clock</p>
              <h2 className="t-h1 mt-3">
                Beyond the code<span className="text-red">.</span>
              </h2>
            </div>
            <p className="max-w-[36ch] text-sm text-inksoft md:text-base">
              The things that pull me away from the editor — which usually end up back in
              the editor.
            </p>
          </div>
        </Reveal>

        <div className="mt-9 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* plate */}
          <Reveal className="lg:col-span-5">
            <figure className="relative">
              <div className="border-2 border-ink bg-white p-2 hard-shadow">
                <img
                  src="/art/workspace.png"
                  alt="Halftone illustration of a developer's desk: laptop, notebook, chai, headphones and a camera"
                  width={1024}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full mix-blend-multiply grayscale contrast-[1.05]"
                />
              </div>
              <figcaption className="stamp mt-3">
                Fig. 02 — where the compiling happens
              </figcaption>
              <span
                aria-hidden
                className="stamp absolute -right-1 top-6 hidden rotate-90 !text-red lg:block"
              >
                chai not included
              </span>
            </figure>
          </Reveal>

          {/* interests */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="stamp">I&apos;m interested in</p>
              <ul className="mt-3">
                {INTERESTS.map((interest, i) => (
                  <li
                    key={interest}
                    className="group flex items-baseline gap-4 border-b border-line py-3 transition-[padding] duration-200 hover:pl-2"
                  >
                    <span className="font-mono text-[0.68rem] tracking-[0.16em] text-red">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="display text-[clamp(1.1rem,2.6vw,1.9rem)] leading-tight">
                      {interest}
                    </span>
                    <span
                      aria-hidden
                      className="ml-auto translate-x-0 text-red opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                    >
                      ✳
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={90}>
              <p className="mt-6 max-w-[58ch] text-inksoft">
                I like shipping things that feel considered — products with an opinion,
                interfaces that stay calm, and experiments that have no business working
                until they do.
              </p>
            </Reveal>
          </div>
        </div>

        {/* sketchbook */}
        <div className="mt-14 border-t-2 border-ink pt-8">
          <Reveal>
            <p className="stamp !text-red">Sketchbook</p>
            <h3 className="display mt-2 text-[clamp(1.5rem,3.4vw,2.4rem)]">
              Doodles, studies &amp; tiny worlds
            </h3>
            <p className="mt-2 max-w-[56ch] text-sm text-inksoft">
              Original pieces drawn in code. They sit in greyscale to keep the page quiet —
              hover to let the colour back in.
            </p>
          </Reveal>
          <div className="mt-6">
            <ArtGallery showHeading={false} />
          </div>
        </div>
      </div>
    </section>
  );
}
