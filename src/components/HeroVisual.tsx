import type { CSSProperties, ReactNode } from "react";
import { ApiCard } from "./motion/ApiCard";

/**
 * Developer-themed composition: an editor window describing the engineer
 * (lines type in on load), a cycling API card, and tech labels — each on
 * its own parallax layer.
 */

const K = ({ children }: { children: ReactNode }) => <span className="text-[#c4b5fd]">{children}</span>;
const S = ({ children }: { children: ReactNode }) => <span className="text-[#86efac]">{children}</span>;
const P = ({ children }: { children: ReactNode }) => <span className="text-[#93c5fd]">{children}</span>;
const C = ({ children }: { children: ReactNode }) => <span className="text-[#6b7280]">{children}</span>;

const lines: ReactNode[] = [
  <C key="c">{"// engineer.ts"}</C>,
  <>
    <K>export const</K> <P>engineer</P> = {"{"}
  </>,
  <>
    {"  "}name: <S>&quot;Qanita Binte Younas&quot;</S>,
  </>,
  <>
    {"  "}role: <S>&quot;Full Stack Engineer&quot;</S>,
  </>,
  <>
    {"  "}focus: [<S>&quot;frontend&quot;</S>, <S>&quot;dashboards&quot;</S>, <S>&quot;APIs&quot;</S>],
  </>,
  <>
    {"  "}stack: {"{"}
  </>,
  <>
    {"    "}ui: [<S>&quot;React&quot;</S>, <S>&quot;Next.js&quot;</S>, <S>&quot;TypeScript&quot;</S>],
  </>,
  <>
    {"    "}api: [<S>&quot;Node.js&quot;</S>, <S>&quot;Express&quot;</S>],
  </>,
  <>
    {"    "}data: [<S>&quot;MongoDB&quot;</S>, <S>&quot;PostgreSQL&quot;</S>],
  </>,
  <>{"  },"}</>,
  <>
    {"  "}workflow: [<S>&quot;Claude Code&quot;</S>, <S>&quot;human review&quot;</S>],
  </>,
  <>
    {"  "}remote: <K>true</K>,
  </>,
  <>
    {"}"} <K>satisfies</K> <P>Engineer</P>;<span className="caret ml-0.5 inline-block h-4 w-[7px] translate-y-0.5 bg-[#c4b5fd]" />
  </>,
];

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]" aria-hidden="true">
      {/* soft accent glow */}
      <div className="absolute -inset-10 -z-10 rounded-[48px] bg-[radial-gradient(closest-side,rgb(91_69_245/0.16),transparent)]" />

      {/* Editor window */}
      <div data-depth="10">
        <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#14141b] shadow-[0_30px_80px_-30px_rgb(21_21_28/0.55)]">
          <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3">
            <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
            <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
            <span className="size-2.5 rounded-full bg-[#28c840]/80" />
            <div className="ml-3 flex gap-1 font-mono text-[11px]">
              <span className="rounded-md bg-white/[0.08] px-2.5 py-1 text-white/80">engineer.ts</span>
              <span className="px-2.5 py-1 text-white/35">api.ts</span>
            </div>
          </div>
          <pre className="overflow-x-auto px-0 py-4 font-mono text-[11.5px] leading-[1.75] text-white/85 sm:text-[13px]">
            {lines.map((line, i) => (
              <div key={i} className="flex">
                <span className="line-no w-10 shrink-0 select-none pr-4 text-right text-white/20" style={d(650 + i * 110)}>
                  {i + 1}
                </span>
                <code className="code-line whitespace-pre" style={d(650 + i * 110)}>
                  {line}
                </code>
              </div>
            ))}
          </pre>
          {/* status bar */}
          <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2 font-mono text-[10px] text-white/35">
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-[#34d399]" />
              main
            </span>
            <span>TypeScript · UTF-8</span>
          </div>
        </div>
      </div>

      {/* API card */}
      <div data-depth="26" className="absolute -bottom-20 left-3 sm:-left-10">
        <div className="load-in" style={d(2000)}>
          <div className="float-slow">
            <ApiCard />
          </div>
        </div>
      </div>

      {/* Tech labels anchored to the editor */}
      <div data-depth="18" className="absolute -right-3 top-10 hidden flex-col items-end gap-2 sm:flex">
        {["React", "Next.js", "Node.js"].map((t, i) => (
          <span
            key={t}
            className="load-in rounded-full border border-line bg-card/95 px-3 py-1 font-mono text-[11px] text-ink-2 shadow-sm"
            style={d(1400 + i * 120)}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
