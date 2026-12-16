import type { CSSProperties } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { profile } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { CopyEmail } from "./CopyEmail";

export function Contact() {
  const channels = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail, external: false },
    ...(profile.phone
      ? [{ label: "Phone / WhatsApp", value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, "")}`, Icon: Phone, external: false }]
      : []),
    { label: "LinkedIn", value: "Connect with me", href: profile.linkedin, Icon: LinkedInIcon, external: true },
    { label: "GitHub", value: "github.com/qanitayounas", href: profile.github, Icon: GitHubIcon, external: true },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 px-3 py-6 sm:px-5 sm:py-10">
      <div style={{ "--spot": "rgb(139 123 255 / 0.16)" } as CSSProperties}
        className="spotlight relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-ink px-6 py-20 text-paper sm:px-12 sm:py-28">
        {/* subtle background detail */}
        <div
          className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_70%_at_80%_20%,black,transparent)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 -top-32 size-[480px] rounded-full bg-[radial-gradient(closest-side,rgb(91_69_245/0.45),transparent)]"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-5xl gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <Reveal variant="blur">
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-white/50">
              <span className="text-[#a99bff]">06</span>
              <span className="draw-line h-px w-8 bg-white/30" aria-hidden="true" />
              Contact
            </p>
            <h2
              id="contact-title"
              className="mt-6 text-balance text-[2.5rem] font-medium leading-[1.04] tracking-[-0.04em] sm:text-6xl"
            >
              Have a project or{" "}
              <span className="font-serif text-[1.1em] font-normal italic text-[#a99bff]">opportunity</span> in
              mind?
            </h2>
            <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-white/60">
              I&apos;m open to full-time remote roles with international teams, and to selected
              freelance projects. Tell me what you&apos;re building.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent("Opportunity for Qanita")}`}
                data-magnetic
                className="btn-shine group inline-flex items-center justify-center gap-2 rounded-full bg-paper px-6 py-3.5 text-sm font-medium text-ink hover:bg-[#a99bff]"
              >
                <Mail className="size-4 transition-transform duration-300 group-hover:-rotate-12" aria-hidden="true" />
                Get in touch
              </a>
              <CopyEmail email={profile.email} />
            </div>
          </Reveal>

          <Reveal delay={150} variant="scale">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03]">
              <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4 text-sm text-white/80">
                <span className="relative size-2 rounded-full bg-signal text-signal pulse-dot" />
                {profile.availability}
              </div>
              <ul className="stagger">
                {channels.map(({ label, value, href, Icon, external }) => (
                  <li key={label} className="border-b border-white/10 last:border-b-0">
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.04]"
                    >
                      <Icon className="size-5 text-white/70" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium">{label}</span>
                        <span className="block truncate text-sm text-white/50">{value}</span>
                      </span>
                      <ArrowUpRight
                        className="size-4 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                        aria-hidden="true"
                      />
                      {external ? <span className="sr-only">(opens in a new tab)</span> : null}
                    </a>
                  </li>
                ))}
                <li className="px-5 py-4 text-sm text-white/50">
                  Based in {profile.location} (UTC+5). Comfortable overlapping with EU, UK and Gulf hours.
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
