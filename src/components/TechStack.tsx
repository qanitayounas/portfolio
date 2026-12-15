import { skillGroups } from "@/data/site";
import { Em, SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function TechStack() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="scroll-mt-20 border-t border-line bg-paper-2/60 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="skills-title"
          index="04"
          eyebrow="Tech stack"
          title={
            <>
              Tools I use to <Em>ship</Em>, grouped by layer.
            </>
          }
        />

        <div className="divide-y divide-line border-y border-line">
          {skillGroups.map((group, i) => (
            <Reveal
              key={group.title}
              delay={i * 60}
              className="grid gap-4 py-7 md:grid-cols-12 md:items-center md:gap-8"
            >
              <div className="md:col-span-3">
                <h3 className="text-lg font-medium tracking-tight text-ink">{group.title}</h3>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{group.note}</p>
              </div>
              <ul className="stagger flex flex-wrap gap-2 md:col-span-9" aria-label={`${group.title} skills`}>
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-card px-3.5 py-1.5 text-sm text-ink-2 transition-[color,border-color,translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent hover:shadow-[0_8px_20px_-12px_rgb(91_69_245/0.5)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
