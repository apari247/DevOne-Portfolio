export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  role: string;
  stack: string[];
  features: string[];
  problem: string;
  solution: string;
  architecture: string;
  challenges: { challenge: string; resolution: string }[];
  results: string[];
  liveUrl: string;
  githubUrl: string;
  accent: string; // hex, used for the generated cover art
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "ledgerly",
    name: "Ledgerly",
    tagline: "Multi-tenant expense tracking for small agencies",
    description:
      "A SaaS expense and invoicing platform built for small agencies managing multiple clients. Handles approvals, budgets, and exportable financial reports.",
    role: "Lead full-stack developer (solo, contract)",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe", "Tailwind CSS"],
    features: [
      "Multi-tenant workspaces with role-based access control",
      "Stripe-backed subscription billing and usage limits",
      "Approval workflows for expense submissions",
      "CSV/PDF export for accountant handoff",
    ],
    problem:
      "The client's agency was managing client budgets across five spreadsheets with no approval trail, causing repeated overspend that wasn't caught until month-end reconciliation.",
    solution:
      "Built a workspace-based system where each client engagement gets its own budget, submitters request spend, and approvers get notified in real time before money moves.",
    architecture:
      "Next.js App Router frontend with server actions for mutations, PostgreSQL via Prisma for relational data (workspaces, budgets, line items), Stripe webhooks for subscription state, and a background job (Vercel Cron) for monthly report generation.",
    challenges: [
      {
        challenge:
          "Multi-tenant data isolation had to be airtight — a bug leaking one client's budget data to another was not an acceptable risk.",
        resolution:
          "Enforced tenant scoping at the database query layer with a Prisma middleware that injects the workspace ID into every query, plus integration tests that assert cross-tenant queries return empty.",
      },
      {
        challenge: "Approval notifications needed to feel instant without a full websocket infrastructure.",
        resolution:
          "Used Server-Sent Events for the approval queue, which was enough throughput for the expected user count and avoided the operational overhead of a socket server.",
      },
    ],
    results: [
      "Cut month-end reconciliation time from ~6 hours to under 1 hour",
      "Zero cross-tenant data incidents across 8 months in production",
      "Adopted by 3 additional agencies after client referrals",
    ],
    liveUrl: "https://example.com/ledgerly",
    githubUrl: "https://github.com/example/ledgerly",
    accent: "#4f7cff",
    featured: true,
  },
  {
    slug: "routewise",
    name: "RouteWise",
    tagline: "Delivery route optimizer for local courier teams",
    description:
      "A route-planning tool that ingests daily delivery addresses and produces optimized multi-stop routes, cutting fuel cost and delivery time for a 6-driver courier team.",
    role: "Full-stack developer (freelance)",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Google Maps API", "Docker"],
    features: [
      "Bulk address import via CSV with geocoding validation",
      "Route optimization respecting time windows and vehicle capacity",
      "Driver-facing mobile view with turn-by-turn handoff to Google Maps",
      "Daily performance dashboard (distance saved, on-time rate)",
    ],
    problem:
      "Dispatchers were manually ordering delivery stops by intuition, leading to inefficient routes and drivers regularly missing delivery time windows.",
    solution:
      "Implemented a constrained route-optimization service that takes the day's stops, driver count, and time windows, and returns near-optimal routes in under 3 seconds.",
    architecture:
      "React SPA for dispatcher tooling, Express API backend, PostgreSQL for stop/driver data, and a route-optimization worker using a nearest-neighbor + 2-opt heuristic (full VRP solvers were too slow for the required response time).",
    challenges: [
      {
        challenge: "Exact vehicle-routing solutions were too slow for a same-day planning workflow.",
        resolution:
          "Swapped an exact solver for a nearest-neighbor construction plus 2-opt local search, trading a small amount of optimality for sub-3-second response times — acceptable given the real-world savings versus manual routing.",
      },
      {
        challenge: "Geocoding inconsistent hand-entered addresses caused silent routing errors.",
        resolution:
          "Added a validation step that flags low-confidence geocodes for manual review before a route is finalized, instead of trusting geocoder output blindly.",
      },
    ],
    results: [
      "Reduced average daily driving distance by 18%",
      "Improved on-time delivery rate from 81% to 96%",
      "Dispatch planning time dropped from 45 minutes to under 10",
    ],
    liveUrl: "https://example.com/routewise",
    githubUrl: "https://github.com/example/routewise",
    accent: "#22c55e",
    featured: true,
  },
  {
    slug: "signalstack",
    name: "SignalStack",
    tagline: "Real-time crypto alerting and automated trade execution",
    description:
      "A trading-signal platform that monitors multiple exchange feeds, evaluates user-defined strategies, and executes trades automatically with configurable risk limits.",
    role: "Backend & infrastructure lead",
    stack: ["Python", "FastAPI", "Redis", "PostgreSQL", "Binance API", "Docker", "WebSockets"],
    features: [
      "Real-time price streaming via exchange WebSocket feeds",
      "Rule-based strategy engine (price, volume, moving-average triggers)",
      "Telegram bot integration for alerts and manual overrides",
      "Hard risk limits: max position size, daily loss cap, cooldown after losses",
    ],
    problem:
      "Manual monitoring meant users missed fast-moving price windows, and existing bot tools on the market offered no meaningful risk controls, leading to outsized losses.",
    solution:
      "Built an event-driven system where strategies are evaluated against a live price stream, with every automated trade passing through a risk-limit checkpoint before execution.",
    architecture:
      "FastAPI backend with a Redis-backed pub/sub layer distributing price ticks to strategy evaluators, PostgreSQL for strategy config and trade history, and a Telegram bot as the primary user interface for alerts and controls.",
    challenges: [
      {
        challenge: "Exchange WebSocket disconnects during high volatility risked missed signals.",
        resolution:
          "Built a reconnect-with-backoff layer plus a REST fallback poll so the system degrades gracefully instead of going silent during exactly the moments signals matter most.",
      },
      {
        challenge: "Users wanted automation but needed to trust it wouldn't run away with their funds.",
        resolution:
          "Made every risk limit (position size, daily loss cap, cooldown) enforced server-side and non-bypassable from the strategy layer, with a kill switch reachable from the Telegram bot in one command.",
      },
    ],
    results: [
      "Processed 40M+ price ticks/month with under 200ms signal-to-alert latency",
      "Zero risk-limit breaches across production usage",
      "Adopted by a private group of 30+ traders",
    ],
    liveUrl: "https://example.com/signalstack",
    githubUrl: "https://github.com/example/signalstack",
    accent: "#f59e0b",
    featured: true,
  },
  {
    slug: "docuchat",
    name: "DocuChat",
    tagline: "AI-powered document Q&A for internal knowledge bases",
    description:
      "An internal tool that lets non-technical staff ask questions in plain English against a company's internal PDFs and wikis, with cited source passages.",
    role: "Full-stack developer",
    stack: ["Next.js", "TypeScript", "OpenAI API", "Pinecone", "PostgreSQL"],
    features: [
      "Document ingestion pipeline (PDF/DOCX parsing and chunking)",
      "Vector search over embedded document chunks",
      "Answers with inline citations back to source pages",
      "Admin dashboard for managing document access by team",
    ],
    problem:
      "Staff regularly asked the same questions in Slack that were already answered in internal documentation nobody had time to search through.",
    solution:
      "Built a retrieval-augmented generation pipeline: documents are chunked and embedded, relevant chunks are retrieved per question, and answers are generated strictly from retrieved content with citations.",
    architecture:
      "Next.js frontend and API routes, an ingestion worker that chunks and embeds documents into Pinecone, PostgreSQL for document metadata and access control, and the OpenAI API for embeddings and answer generation.",
    challenges: [
      {
        challenge: "Early versions occasionally answered from the model's general knowledge instead of the documents, producing confidently wrong answers.",
        resolution:
          "Constrained the prompt to require citations for every claim and added a fallback that returns \"not found in documents\" when retrieval confidence is low, rather than letting the model guess.",
      },
    ],
    results: [
      "Cut repetitive internal Slack questions by an estimated 60%",
      "Rolled out to 4 internal teams within the first quarter",
    ],
    liveUrl: "https://example.com/docuchat",
    githubUrl: "https://github.com/example/docuchat",
    accent: "#a855f7",
    featured: true,
  },
  {
    slug: "pixelboard",
    name: "PixelBoard",
    tagline: "Realtime collaborative kanban board",
    description:
      "A lightweight Trello-style kanban board with live multi-user collaboration, built to explore CRDT-based conflict resolution.",
    role: "Solo side project",
    stack: ["React", "TypeScript", "Node.js", "WebSockets", "Yjs"],
    features: [
      "Real-time drag-and-drop syncing across all connected clients",
      "Offline editing with automatic conflict-free merge on reconnect",
      "Presence indicators (who's viewing/editing which card)",
    ],
    problem:
      "Wanted hands-on experience with CRDTs after hitting merge-conflict pain in a simpler last-write-wins collaborative feature on a client project.",
    solution:
      "Used Yjs to back the board state, so concurrent edits from multiple users merge automatically without a central lock or manual conflict resolution.",
    architecture:
      "React frontend with Yjs for CRDT state, a lightweight Node.js WebSocket relay for syncing updates between clients, no database — state persists via Yjs's IndexedDB provider plus periodic snapshot to disk on the server.",
    challenges: [
      {
        challenge: "Naive last-write-wins syncing (an earlier prototype) silently dropped edits during simultaneous updates.",
        resolution:
          "Replaced the custom sync logic with Yjs's CRDT model, which resolves concurrent edits deterministically without data loss — the main motivation for the rebuild.",
      },
    ],
    results: [
      "Used internally by a 5-person team for sprint planning for 6+ months",
      "Open-sourced with 200+ GitHub stars",
    ],
    liveUrl: "https://example.com/pixelboard",
    githubUrl: "https://github.com/example/pixelboard",
    accent: "#ec4899",
    featured: false,
  },
];

