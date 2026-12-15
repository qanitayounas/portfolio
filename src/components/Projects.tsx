import Image from "next/image";
import { ArrowUpRight, Lock } from "lucide-react";
import { projects, profile, type Project } from "@/data/site";
import { GitHubIcon } from "./BrandIcons";
import { FleetVisual } from "./FleetVisual";
import { Em, SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

function hostname(url: string) {
  return new URL(url).hostname;
}

function Preview({ project, priority }: { project: Project; priority?: boolean }) {
  if (project.confidential || !project.image) return <FleetVisual />;
  return (
    <div className="flex h-full flex-col bg-card">
      {/* browser chrome */}
      <div className="flex items-center gap-2 border-b border-line bg-card px-3.5 py-2.5">
        <span className="size-2 rounded-full bg-ink/15" />
        <span className="size-2 rounded-full bg-ink/15" />
        <span className="size-2 rounded-full bg-ink/15" />
        {project.live ? (
          <span className="ml-2 truncate rounded-md bg-paper-2 px-2.5 py-0.5 font-mono text-[10.5px] text-muted">
            {hostname(project.live)}
          </span>
        ) : null}
      </div>
      <div className="relative flex-1 overflow-hidden">
        <Image
          src={project.image}
          alt={project.imageAlt ?? `${project.name} screenshot`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 640px, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        />
      </div>
    </div>
  );
}

function Actions({ project }: { project: Project }) {
  if (project.confidential) {
    return (
      <p className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-2 text-xs text-muted">
        <Lock className="size-3.5" aria-hidden="true" />
        Code and screenshots are confidential. Happy to walk through it in an interview.
      </p>
    );
  }
  return (
    <div className="flex flex-wrap gap-2">
      {project.live ? (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          data-magnetic
          className="btn-shine group/btn inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-paper hover:bg-accent"
        >
          Live Demo
          <ArrowUpRight className="size-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" aria-hidden="true" />
          <span className="sr-only">(opens {project.name} in a new tab)</span>
        </a>
      ) : null}
      <a
        href={project.github ?? profile.github}
        target="_blank"
        rel="noopener noreferrer"
        data-magnetic
        className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 text-sm font-medium text-ink hover:border-ink/40"
      >
        <GitHubIcon className="size-4" />
        {project.github ? "Source" : "GitHub"}
        <span className="sr-only">(opens GitHub in a new tab)</span>
      </a>
    </div>
  );
}

function Meta({ project, index }: { project: Project; index: number }) {
  return (
    <>
      <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        <span className="text-accent">P.0{index + 1}</span>
        {project.kind}
      </p>
      <h3 className="mt-3 text-2xl font-medium tracking-tight text-ink transition-colors duration-300 group-hover:text-accent sm:text-[1.75rem]">{project.name}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{project.description}</p>
      <ul className="mt-5 space-y-2">
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-3 text-sm text-muted">
            <span className="mt-[9px] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
            {h}
          </li>
        ))}
      </ul>
      <ul className="stagger mt-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {project.tech.map((t) => (
          <li key={t} className="rounded-md border border-line bg-paper px-2 py-1 font-mono text-[11px] text-ink-2">
            {t}
          </li>
        ))}
      </ul>
    </>
  );
}

function WideCard({ project, index, flip }: { project: Project; index: number; flip?: boolean }) {
  return (
    <Reveal
      as="article"
      className="spotlight group grid overflow-hidden rounded-3xl border border-line bg-card transition-shadow duration-500 hover:shadow-[0_30px_70px_-40px_rgb(21_21_28/0.35)] lg:grid-cols-[1.15fr_0.85fr]"
    >
      <div className={`relative border-b border-line lg:border-b-0 ${flip ? "lg:order-2 lg:border-l" : "lg:border-r"} ${project.confidential ? "aspect-[16/10] lg:aspect-auto lg:min-h-[440px]" : "flex items-center bg-paper-2 p-4 sm:p-8"}`}>
        {project.confidential ? (
          <Preview project={project} />
        ) : (
          <Reveal variant="clip" delay={150} className="w-full">
            <div data-tilt className="aspect-[1440/960] w-full overflow-hidden rounded-xl border border-line shadow-[0_24px_60px_-30px_rgb(21_21_28/0.35)]">
              <Preview project={project} priority={index === 1} />
            </div>
          </Reveal>
        )}
      </div>
      <div className="flex flex-col justify-between gap-8 p-7 sm:p-10">
        <div>
          <Meta project={project} index={index} />
        </div>
        <Actions project={project} />
      </div>
    </Reveal>
  );
}

function CompactCard({ project, index, delay }: { project: Project; index: number; delay: number }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="spotlight group flex flex-col overflow-hidden rounded-3xl border border-line bg-card transition-shadow duration-500 hover:shadow-[0_30px_70px_-40px_rgb(21_21_28/0.35)]"
    >
      <div className="border-b border-line bg-paper-2 p-4 sm:p-6">
        <Reveal variant="clip" delay={delay + 150}>
          <div data-tilt className="aspect-[1440/960] w-full overflow-hidden rounded-xl border border-line shadow-[0_24px_60px_-30px_rgb(21_21_28/0.35)]">
            <Preview project={project} />
          </div>
        </Reveal>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-8 p-7 sm:p-9">
        <div>
          <Meta project={project} index={index} />
        </div>
        <Actions project={project} />
      </div>
    </Reveal>
  );
}

export function Projects() {
  const [fleet, crm, ...rest] = projects;
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="projects-title"
          index="03"
          eyebrow="Selected work"
          title={
            <>
              Products I&apos;ve <Em>built</Em> and shipped.
            </>
          }
          intro="Professional product work and client builds. Screenshots come from the live sites. Work under NDA is shown as an illustration only."
        />

        <div className="space-y-6 sm:space-y-8">
          <WideCard project={fleet} index={0} />
          <WideCard project={crm} index={1} flip />
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
            {rest.map((p, i) => (
              <CompactCard key={p.slug} project={p} index={i + 2} delay={i * 100} />
            ))}
          </div>
        </div>

        <Reveal className="mt-12 flex justify-center">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-medium text-ink"
          >
            <GitHubIcon className="size-4" />
            <span className="border-b border-ink/20 pb-0.5 transition-colors group-hover:border-accent group-hover:text-accent">
              More on GitHub
            </span>
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
