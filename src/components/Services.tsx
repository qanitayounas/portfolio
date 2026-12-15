import { BarChart3, Database, Layers, LayoutTemplate, Plug, Sparkles, type LucideIcon } from "lucide-react";
import { services } from "@/data/site";
import { Em, SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const icons: Record<(typeof services)[number]["icon"], LucideIcon> = {
  layout: LayoutTemplate,
  layers: Layers,
  plug: Plug,
  chart: BarChart3,
  database: Database,
  sparkles: Sparkles,
};

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="services-title"
          index="05"
          eyebrow="What I do"
          title={
            <>
              Where I can help your team <Em>from day one.</Em>
            </>
          }
        />

        <ul className="grid overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3 [&>li]:bg-card gap-px">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal as="li" key={s.title} delay={(i % 3) * 80} variant="scale" className="spotlight group relative p-7 sm:p-8">
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-xl border border-line bg-paper text-ink transition-[color,background-color,border-color,rotate,scale] duration-500 group-hover:-rotate-6 group-hover:scale-110 group-hover:border-accent/30 group-hover:bg-accent-soft group-hover:text-accent">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] text-muted/70">0{i + 1}</span>
                </div>
                <h3 className="mt-8 text-lg font-medium tracking-tight text-ink transition-transform duration-500 group-hover:translate-x-1">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
