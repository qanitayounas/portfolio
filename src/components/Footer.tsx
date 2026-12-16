import { Mail, Phone } from "lucide-react";
import { profile } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  const links = [
    { label: "GitHub", href: profile.github, Icon: GitHubIcon, external: true },
    { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon, external: true },
    { label: "Email", href: `mailto:${profile.email}`, Icon: Mail, external: false },
    ...(profile.phone
      ? [{ label: "Phone", href: `tel:${profile.phone.replace(/[^+\d]/g, "")}`, Icon: Phone, external: false }]
      : []),
  ];

  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
      <p className="text-sm text-muted">
        © {year} {profile.name}. Built with Next.js & TypeScript.
      </p>
      <ul className="flex items-center gap-1">
        {links.map(({ label, href, Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-card hover:text-ink"
              aria-label={label}
            >
              <Icon className="size-[18px]" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
