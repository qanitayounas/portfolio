import { experience } from "@/data/site";
import { Em, SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { TimelineRail } from "./motion/TimelineRail";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-20 border-t border-line bg-paper-2/60 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="experience-title"
          index="02"
          eyebrow="Experience"
          title={
            <>
              Remote-first, shipping <Em>production</Em> features.
            </>
          }
          intro="Fully remote since day one, working across time zones with distributed teams."
        />

        <ol className="relative lg:ml-[25%]">
          <TimelineRail />
          {experience.map((job, i) => (
            <Reveal as="li" key={job.company} delay={i * 90} className="relative pb-12 pl-10 last:pb-0">
              <span
                className={`absolute left-0 top-[7px] grid size-[15px] place-items-center rounded-full border-2 scale-0 transition-[scale] delay-300 duration-500 [.is-visible_&]:scale-100 ${
                  job.current ? "border-accent bg-paper" : "border-line bg-paper"
                }`}
                aria-hidden="true"
              >
                {job.current ? <span className="relative size-[5px] rounded-full bg-accent text-accent pulse-dot" /> : null}
              </span>

              <article className="spotlight group rounded-2xl border border-line bg-card p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-ink/15 hover:shadow-[0_20px_50px_-30px_rgb(21_21_28/0.3)] sm:p-8">
                <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-medium tracking-tight text-ink">
                      {job.role}
                      <span className="text-muted"> · {job.company}</span>
                    </h3>
                    <p className="mt-1 text-sm text-muted">{job.mode}</p>
                  </div>
                  <p className="flex shrink-0 items-center gap-2 font-mono text-xs text-ink-2">
                    {job.current ? (
                      <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                        Current
                      </span>
                    ) : null}
                    <time>{job.period}</time>
                  </p>
                </header>

                <p className="mt-5 text-[15px] leading-relaxed text-ink-2">{job.summary}</p>
                <ul className="mt-4 space-y-2.5">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                      <span className="mt-[10px] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                <ul className="stagger mt-6 flex flex-wrap gap-1.5" aria-label="Technologies used">
                  {job.tags.map((t) => (
                    <li key={t} className="rounded-md bg-paper-2 px-2 py-1 font-mono text-[11px] text-ink-2">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
