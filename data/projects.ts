/**
 * Project data.
 *
 * Everything here is drawn from the repositories themselves. Where a project
 * has no measured outcome yet, the `sections` array simply omits a Result
 * rather than inventing one — see the TODO comments for the specific gaps only
 * Alireza can fill.
 */

export type ArchitectureLayer = {
  name: string;
  note: string;
  /** Highlight — the layer the case study is actually arguing about. */
  shared?: boolean;
};

export type ArchitectureSpec = {
  surfaces: { name: string; note: string }[];
  layers: ArchitectureLayer[];
  footnote?: string;
};

export type ProjectSection = {
  id: number;
  label: string;
  body: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

/**
 * A real screenshot of the project.
 *
 * Optional on purpose: a project with no capture yet renders no image slot at
 * all, rather than a placeholder. An empty space is honest; a grey box that
 * says "screenshot coming" is not, and a stock image standing in for real work
 * is actively misleading.
 */
export type ProjectShot = {
  /** Path under /public, e.g. "/work/luxe/checkout.png". */
  src: string;
  /** Describe what the screen shows, not that it is a screenshot. */
  alt: string;
  /** Optional line under the image — say what it demonstrates. */
  caption?: string;
  width: number;
  height: number;
  /** Dark-theme variant, when the product has one worth showing. */
  srcDark?: string;
};

export type ProjectComparison = {
  title: string;
  lead: string;
  before: string;
  after: string;
  outcome: string;
};

type ProjectDemo = {
  title: string;
  description: string;
  src: string;
  poster: string;
  tourUrl: string;
};

export const featuredProjectSlug = "tapsi-shop";
export const featuredProjectPath = `/work/${featuredProjectSlug}`;

export type Project = {
  slug: string;
  title: string;
  /** One line, shown under the title on the detail page. */
  tagline: string;
  /** The list-row description on the home page. */
  summary: string;
  year: string;
  role: string;
  status: "Live" | "In development";
  /** Opening paragraph of the detail page. */
  context: string;
  /** Shown on the home-page row — keep to the 3-5 that actually matter. */
  stack: string[];
  /** Full stack listing for the detail page. */
  stackDetail: { group: string; items: string[] }[];
  links: ProjectLink[];
  sections: ProjectSection[];
  comparison?: ProjectComparison;
  demo?: ProjectDemo;
  /** Real captures only. Omit entirely until one exists. */
  shots?: ProjectShot[];
  /** Layer diagram, when the project's shape is worth showing. */
  architecture?: ArchitectureSpec;
};

export const projects: Project[] = [
  {
    slug: featuredProjectSlug,
    title: "Tapsi Shop",
    tagline: "How three frontend teams ship independently",
    summary:
      "I lead frontend architecture for Tapsi Shop’s storefront, admin, and vendor panels. A shared design system and clearer feature boundaries help the teams ship in parallel.",
    year: "2022 — Present",
    role: "Senior Frontend Engineer",
    status: "Live",
    context:
      "Tapsi Shop’s storefront, admin panel, and vendor panel live in one Next.js and TypeScript monorepo. As the platform grew, the teams began depending on one another’s feature code. We needed a way to share the UI while giving each team clear ownership.",
    stack: ["Next.js", "TypeScript", "Monorepo", "Storybook"],
    stackDetail: [
      {
        group: "Core",
        items: ["Next.js", "React", "TypeScript", "Monorepo"],
      },
      {
        group: "Architecture",
        items: [
          "Feature-Sliced Design",
          "Atomic Design",
          "Design tokens",
          "Storybook",
        ],
      },
      {
        group: "Quality",
        items: [
          "Typed API contracts",
          "Lint & CI gates",
          "Error boundaries",
          "Production error monitoring",
        ],
      },
    ],
    links: [{ label: "Visit Tapsi Shop", href: "https://tapsi.shop" }],
    comparison: {
      title: "Giving each feature clear ownership",
      lead: "I introduced Feature-Sliced Design across the storefront, admin, and vendor panels and helped build the design system they share.",
      before: "Some features relied on state without a clear owner. Data fetching lived in different places, so a change in one panel could affect another team’s work.",
      after: "Each feature owns its state and data flow. The three panels use shared components and design tokens documented in Storybook.",
      outcome: "Teams can work in parallel with clearer boundaries for changes, while shared components keep the interfaces consistent.",
    },
    architecture: {
      surfaces: [
        { name: "Storefront", note: "Customer-facing commerce" },
        { name: "Admin", note: "Internal operations" },
        { name: "Vendor", note: "Tools for sellers" },
      ],
      layers: [
        {
          name: "Design system",
          note: "Shared tokens and components, documented in Storybook.",
          shared: true,
        },
        {
          name: "Feature boundaries",
          note: "Each panel’s features own their state and data flow.",
        },
        {
          name: "API contracts",
          note: "Typed contracts define the data features receive.",
        },
      ],
      footnote:
        "A high-level view of the ownership boundaries and shared components across the three panels.",
    },
    sections: [
      {
        id: 1,
        label: "Problem",
        body: "Features relied on state with no clear owner. Data fetching lived in different places across the apps, and the panels were starting to look and behave differently. Small changes could affect another team’s work, which made parallel releases harder.",
      },
      {
        id: 2,
        label: "Approach",
        body: "I introduced Feature-Sliced Design so each feature had clear boundaries for its state and data. We chose server rendering, static generation, and caching per route. The three panels now share design tokens and a component library documented in Storybook.",
      },
      {
        id: 3,
        label: "Trade-offs",
        body: "The new structure adds files and takes time to learn. We accepted that cost because explicit boundaries make reviews easier and give teams a clearer view of what they might affect before they change it.",
      },
      {
        id: 4,
        label: "Result",
        body: "The three panels stayed consistent as they evolved, and the teams had more room to ship independently. On the storefront homepage, caching improved load performance by roughly 30%.",
      },
    ],
  },

  {
    slug: "luxe",
    title: "Luxe",
    tagline: "A storefront and a Go API that share one contract",
    summary:
      "A Next.js storefront and admin dashboard backed by a Go API. The platform covers catalog, checkout, fulfillment, and returns, with typed frontend hooks generated from OpenAPI.",
    year: "2026",
    role: "Solo — full-stack",
    status: "In development",
    context:
      "I built Luxe in two repositories, with a Go API and a Next.js app for customers and store operators. It covers search, checkout with multiple payment methods, fulfillment, and returns. I focused on keeping the frontend and backend in step as those flows evolve.",
    stack: ["Go", "Gin", "Next.js 16", "PostgreSQL", "Stripe"],
    stackDetail: [
      {
        group: "Backend",
        items: [
          "Go",
          "Gin",
          "GORM / pgx",
          "PostgreSQL",
          "Redis",
          "Asynq",
          "Stripe",
        ],
      },
      {
        group: "Frontend",
        items: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Tailwind CSS v4",
          "TanStack Query / Table / Form",
          "Zustand",
          "next-intl",
        ],
      },
      {
        group: "Platform & quality",
        items: [
          "Orval (OpenAPI codegen)",
          "Sentry",
          "OpenTelemetry",
          "Prometheus",
          "Playwright",
          "Vitest",
        ],
      },
    ],
    links: [
      {
        label: "Go backend on GitHub",
        href: "https://github.com/alireza-akbarzadeh/luxe",
      },
      {
        label: "Next.js frontend on GitHub",
        href: "https://github.com/alireza-akbarzadeh/luxe-front",
      },
    ],
    sections: [
      {
        id: 1,
        label: "Problem",
        body: "Checkout has to keep inventory and payment state consistent, and store operators need controls for what happens after the sale. Changes to the Go API also needed to reach the TypeScript client reliably.",
      },
      {
        id: 2,
        label: "Approach",
        body: "Gin handlers validate requests and pass them to domain services. Database transactions group checkout, payment, and inventory writes. Redis-backed Asynq handles background work such as shipments and email, with an in-memory worker for local development. Orval generates TanStack Query hooks from the backend’s OpenAPI spec.",
      },
      {
        id: 3,
        label: "Decisions",
        body: "I built one database-driven workflow engine for orders, products, shipments, returns, coupons, and other entities. States, transitions, guards, and hooks live in definitions. The admin panel uses the same transition editor across workflows.",
      },
      {
        id: 4,
        label: "Trade-offs",
        body: "I finished the flows from catalog through fulfillment and returns first. The storefront and admin docs mark gift cards, social sign-in, and a few admin routes as work still in progress.",
      },
      // TODO (Alireza): a few things only you can fill in before this goes live —
      // (1) why you built this one (portfolio depth piece vs. a specific business
      // idea), (2) the hardest bug or trade-off you actually hit building the
      // workflow engine or the Stripe/wallet payment split, (3) whether the
      // Render API (luxe-3pvz.onrender.com) and the Vercel storefront are meant
      // to stay public — I couldn't reach either from this sandbox to confirm
      // they're live, so no demo link is included above. Add one once confirmed,
      // and flip `status` to "Live" once the deploys are stable and worth linking.
    ],
  },

  {
    slug: "nexora",
    title: "Nexora",
    tagline: "Live market data with exchange keys kept on the server",
    summary:
      "A spot-trading app that connects to users’ exchange accounts and streams live order books. The server handles authenticated actions and stores encrypted credentials.",
    year: "2025",
    role: "Solo — full-stack",
    status: "Live",
    context:
      "Nexora connects to a user’s exchange account, streams market data, and places spot trades. I designed it so the browser can handle live market data while the server keeps the user’s exchange credentials.",
    stack: ["Next.js 16", "React 19", "CCXT", "Postgres", "WebSockets"],
    stackDetail: [
      {
        group: "Frontend",
        items: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Tailwind CSS v4",
          "shadcn/ui",
          "TradingView Lightweight Charts",
        ],
      },
      {
        group: "Backend & data",
        items: [
          "Next.js API routes",
          "CCXT",
          "Neon PostgreSQL",
          "Drizzle ORM",
          "Better Auth",
        ],
      },
      {
        group: "Realtime & state",
        items: ["Binance WebSocket streams", "TanStack Query", "Zustand"],
      },
    ],
    links: [
      {
        label: "Nexora on GitHub",
        href: "https://github.com/alireza-akbarzadeh/Nexora",
      },
    ],
    sections: [
      {
        id: 1,
        label: "Problem",
        body: "Balances and orders need a user’s exchange credentials. The ticker and order book use public data and need frequent updates. The app had to support both without exposing credentials to the browser.",
      },
      {
        id: 2,
        label: "Approach",
        body: "The server encrypts credentials with AES-256-GCM and stores them in PostgreSQL. CCXT handles authenticated exchange requests on the server. The browser gets public prices and order-book updates directly from Binance WebSockets.",
      },
      {
        id: 3,
        label: "Decisions",
        body: "I separated the public market feed from account actions. That keeps high-frequency updates off the app server and limits credential handling to the routes for balances and orders.",
      },
      // TODO (Alireza): add a Result section once there is something measured —
      // e.g. WebSocket reconnect behaviour under network loss, p95 order latency,
      // or the outcome of a security review. Leave it out rather than guess.
    ],
  },

  {
    slug: "novastudio",
    title: "NovaStudio",
    tagline: "A browser IDE with a real Node.js runtime",
    summary:
      "A shared Monaco workspace for editing, running Node.js, and working with GitHub. Teammates can edit the same file, and the AI assistant can work with the project’s files.",
    year: "2025",
    role: "Solo — full-stack",
    status: "In development",
    context:
      "I built NovaStudio to bring the editor, terminal, Git workflow, and AI chat into one tab. The assistant can use the project tree and open files, so the conversation can start from the code already in the workspace.",
    stack: ["Next.js 16", "React 19", "WebContainers", "Yjs", "Convex"],
    stackDetail: [
      {
        group: "Frontend",
        items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4"],
      },
      {
        group: "Editor & runtime",
        items: ["Monaco", "WebContainers", "xterm", "Prettier"],
      },
      {
        group: "Collaboration",
        items: ["Liveblocks", "Yjs (CRDT)"],
      },
      {
        group: "Platform",
        items: [
          "Convex",
          "Clerk",
          "Vercel AI SDK",
          "Inngest",
          "GitHub OAuth",
        ],
      },
    ],
    links: [
      {
        label: "NovaStudio on GitHub",
        href: "https://github.com/alireza-akbarzadeh/NovaStudio",
      },
    ],
    demo: {
      title: "NovaStudio guided tour",
      description:
        "Walk through a sample workspace, from the file explorer and terminal to debugging and shipping.",
      src: "/work/novastudio/guided-tour.mp4",
      poster: "/work/novastudio/guided-tour.webp",
      tourUrl: "https://polarity-six.vercel.app/#demo",
    },
    sections: [
      {
        id: 1,
        label: "Problem",
        body: "The workspace needs to run code, merge edits from several people, and give the assistant enough context to help. Those three pieces have to work together while the user stays in the same editor.",
      },
      {
        id: 2,
        label: "Approach",
        body: "WebContainers run Node.js and package installs in the browser. Liveblocks and Yjs merge concurrent edits. The assistant uses the open files and project tree for context.",
      },
      {
        id: 3,
        label: "Decisions",
        body: "I grouped the code by feature, with separate areas for the workspace, projects, and GitHub integration. Each feature keeps its UI, state, and server calls together so changes are easier to trace.",
      },
      // TODO (Alireza): a Trade-offs section would strengthen this a lot.
      // Candidates you actually hit: WebContainers' browser/COOP-COEP constraints,
      // CRDT memory growth on long sessions, or why Convex over a conventional
      // Postgres + WebSocket server.
    ],
  },

  {
    slug: "notely",
    title: "Notely",
    tagline: "How shared notes stay in sync across tabs",
    summary:
      "A notes workspace with shared checklists, tags, and email invitations. Server-Sent Events keep open tabs and devices up to date.",
    year: "2025",
    role: "Solo — full-stack",
    status: "Live",
    context:
      "Notely organizes notes, favorites, attachments, and checklists into spaces. People can invite collaborators by email, and changes appear across open tabs and devices.",
    stack: ["Next.js 16", "React 19", "SSE", "Postgres", "Drizzle"],
    stackDetail: [
      {
        group: "Frontend",
        items: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Tailwind CSS v4",
          "shadcn/ui",
        ],
      },
      {
        group: "Backend & data",
        items: [
          "Better Auth (with 2FA)",
          "Neon PostgreSQL",
          "Drizzle ORM",
        ],
      },
      {
        group: "Realtime & state",
        items: [
          "Authenticated Server-Sent Events",
          "TanStack Query",
          "Zustand",
        ],
      },
    ],
    links: [
      {
        label: "Notely on GitHub",
        href: "https://github.com/alireza-akbarzadeh/notely",
      },
    ],
    sections: [
      {
        id: 1,
        label: "Problem",
        body: "An edit should reach everyone with access while the tab that made it can move on. The event stream also has to check who is allowed to receive a workspace’s updates.",
      },
      {
        id: 2,
        label: "Approach",
        body: "Mutations send typed events to an in-process hub, which streams them to authorized tabs over Server-Sent Events. Each tab identifies itself with an x-client-id header so the hub can skip sending the same event back to the tab that made the change.",
      },
      {
        id: 3,
        label: "Trade-offs",
        body: "The hub runs inside one server process. A second instance would miss events published by the first, so scaling further would require Redis or a service such as PartyKit. I documented that limit alongside the implementation.",
      },
    ],
  },

  {
    slug: "stramify",
    title: "Stramify",
    tagline: "A streaming platform with a record of its design decisions",
    summary:
      "A Nuxt 4 streaming platform with live chat, a custom player, and recommendation feeds. Its architecture decision records explain what I chose and why.",
    year: "2025",
    role: "Solo — full-stack",
    status: "Live",
    context:
      "I built Stramify as an open-source video platform and kept a record of the decisions along the way. The notes explain how the project got to its current shape and help me reevaluate a choice as requirements change.",
    stack: ["Nuxt 4", "Vue 3", "Postgres", "Drizzle", "Playwright"],
    stackDetail: [
      {
        group: "Frontend",
        items: ["Nuxt 4", "Vue 3", "TypeScript"],
      },
      {
        group: "Backend & data",
        items: ["Node.js", "Drizzle ORM", "PostgreSQL"],
      },
      {
        group: "Quality & tooling",
        items: ["Vitest", "Playwright", "ESLint", "pnpm"],
      },
    ],
    links: [
      {
        label: "Visit Stramify",
        href: "https://stramify.vercel.app",
      },
    ],
    sections: [
      {
        id: 1,
        label: "Problem",
        body: "When a solo project grows, it’s easy to remember what a piece of code does and forget why it ended up that way. I wanted that reasoning available as the player, chat, and recommendations evolved.",
      },
      {
        id: 2,
        label: "Approach",
        body: "The repository records each architecture decision with its context, options, and consequences. One entry explains why I standardized on pnpm, while the progress log tracks the remaining migration work.",
      },
      {
        id: 3,
        label: "Decisions",
        body: "I use Vitest for fast feedback on individual pieces of logic and Playwright to verify complete flows in a real browser. Each tool covers the kind of failure it is best at catching.",
      },
      // TODO (Alireza): worth adding a Trade-offs entry on the cost of the ADR
      // discipline itself — it slows the first version down measurably, and the
      // honest case for paying that cost is a strong senior signal.
    ],
  },

  {
    slug: "react-launchpad",
    title: "react-launchpad",
    tagline: "A React starter with documented defaults",
    summary:
      "A React and TypeScript starter with testing, Storybook, commit checks, and reusable hooks. The docs explain why each default is there and how to swap it out.",
    year: "2024",
    role: "Solo — author and maintainer",
    status: "Live",
    context:
      "I put the setup I repeat on React projects in one place, including build tooling, formatting, tests, commit hooks, and common utilities. A new app starts with working defaults and enough context to adapt them.",
    stack: ["React", "TypeScript", "Vite", "Vitest"],
    stackDetail: [
      {
        group: "Core",
        items: ["React", "TypeScript", "Vite"],
      },
      {
        group: "UI & state",
        items: [
          "Tailwind CSS",
          "shadcn/ui",
          "Zustand",
          "React Hook Form",
          "React Query",
          "Framer Motion",
          "Lucide",
        ],
      },
      {
        group: "Quality",
        items: [
          "Vitest",
          "React Testing Library",
          "MSW",
          "Storybook",
          "ESLint",
          "Prettier",
          "Husky",
          "commitlint",
        ],
      },
    ],
    links: [
      {
        label: "react-launchpad on GitHub",
        href: "https://github.com/alireza-akbarzadeh/react-launchpad",
      },
    ],
    sections: [
      {
        id: 1,
        label: "Problem",
        body: "A starter should save setup time and be easy to change as the project grows. I kept the defaults small so developers can see which decisions they’re inheriting.",
      },
      {
        id: 2,
        label: "Approach",
        body: "MSW makes tests independent of the network, and Storybook gives components a place to develop in isolation. The starter includes reusable hooks for viewport observation, local storage, and scroll position.",
      },
      {
        id: 3,
        label: "Decisions",
        body: "Husky runs linting and formatting checks close to each change, and commitlint checks commit messages. That gives developers feedback before a reviewer sees the pull request.",
      },
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);

/**
 * TODO (Alireza): these repositories were private/404 at the time of writing, so
 * they are not represented here. To add one, copy any object above and fill it
 * in — the detail page and the home-page list both derive from this array, so
 * nothing else needs touching:
 *   - devtools-2
 *
 * `luxe` and `luxe-front` were added 2026-08-18, now that both repos are
 * public. See the TODO comment inside that entry for the specific gaps
 * (role/motivation, live-demo links) still worth filling in.
 *
 * Also deliberately excluded, and worth keeping excluded: `alirezas-os` (an
 * unmodified create-t3-app scaffold) and `orders` (four commits, no README).
 * A reviewer who clicks through to boilerplate discounts everything around it.
 *
 * `vibe` (vibecinema.vercel.app) is a second streaming platform with a larger
 * commit history than Stramify. Only one is listed, to avoid the obvious
 * "why build this twice?" question — swap the entry above if you'd rather
 * lead with Vibe.
 */