export type SkillCategory = {
  category: string;
  description: string;
  skills: { name: string; level: "Expert" | "Advanced" | "Working"; note: string }[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    description: "Building interfaces that are fast, accessible, and hold up under real usage.",
    skills: [
      { name: "React", level: "Expert", note: "Primary UI library for 4+ years across SPAs and Next.js apps" },
      { name: "Next.js", level: "Expert", note: "App Router, server actions, ISR/SSR strategy, edge rendering" },
      { name: "TypeScript", level: "Expert", note: "Default choice for anything beyond a prototype" },
      { name: "Tailwind CSS", level: "Advanced", note: "Design-system-driven styling, custom token configs" },
    ],
  },
  {
    category: "Backend",
    description: "APIs and services that handle real data, real load, and real edge cases.",
    skills: [
      { name: "Node.js", level: "Expert", note: "Express and Fastify APIs, background workers, CLI tooling" },
      { name: "Python", level: "Advanced", note: "FastAPI services, data pipelines, automation scripts" },
      { name: "REST API design", level: "Expert", note: "Versioning, pagination, auth, rate limiting" },
      { name: "PostgreSQL", level: "Expert", note: "Schema design, indexing, query optimization, migrations" },
    ],
  },
  {
    category: "Tools & Infrastructure",
    description: "The parts that make software shippable and maintainable, not just runnable locally.",
    skills: [
      { name: "Git & GitHub", level: "Expert", note: "Trunk-based workflows, PR review discipline, CI checks" },
      { name: "Docker", level: "Advanced", note: "Multi-stage builds, local dev parity with production" },
      { name: "AWS / Vercel", level: "Advanced", note: "Deploys, environment config, basic cost-aware architecture" },
      { name: "Testing (Jest/Playwright)", level: "Advanced", note: "Unit tests for logic, E2E for critical user flows" },
    ],
  },
];

