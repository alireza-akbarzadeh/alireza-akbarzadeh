/**
 * Résumé content.
 *
 * Kept separate from `data/index.ts` on purpose, and the duplication is
 * deliberate rather than accidental:
 *
 * - The homepage groups tools by how they are used. The CV groups skills by
 *   category so they are easy to scan.
 * - Experience bullets belong to the CV; the homepage renders one prose
 *   paragraph per role. The *identity* of each role — title, company, period —
 *   is not duplicated: it is read from `workExperience`, so the two surfaces
 *   can never disagree about where he worked or when.
 */

export type ResumeSkillGroup = {
  label: string;
  items: string;
};

export const resumeHeader = {
  name: "Alireza Akbarzadeh",
  title: "Senior Frontend Engineer",
  location: "Tehran, Iran",
  languages: "Persian / English",
};

export const resumeSummary =
  "Senior Frontend Engineer with six years of experience building production web apps. At Tapsi Shop, I lead frontend architecture for the storefront, admin panel, and vendor tools. My work spans React and Next.js architecture, shared design systems, and web performance.";

export const resumeSkills: ResumeSkillGroup[] = [
  {
    label: "Languages",
    items: "TypeScript, JavaScript (ES2015+), HTML5, CSS3",
  },
  {
    label: "Frameworks",
    items:
      "React, Next.js (App Router, RSC, SSR/SSG, streaming, caching), React Native, Vue 3",
  },
  {
    label: "Architecture",
    items:
      "Frontend system design, Feature-Sliced Design, Atomic Design, monorepos (Nx, Turborepo)",
  },
  {
    label: "State & Data",
    items:
      "Redux Toolkit, Zustand, TanStack Query, SWR, GraphQL (Apollo), REST API design",
  },
  {
    label: "UI & Design Systems",
    items:
      "Design tokens, Storybook, Tailwind CSS, shadcn/ui, Radix UI, accessibility (WCAG 2.1 AA)",
  },
  {
    label: "Performance",
    items:
      "Core Web Vitals, React Profiler, Lighthouse, bundle analysis, code splitting, Sharp",
  },
  {
    label: "Testing & Quality",
    items:
      "Jest, Vitest, React Testing Library, Cypress, Playwright, error boundaries, monitoring",
  },
  {
    label: "Tooling",
    items:
      "Git, Docker, GitLab CI/CD, Azure DevOps, Vite, Webpack, ESLint, Nx / Turborepo",
  },
  {
    label: "AI Engineering",
    items:
      "Claude, LLM APIs in product features, and AI-assisted development",
  },
];

export type ResumeRole = {
  /** Matches `workExperience[].id`, so title/company/period are never re-typed. */
  experienceId: number;
  city: string;
  /** One line under the role header describing the product and stack. */
  context: string;
  bullets: string[];
};

export const resumeRoles: ResumeRole[] = [
  {
    experienceId: 1,
    city: "Tehran",
    context:
      "E-commerce monorepo for the storefront, admin panel, and vendor tools, built with Next.js and TypeScript.",
    bullets: [
      "Lead frontend architecture across three products. Introduced Feature-Sliced Design to clarify ownership of state and data, reduce dependencies between features, and help teams ship independently.",
      "Improved Core Web Vitals and load performance by roughly 30% through route-level rendering and caching, profiling, bundle analysis, and image optimization with Sharp.",
      "Built a shared design system with design tokens, Atomic Design, and Storybook. Feature delivery got about 20% faster, and the UI stayed consistent across the three products.",
      "Introduced typed API contracts, lint and CI checks, error boundaries, and monitoring. Production bugs fell by about 20%. Mentor engineers through code reviews and technical sessions.",
    ],
  },
  {
    experienceId: 2,
    city: "Tehran",
    context:
      "Three production web apps built with React, Next.js, and TypeScript across trading, e-commerce, and internal knowledge management.",
    bullets: [
      "Built the trading interface with live prices and order books. Kept state consistent and rendering responsive under frequent market updates.",
      "Built the shared component library and implemented JWT authentication with role-based access. Improved loading on low-bandwidth connections with code splitting and SWR caching.",
    ],
  },
];

export type ResumeProject = {
  name: string;
  /** Shown as a link when present. */
  href?: string;
  /** Short label for the link, e.g. a repo path. */
  hrefLabel?: string;
  blurb: string;
  stack?: string;
};

export const resumeProjects: ResumeProject[] = [
  {
    name: "NovaStudio",
    href: "https://github.com/alireza-akbarzadeh/NovaStudio",
    hrefLabel: "github.com/alireza-akbarzadeh/NovaStudio",
    blurb:
      "A browser IDE with a Monaco editor, Node.js through WebContainers, GitHub clone and publish, collaborative editing with Liveblocks and Yjs, and an AI assistant that can use project files.",
    stack: "Next.js 16, React 19, TypeScript, Convex, Clerk, Vercel AI SDK",
  },
  {
    name: "Luxe",
    blurb:
      "A Go API and Next.js storefront and admin dashboard covering checkout, fulfillment, and returns. The frontend generates its API hooks from the backend’s OpenAPI spec.",
  },
  {
    name: "Stramify",
    blurb:
      "A Nuxt 4 and Vue 3 streaming platform with role-based access, live chat, a custom player, and ranked recommendations. The repository records the reasons behind the architecture decisions.",
  },
];

/**
 * Filename the browser suggests when the PDF is saved.
 * Underscores rather than spaces: a recruiter's ATS upload field and half the
 * mail clients in the world still mangle spaces in filenames.
 */
export const resumePdfPath = "/alireza-akbarzadeh-cv.pdf";
