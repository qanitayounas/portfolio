# Qanita Binte Younas — Portfolio

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · lucide-react

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Updating content

All copy lives in `src/data/site.ts`: profile, links, experience, projects, skills and services.

- **Phone**: set `profile.phone` (e.g. "+92 300 1234567"). The phone link stays hidden while it is empty.
- **LinkedIn**: set `profile.linkedin` to your profile URL.
- **Resume**: add your CV as `public/resume.pdf`, then set `profile.resumeAvailable = true`.
  Until then the buttons read "Resume on request" and link to the contact section.
- **Domain**: set `profile.siteUrl` once deployed. It's used for SEO, the sitemap and Open Graph.
- **Project screenshots**: in `public/projects/`, captured from the live sites. Replace them with any PNG/JPG at roughly 1440×900.
- **Fleet project**: confidential, so it uses an abstract illustration (`src/components/FleetVisual.tsx`) instead of a screenshot.

## Structure

```
src/app/            layout (fonts, metadata, JSON-LD), page, icon, OG image, robots, sitemap
src/components/     Navbar, Hero, About, Experience, Projects, TechStack, Services, Contact, Footer
src/data/site.ts    content
```
# portfolio
