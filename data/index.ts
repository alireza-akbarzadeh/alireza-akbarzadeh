export const navItems = [
  { name: "About", link: "#about" },
  { name: "Work", link: "#projects" },
  { name: "Experience", link: "#experience" },
  { name: "Tools", link: "#stack" },
  { name: "Contact", link: "#contact" },
];

/** Recruiter-scannable proof points, shown under the hero CTAs. */
export const heroFacts = [
  { value: "6 years", label: "building production web apps" },
  { value: "3 products", label: "share one design system" },
  { value: "~30%", label: "better load performance at Tapsi Shop" },
];

export const principles = [
  {
    id: 1,
    title: "Give state a clear owner",
    body: "Decide which feature owns the data and how other features can use it. A teammate should be able to trace a change without searching the whole app.",
  },
  {
    id: 2,
    title: "Share the patterns teams repeat",
    body: "Keep tokens and reusable components in Storybook, with examples of how to use them. Teams can build their own screens without solving the same UI problems again.",
  },
  {
    id: 3,
    title: "Catch mistakes early",
    body: "Typed API contracts and CI checks catch common mistakes before release. Error boundaries and monitoring help us find the issues that only show up in production.",
  },
  {
    id: 4,
    title: "Compare the before and after",
    body: "I use Core Web Vitals and bundle analysis to judge changes to rendering, caching, or code splitting. I want to know which change helped and by how much.",
  },
];

// The featured case study now lives in data/projects.ts as the "tapsi-shop"
// entry, so the home-page section and its detail page share one source.

export const stackGroups = [
  {
    id: 1,
    label: "Frontend",
    note: "My day-to-day stack",
    items: [
      "TypeScript",
      "React",
      "Next.js (App Router, RSC)",
      "TanStack Query",
      "Tailwind CSS",
      "shadcn/ui",
      "Zod",
      "Storybook",
    ],
  },
  {
    id: 2,
    label: "Other production tools",
    note: "Mobile, backend, and data",
    items: [
      "Vue 3 / Nuxt",
      "React Native",
      "Node",
      "PostgreSQL + Drizzle",
      "GraphQL",
      "Redux Toolkit",
      "Zustand",
    ],
  },
  {
    id: 3,
    label: "Testing and performance",
    note: "From local checks to production",
    items: [
      "Vitest / Jest",
      "Playwright",
      "React Testing Library",
      "Lighthouse & Core Web Vitals",
      "Sentry",
      "Accessibility (WCAG 2.1 AA)",
    ],
  },
  {
    id: 4,
    label: "Build tools and AI",
    note: "For development and delivery",
    items: [
      "Nx / Turborepo",
      "Docker",
      "GitHub Actions",
      "GitLab CI",
      "Azure DevOps",
      "Claude & LLM APIs in product",
    ],
  },
];

// Project data moved to data/projects.ts, which carries the full case-study
// shape the detail pages render. Re-exported here so existing `@/data` imports
// keep working.
export { projects, getProject } from "./projects";
export type { Project, ProjectSection, ProjectLink } from "./projects";

export type WorkExperience = {
  id: number;
  title: string;
  company: string;
  period: string;
  desc: string;
};

export const workExperience: WorkExperience[] = [
  {
    id: 1,
    title: "Senior Frontend Engineer",
    company: "Tapsi Shop",
    period: "Jun 2022 — Present",
    desc: "Lead frontend architecture across the storefront, admin, and vendor panels. I introduced clear module boundaries and a shared design system in Storybook. I also set up typed API contracts, CI checks, and production error monitoring.",
  },
  {
    id: 2,
    title: "Frontend Developer",
    company: "Digialpha",
    period: "Apr 2021 — Apr 2022",
    desc: "Built three web apps with React, Next.js, and TypeScript across trading, e-commerce, and internal knowledge management. I developed the trading interface with live prices and order books, and built the component library used by all three apps.",
  },
];

export type SocialLink = {
  id: number;
  /** Keyed to the lucide icon map in components/Footer.tsx. */
  icon: "github" | "x" | "linkedin";
  label: string;
  href: string;
};

export const socialMedia: SocialLink[] = [
  {
    id: 1,
    icon: "github",
    label: "GitHub",
    href: "https://github.com/alireza-akbarzadeh",
  },
  {
    id: 2,
    icon: "x",
    label: "X",
    href: "https://x.com/AAkbarzadehDev",
  },
  {
    id: 3,
    icon: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/alireza-akbarzadeh/",
  },
];

/**
 * Portrait for the About section.
 *
 * null until a real photograph exists — About renders no image slot at all
 * rather than a placeholder. The repo previously shipped `public/profile.svg`,
 * a stock photograph of an unrelated person; on a portfolio that is worse than
 * having no photo, so the slot stays empty until it is genuinely you.
 *
 * TODO (Alireza): drop a square photo at public/portrait.jpg (1000x1000 or
 * larger, it gets resized) and set this to { src: "/portrait.jpg", alt: "..." }.
 */
export const portrait: { src: string; alt: string } | null = null;

export const contactEmail = "work.alireza.akbarzadeh@gmail.com";