export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  type: "Full-time" | "Freelance" | "Internship";
  summary: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Freelance Full-Stack Developer",
    org: "Self-employed",
    period: "2023 — Present",
    type: "Freelance",
    summary:
      "Delivering full-stack web applications, automation tools, and bot systems for small businesses and startups.",
    highlights: [
      "Shipped 12+ client projects spanning SaaS dashboards, trading bots, and internal tools",
      "Maintained a 5.0 client satisfaction average across delivered engagements",
      "Built long-term relationships resulting in repeat and referral work",
    ],
  },
  {
    role: "Software Engineer",
    org: "Northwind Digital",
    period: "2021 — 2023",
    type: "Full-time",
    summary: "Mid-level engineer on a 6-person product team building a B2B logistics platform.",
    highlights: [
      "Owned the routing and scheduling module used by 200+ daily active dispatchers",
      "Reduced API p95 latency by 40% through query optimization and caching",
      "Mentored two junior engineers through their first six months",
    ],
  },
  {
    role: "Software Engineering Intern",
    org: "Cascade Analytics",
    period: "Summer 2020",
    type: "Internship",
    summary: "Built internal reporting tools for a data analytics startup.",
    highlights: [
      "Built a self-serve report builder that removed a recurring engineering request",
      "Wrote the team's first end-to-end test suite for the reporting module",
    ],
  },
];

