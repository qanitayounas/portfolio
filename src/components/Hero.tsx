import type { CSSProperties } from "react";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/data/site";
import { HeroVisual } from "./HeroVisual";

const techLabels = ["React.js", "Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "PostgreSQL"];
// Headline, split into lines (from sm up) and words for the staggered reveal.
const headline = [
  [{ text: "Building" }, { text: "Digital" }],
  [{ text: "Products" }, { text: "That" }],
  [{ text: "Solve" }, { text: "Real", accent: true }, { text: "Problems.", accent: true }],
] as { text: string; accent?: boolean }[][];

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  let w = 0;
  const wordDelay = () => 120 + w++ * 70;

  return (
    <section id="top" className="relative overflow-hidden pt-[68px]">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      {/* drifting accent glow */}
      <div
        data-depth="-30"
        className="pointer-events-none absolute -right-40 top-10 -z-10 size-[560px] rounded-full bg-[radial-gradient(closest-side,rgb(91_69_245/0.12),transparent)]"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-5 [&>*]:min-w-0 pb-24 pt-14 sm:px-8 md:pt-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:pb-32 lg:pt-24">
        <div>
          <p
            className="load-in inline-flex items-center gap-2.5 rounded-full border border-line bg-card/80 py-1.5 pl-2.5 pr-3.5 text-[13px] text-ink-2 shadow-[0_1px_0_rgb(0_0_0/0.02)]"
            style={d(0)}
          >
            <span className="relative size-2 rounded-full bg-signal text-signal pulse-dot" />
            {profile.availability}
          </p>

          <h1 className="mt-7 text-[2.75rem] font-medium leading-[1.02] tracking-[-0.045em] text-ink sm:text-6xl lg:text-[4.35rem]">
            {headline.map((line, li) => (
              <span key={li} className="sm:block xl:whitespace-nowrap">
                {line.map(({ text, accent }) => (
                  <span key={text}>
                    <span className="word-mask">
                      <span
                        className={
                          accent
                            ? "pr-[0.04em] font-serif text-[1.1em] font-normal italic tracking-[-0.02em] text-accent"
                            : undefined
                        }
                        style={d(wordDelay() + (accent ? 60 : 0))}
                      >
                        {text}
                      </span>
                    </span>{" "}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="load-in mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted" style={d(700)}>
            I&apos;m Qanita, a Full Stack Engineer focused on building modern web applications,
            scalable interfaces, and meaningful digital experiences.
          </p>

          <div className="load-in mt-9 flex flex-col gap-3 sm:flex-row sm:items-center" style={d(820)}>
            <a
              href="#projects"
              data-magnetic
              className="btn-shine group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper hover:bg-accent"
            >
              View My Work
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              data-magnetic
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-card px-6 py-3.5 text-sm font-medium text-ink hover:border-ink/40"
            >
              Let&apos;s Connect
            </a>
          </div>

          <p className="load-in mt-8 flex max-w-xl items-start gap-3 text-sm leading-relaxed text-muted" style={d(900)}>
            <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
              <Sparkles className="size-3.5" aria-hidden="true" />
            </span>
            <span>
              <strong className="font-medium text-ink">AI-assisted, engineer-owned.</strong> I build with
              Claude Code to move faster, and I review, understand and own every line I ship.
            </span>
          </p>

          <div className="load-in mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-6" style={d(1000)}>
            <span className="inline-flex items-center gap-1.5 text-sm text-muted">
              <MapPin className="size-4" aria-hidden="true" />
              {profile.location} · UTC+5
            </span>
            <ul className="flex flex-wrap gap-1.5" aria-label="Core technologies">
              {techLabels.map((t, i) => (
                <li
                  key={t}
                  className="load-in rounded-md border border-line bg-card/70 px-2 py-0.5 font-mono text-[11px] text-ink-2 transition-colors hover:border-accent/40 hover:text-accent"
                  style={d(1060 + i * 50)}
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="load-in pb-16 lg:pb-8" style={d(300)}>
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
