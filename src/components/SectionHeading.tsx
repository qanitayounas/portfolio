import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
};

export function SectionHeading({ index, eyebrow, title, intro, id }: Props) {
  return (
    <Reveal variant="blur" className="mb-12 grid gap-6 md:mb-16 lg:grid-cols-12 lg:gap-8">
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted lg:col-span-3 lg:items-start lg:pt-3">
        <span className="text-accent">{index}</span>
        <span className="draw-line h-px w-8 bg-accent/40" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <div className="lg:col-span-9">
        <h2
          id={id}
          className="max-w-3xl text-balance text-[2.1rem] font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl"
        >
          {title}
        </h2>
        {intro ? (
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            {intro}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}

/** Serif italic accent word used inside headings. */
export function Em({ children }: { children: ReactNode }) {
  return <em className="font-serif text-[1.08em] font-normal italic tracking-[-0.01em] text-accent">{children}</em>;
}
