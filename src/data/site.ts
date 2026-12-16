/**
 * Single source of truth for portfolio content.
 * Update links, email, and copy here — every section reads from this file.
 */

export const profile = {
  name: "Qanita Binte Younas",
  firstName: "Qanita",
  initials: "QY",
  title: "Full Stack Engineer",
  stackLine: "React.js · Next.js · TypeScript · Node.js",
  location: "Pakistan",
  availability: "Available for international remote roles",
  email: "qanitayounas973@gmail.com",
  // International format, e.g. "+92 300 1234567". Leave empty to hide the phone link.
  phone: "",
  github: "https://github.com/qanitayounas",
  linkedin: "https://www.linkedin.com/",
  // Add your CV as /public/resume.pdf, then set resumeAvailable to true.
  resumeUrl: "/resume.pdf",
  resumeAvailable: false,
  siteUrl: "https://qanitayounas.vercel.app",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

export type Role = {
  company: string;
  role: string;
  period: string;
  mode: string;
  current?: boolean;
  summary: string;
  points: string[];
  tags: string[];
};

export const experience: Role[] = [
  {
    company: "BoxTech",
    role: "Full Stack Engineer",
    period: "Aug 2026 — Present",
    mode: "Remote · Dubai, UAE",
    current: true,
    summary:
      "Building a fleet management and vehicle tracking platform, plus the automation and AI workflows around it.",
    points: [
      "Develop responsive dashboards and interactive components for vehicle monitoring and live tracking.",
      "Build parsers that turn raw incoming data into structured records the platform can use.",
      "Build workflow automations and agentic AI workflows that take repetitive operational tasks off the team.",
      "Integrate backend APIs into data-driven views for reporting and fleet analytics.",
      "Turn real product requirements into usable interfaces and iterate on usability with the team.",
    ],
    tags: ["React", "TypeScript", "REST APIs", "Parsers", "Automation", "Agentic AI"],
  },
  {
    company: "DevEntia Tech",
    role: "Junior MERN Stack Developer",
    period: "Apr 2026 — Jul 2026",
    mode: "Remote",
    summary:
      "Shipped full-stack features across business applications on the MERN stack.",
    points: [
      "Built and maintained features end to end with React, Node.js, Express and MongoDB.",
      "Delivered dashboards, multi-step forms and automation flows for business workflows.",
      "Connected frontend features to REST APIs and third-party services.",
    ],
    tags: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    company: "Big0 Dev",
    role: "Web Development Intern",
    period: "Sep 2025 — Mar 2026",
    mode: "Remote",
    summary:
      "Worked on practical web features and built a solid foundation in frontend and API work.",
    points: [
      "Implemented application features and UI tasks on assigned projects.",
      "Strengthened API integration skills and collaborated on debugging and code fixes.",
    ],
    tags: ["JavaScript", "React", "APIs"],
  },
];

export type Project = {
  slug: string;
  name: string;
  kind: string;
  description: string;
  highlights: string[];
  tech: string[];
  image?: string;
  imageAlt?: string;
  live?: string;
  github?: string;
  confidential?: boolean;
};

export const projects: Project[] = [
  {
    slug: "fleet",
    name: "Fleet Management Platform",
    kind: "Professional work · BoxTech",
    description:
      "A fleet management and vehicle tracking platform: monitoring, live tracking views, reports and operational insights for fleet teams, backed by data parsers and automated workflows.",
    highlights: [
      "Vehicle monitoring & tracking interfaces",
      "Reporting and fleet analytics dashboards",
      "Data parsers, workflow automation & agentic AI",
    ],
    tech: ["React", "TypeScript", "JavaScript", "Node.js", "REST APIs", "AI agents"],
    confidential: true,
  },
  {
    slug: "ninja-crm",
    name: "Ninja CRM",
    kind: "CRM & business dashboard",
    description:
      "A multi-module CRM for managing leads and business workflows: a sales pipeline, contacts, tasks, calendar, messaging, marketing and reports, behind a role-aware dashboard layout.",
    highlights: [
      "Drag-and-drop Kanban task board",
      "Analytics and reporting views with charts",
      "Login, sign-up and role-based navigation",
    ],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Recharts", "dnd-kit"],
    image: "/projects/ninja.png",
    imageAlt: "Ninja CRM sign-in screen with the headline 'Convert leads into clients'",
    live: "https://ninja-crm-psi.vercel.app/",
    github: "https://github.com/qanitayounas/ninja-crm",
  },
  {
    slug: "legacy",
    name: "Legacy Code Vault",
    kind: "Product website",
    description:
      "A website for a digital legacy platform where people preserve memories, documents and video messages for future generations. Editorial layout, product walkthrough and pricing.",
    highlights: [
      "Editorial, serif-led visual design",
      "Feature, walkthrough and pricing sections",
      "Fully responsive multi-section layout",
    ],
    tech: ["Next.js", "React", "App Router", "Vercel"],
    image: "/projects/legacy.png",
    imageAlt: "Legacy Code Vault homepage hero reading 'Your Legacy, Preserved for Eternity'",
    live: "https://legacy-app-swart.vercel.app/",
  },
  {
    slug: "diodona",
    name: "Diodona",
    kind: "Venue & restaurant website",
    description:
      "A multi-page website for an event restaurant and wedding venue near Varese, Italy, with location pages, events, a contact and booking form, and newsletter sign-up.",
    highlights: [
      "Multi-page routing: location, events, contact",
      "Booking inquiry form",
      "Optimised imagery with Next.js",
    ],
    tech: ["Next.js", "React", "Vercel"],
    image: "/projects/diodona.png",
    imageAlt: "Diodona homepage with an Italian serif headline above a garden photo with string lights",
    live: "https://diodona.vercel.app/",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    note: "Primary focus",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Material UI"],
  },
  {
    title: "Backend",
    note: "APIs & services",
    items: ["Node.js", "Express.js", "REST APIs", "Data parsers", "Auth & Authorization", "JWT", "OAuth", "Socket.IO"],
  },
  {
    title: "Database",
    note: "Data layer",
    items: ["MongoDB", "Mongoose", "PostgreSQL", "Prisma ORM"],
  },
  {
    title: "Tools",
    note: "Daily workflow",
    items: ["Git & GitHub", "Postman", "VS Code", "Figma", "Canva", "Claude Code"],
  },
  {
    title: "AI & Automation",
    note: "Used at work",
    items: ["Agentic AI workflows", "AI agents", "Workflow automation", "AI integrations", "API integrations"],
  },
] as const;

export const services = [
  {
    title: "Frontend Development",
    body: "Responsive, accessible interfaces in React and Next.js with clean component architecture.",
    icon: "layout",
  },
  {
    title: "Full Stack Development",
    body: "Features built end to end, from UI to Node.js/Express APIs and the database behind them.",
    icon: "layers",
  },
  {
    title: "API Integration",
    body: "Connecting REST APIs and third-party services, with real-time updates where they help.",
    icon: "plug",
  },
  {
    title: "Dashboard Development",
    body: "Data-dense dashboards, tables, charts and reports that stay readable and fast.",
    icon: "chart",
  },
  {
    title: "Database Integration",
    body: "Modelling and querying data with MongoDB/Mongoose and PostgreSQL/Prisma.",
    icon: "database",
  },
  {
    title: "AI & Workflow Automation",
    body: "Building agentic AI workflows and automations that handle repetitive business tasks end to end.",
    icon: "sparkles",
  },
] as const;