export const certifications = [
  "AWS Certified Developer – Associate",
  "Meta Front-End Developer Professional Certificate",
];

export const education = {
  degree: "B.S. in Computer Science",
  school: "State University",
  period: "2017 — 2021",
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tag: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "why-i-stopped-using-last-write-wins",
    title: "Why I Stopped Using Last-Write-Wins for Collaborative Features",
    excerpt:
      "A walkthrough of the data loss bug that pushed me to learn CRDTs, and what changed when I rebuilt the sync layer with Yjs.",
    date: "2026-05-14",
    readTime: "7 min read",
    tag: "Engineering",
  },
  {
    slug: "route-optimization-without-a-phd",
    title: "Route Optimization Without a PhD: Nearest-Neighbor + 2-Opt in Production",
    excerpt:
      "How a simple heuristic beat an exact solver for a real dispatch workflow, and when 'good enough, fast' beats 'optimal, slow.'",
    date: "2026-03-02",
    readTime: "9 min read",
    tag: "Algorithms",
  },
  {
    slug: "multi-tenant-postgres-isolation",
    title: "Enforcing Multi-Tenant Isolation at the Query Layer, Not the UI",
    excerpt:
      "The Prisma middleware pattern I use to make cross-tenant data leaks structurally hard, not just tested-against.",
    date: "2025-12-18",
    readTime: "6 min read",
    tag: "Backend",
  },
  {
    slug: "rag-without-hallucinations",
    title: "Getting a RAG Pipeline to Say 'I Don't Know'",
    excerpt:
      "The prompt and retrieval changes that stopped an internal Q&A tool from confidently making things up.",
    date: "2025-10-09",
    readTime: "8 min read",
    tag: "AI Engineering",
  },
];

export const services = [
  {
    name: "Web Development",
    description: "Marketing sites, dashboards, and web apps built with modern, maintainable frontend stacks.",
  },
  {
    name: "Full-Stack Applications",
    description: "End-to-end product builds — frontend, backend, database, and deployment.",
  },
  {
    name: "API Development",
    description: "REST APIs designed for real usage: auth, rate limiting, versioning, and clear documentation.",
  },
  {
    name: "Website Optimization",
    description: "Performance, SEO, and accessibility audits with concrete, prioritized fixes.",
  },
  {
    name: "AI Integration",
    description: "RAG pipelines, chat interfaces, and automation built around LLM APIs.",
  },
];
