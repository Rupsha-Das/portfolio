import { INFO_STRIP } from "@/lib/content";
import { Marquee } from "@/components/ui/Marquee";

/**
 * Personal information strip — one continuous sentence about who I am,
 * running edge to edge between heavy rules.
 */
export function InfoStrip() {
  return (
    <section
      aria-label="Quick facts"
      className="border-y-2 border-ink bg-paper2 py-3 md:py-4"
    >
      <div className="cond text-[clamp(1.5rem,4.4vw,2.75rem)]">
        <Marquee duration={38}>
          {INFO_STRIP.map((item) => (
            <span key={item} className="flex items-center gap-[0.5em] pr-[0.5em]">
              <span>{item}</span>
              <span aria-hidden className="text-red">
                ✳
              </span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
