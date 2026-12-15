const items = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Prisma",
  "Tailwind CSS",
  "Socket.IO",
  "REST APIs",
  "JWT & OAuth",
  "Material UI",
];

/** Decorative infinite ribbon of technologies; pauses on hover. */
export function TechMarquee() {
  const row = (hidden?: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden ? "true" : undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap">
          <span className="px-6 text-lg font-medium tracking-tight text-ink/70 transition-colors hover:text-accent sm:text-xl">
            {t}
          </span>
          <span className="font-serif text-xl italic text-accent/60" aria-hidden="true">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className="marquee relative overflow-hidden border-y border-line bg-card/60 py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      aria-label="Technologies I work with"
      role="region"
    >
      <div className="marquee-track flex w-max">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
