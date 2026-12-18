import { EDUCATION, EXPERIENCE, SKILL_CATEGORIES } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

const METADATA: { k: string; v: string }[] = [
  { k: "Discipline", v: "Full-stack · AI/ML · Embedded" },
  { k: "Degree", v: "B.Tech, Computer Science & Engineering" },
  { k: "Institution", v: EDUCATION.school },
  { k: "Batch", v: EDUCATION.batch },
];

export function Intro() {
  return (
    <section id="about" aria-label="Education, skills, and experience" className="scroll-mt-20 border-b-2 border-ink">
      <div className="wrap py-14 md:py-20">
        <div className="intro-layout">
          <div className="intro-profile">
            <Reveal delay={100}>
              <div className="border-t-2 border-ink pt-4">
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

            <Reveal delay={140}>
              <dl className="intro-metadata mt-7 border-t-2 border-ink pt-2">
                {METADATA.map((item) => (
                  <div key={item.k} className="intro-meta-row">
                    <dt className="mono-meta">{item.k}</dt>
                    <dd>{item.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={80} className="intro-skills">
            <div className="border-t-2 border-ink pt-4">
              <p className="mono-meta">Technical skills</p>
              <p className="mt-2 max-w-[48ch] text-sm text-inksoft">
                Explore the areas I work in. Open a group to see the tools and technologies.
              </p>
            </div>
            <div className="intro-skill-list">
              {SKILL_CATEGORIES.map((category, index) => (
                <details key={category.id} className="intro-skill-group" open={index === 0}>
                  <summary>
                    <span>{category.label}</span>
                    <span className="intro-skill-count" aria-hidden="true">
                      {String(category.items.length).padStart(2, "0")}
                    </span>
                  </summary>
                  <ul className="mt-3 flex flex-wrap gap-1.5 pb-2">
                    {category.items.map((item) => (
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
                </details>
              ))}
            </div>
          </Reveal>

          <div className="intro-experience">
            <Reveal>
              <div className="border-t-2 border-ink pt-4">
                <p className="mono-meta">Professional experience</p>
                <p className="mt-2 max-w-[48ch] text-sm text-inksoft">
                  Selected roles where I turned ideas into shipped work.
                </p>
              </div>
            </Reveal>
            <ol className="intro-experience-list">
              {EXPERIENCE.map((experience, index) => (
                <Reveal as="li" key={experience.id} delay={index * 70} className="intro-experience-card">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="display text-[clamp(1.02rem,2vw,1.35rem)]">
                      {experience.company}
                    </p>
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-grey">
                      Internship
                    </p>
                  </div>
                  <p className="mt-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-red">
                    {experience.role}
                  </p>
                  <p className="t-small mt-2 text-inksoft">{experience.summary}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {experience.stack.map((skill) => (
                      <li key={skill} className="tag !text-[0.62rem]">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
