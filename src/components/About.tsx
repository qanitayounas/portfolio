import { Em, SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const facts = [
  { label: "Currently", value: "Full Stack Engineer at BoxTech" },
  { label: "Working on", value: "Fleet platform, parsers & automation" },
  { label: "Strongest in", value: "React, Next.js & TypeScript UIs" },
  { label: "Also building", value: "Agentic AI & workflow automation" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="about-title"
          index="02"
          eyebrow="About"
          title={
            <>
              I turn complex requirements into software people <Em>actually enjoy</Em> using.
            </>
          }
        />

        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <Reveal className="space-y-5 text-pretty text-[1.05rem] leading-[1.75] text-ink-2 md:col-span-8 lg:col-span-6 lg:col-start-4">
            <p>
              I&apos;m a Full Stack Engineer who builds web applications for real businesses:
              fleet management systems, CRM dashboards, business platforms and the REST APIs
              that power them.
            </p>
            <p>
              My home ground is the frontend. I care about component structure, predictable state,
              responsive layouts and the small interaction details that make a dashboard feel fast.
              I also work across the stack with Node.js and Express, MongoDB and PostgreSQL,
              authentication with JWT and OAuth, and third-party integrations.
            </p>
            <p>
              Right now I work remotely with a team in Dubai on a vehicle tracking platform. I&apos;m
              looking for an international remote team where I can keep shipping product work
              and grow as an engineer.
            </p>
          </Reveal>

          <Reveal delay={120} variant="scale" className="md:col-span-4 lg:col-span-3">
            <dl className="stagger spotlight divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card">
              {facts.map((f) => (
                <div key={f.label} className="px-5 py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{f.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
