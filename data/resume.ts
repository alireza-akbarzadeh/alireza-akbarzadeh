export type ResumeSkillGroup = {
  label: string;
  items: string;
};

export const resumeHeader = {
  name: "Alireza Akbarzadeh",
  title: "Senior Frontend Engineer",
  focus: "React / Next.js / TypeScript / Frontend architecture",
  location: "Tehran, Iran",
  languages: "Persian / English",
};

export const resumeSummary =
  "Frontend developer with six years of experience using React, Next.js and TypeScript. At Tapsi Shop, I work across the storefront, admin and vendor interfaces, focusing on maintainable architecture, shared components, page performance and reliable delivery with the team.";

export const resumeSkills: ResumeSkillGroup[] = [
  {
    label: "Frontend",
    items: "TypeScript, JavaScript, React, Next.js, React Native, Vue / Nuxt, HTML, CSS",
  },
  {
    label: "Architecture & UI",
    items: "Feature-Sliced Design, design tokens, Storybook, Tailwind, shadcn/ui, accessibility",
  },
  {
    label: "State & data",
    items: "TanStack Query, Redux Toolkit, Zustand, Zod, REST, GraphQL, PostgreSQL, Drizzle",
  },
  {
    label: "Quality & delivery",
    items: "Vitest, Jest, Testing Library, Playwright, Cypress, Docker, CI/CD, Nx / Turborepo",
  },
  {
    label: "AI & performance",
    items: "LLM APIs, AI-assisted workflows, Core Web Vitals, SSR/SSG, caching, bundle analysis",
  },
];

type ResumeLink = {
  label: string;
  href: string;
};

type ResumeRole = {
  experienceId: number;
  context: string;
  location?: string;
  link?: ResumeLink;
  bullets: string[];
};

export const resumeRoles: ResumeRole[] = [
  {
    experienceId: 1,
    context: "E-commerce storefront, admin and vendor interfaces",
    link: { label: "tapsi.shop", href: "https://tapsi.shop/" },
    bullets: [
      "Own frontend architecture across three product interfaces, introducing Feature-Sliced Design and explicit boundaries for state ownership, data flow and feature isolation.",
      "Improved load performance by roughly 30% on the Tapsi Shop storefront homepage through caching. Also worked on SSR/SSG, bundle analysis, React profiling and image optimization with Sharp.",
      "Built a shared, Storybook-documented design system using design tokens and Atomic Design, accelerating feature delivery by around 20% across three products.",
      "Introduced typed API contracts, CI checks, error boundaries and production monitoring; mentored engineers through code review and technical sessions, helping reduce production bugs by roughly 20%.",
    ],
  },
  {
    experienceId: 2,
    context: "React, Next.js and TypeScript",
    location: "Tehran",
    bullets: [
      "Built interfaces for a cryptocurrency trading platform, an e-commerce storefront and an internal knowledge management system.",
      "Developed a real-time trading interface with live prices and order-book updates, addressing rendering throughput and state consistency for frequent data changes.",
      "Created a shared component library, implemented JWT authentication with role-based access, and improved low-bandwidth loading with code splitting and SWR.",
    ],
  },
];

type ResumeProject = {
  name: string;
  descriptor: string;
  blurb: string;
  links: ResumeLink[];
};

export const resumeProjects: ResumeProject[] = [
  {
    name: "Tapsi Shop",
    descriptor: "Production e-commerce platform",
    blurb:
      "Frontend development for the storefront, admin and vendor interfaces. Worked on application architecture, typed API integration, shared components and performance as part of the product team.",
    links: [{ label: "Live application", href: "https://tapsi.shop/" }],
  },
  {
    name: "Immanence Yoga",
    descriptor: "Bilingual wellness platform",
    blurb:
      "Live English/Persian studio website with RTL layouts, a practice library, programs, live-class discovery, membership information and journal content.",
    links: [{ label: "Live website", href: "https://immanenceyoga.ir/" }],
  },
  {
    name: "Luxe",
    descriptor: "E-commerce application",
    blurb:
      "Next.js 16, React 19 and TypeScript storefront with a separate Go, Gin, GORM and PostgreSQL API.",
    links: [
      { label: "Live storefront", href: "https://luxe-alirezadev95s-projects.vercel.app/" },
      { label: "Frontend", href: "https://github.com/alireza-akbarzadeh/luxe-front" },
      { label: "Backend", href: "https://github.com/alireza-akbarzadeh/luxe" },
    ],
  },
  {
    name: "NovaStudio",
    descriptor: "Collaborative browser IDE",
    blurb:
      "Collaborative browser IDE with Monaco, WebContainers, GitHub workflows, Liveblocks/Yjs editing and AI chat grounded in project files.",
    links: [{ label: "Repository", href: "https://github.com/alireza-akbarzadeh/NovaStudio" }],
  },
  {
    name: "Relicto",
    descriptor: "Gaming platform prototype",
    blurb:
      "Next.js 16 and TypeScript tournament UI for Dota 2 and CS2. Uses mock data; backend integration is in progress.",
    links: [
      { label: "UI demo", href: "https://relicto.vercel.app/" },
      { label: "Repository", href: "https://github.com/alireza-akbarzadeh/Relicto" },
    ],
  },
];

export const resumeOpenSource = [
  {
    title: "React Launchpad",
    href: "https://github.com/alireza-akbarzadeh/react-launchpad",
    description: "React and TypeScript starter with Storybook and Vitest.",
  },
  {
    title: "Frontend Handbook",
    href: "https://github.com/alireza-akbarzadeh/frontend-handbook",
    description: "Mintlify documentation for HTML, CSS, JavaScript and frontend practices.",
  },
];

export const resumePdfPath = "/alireza-akbarzadeh-cv.pdf";
