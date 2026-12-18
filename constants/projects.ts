import type { Project } from "../types";

// Project copy, checked against each project's code and git history where it
// was available (Turn repos, Jennessy, 7-Teams).
// Metrics come from the CV. For team codebases, bullets cover only the work
// in the author's own commits — don't widen them without a source.
export const projects: Project[] = [
  // ── Professional work (grouped by company, most recent employer first) ──
  {
    title: "Turn Portal: Internal Operations Platform",
    context: "Turn · 2025 – present",
    description:
      "Turn's internal workspace where operations, sales, and HR track nearly all of their work (tickets, forms, dashboards, CRM, events, hiring) in one realtime app.",
    highlights: [
      "Built a no-code form builder with a question maker (multiple choice, rating, date, time) that the sales team uses to file field reports",
      "Built a dashboard builder that charts those submissions to track each rep's performance and surface sales gaps across the team",
      "Built the ticketing system end to end: team chat, @mentions, in-app and email notifications, and drag-and-drop boards",
      "Migrated a 91-table production system to Convex with zero downtime, cutting hosting from ~$220 to $25/mo",
    ],
    technologies: ["Next.js", "TypeScript", "Convex", "MongoDB", "Metabase", "Clerk"],
    image: "/projects/turn-portal.webp",
    featured: true,
    links: [
      { label: "turnportal.me", href: "https://turnportal.me/", kind: "live" },
    ],
  },
  {
    title: "turn.me: Brand Website",
    context: "Turn · 2025 – present",
    description:
      "Turn's brand site, where customers find flavors, stores, and same-day delivery, rebuilt for speed and search visibility.",
    highlights: [
      "Increased search engine reach by 20% by speeding up pages: converted home, FAQ, category, and flavor imagery to WebP and deferred video loading with poster frames",
      "Built the new home page: flavor match, shop by category, oil types, collectibles, and FAQ sections",
      "Built campaign launches: RetroVision (10 flavor pages, carousels, and prize redemption) and You've Been Spotted",
      "Built a server-side Shopify Storefront API layer for the merch shop: product, cart, and checkout routes",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Shopify Storefront API",
      "Strapi",
    ],
    image: "/projects/turn-website.webp",
    featured: true,
    links: [
      { label: "turn.me", href: "https://turn.me/", kind: "live" },
      { label: "RetroVision", href: "https://turn.me/retrovision", kind: "live" },
      {
        label: "Haus of Spotted",
        href: "https://turn.me/hausofspotted/rooms",
        kind: "live",
      },
    ],
  },
  {
    title: "turnnow: Shopify Storefront",
    context: "Turn · 2025 – present",
    description:
      "Next.js codebase that runs Turn's Shopify stores, including turnnow, with Shopify as the commerce service. 47K+ orders and $3.8M in sales kept stable, peaking at 300 orders and $28K in a day.",
    highlights: [
      "Cut page load times by 30% on the Next.js storefronts",
      "Built order tracking end to end: a tracking page and an API route that looks orders up by order ID or email through the Shopify Admin API",
      "Built product launches and builders: RetroVision drops, a bundle-and-save builder, and PiggyBanx pages",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Shopify Storefront API",
      "Shopify Admin API",
      "Zustand",
      "Tailwind CSS",
    ],
    image: "/projects/turn-turnnow.webp",
    featured: true,
    links: [{ label: "turnnow.me", href: "https://turnnow.me/", kind: "live" }],
  },
  {
    title: "Accounts Manager API",
    context: "Turn · Backend",
    description:
      "Turn's internal data API, which merges orders, retailers, and inventory from distribution partners into one Postgres database. I built its lab-certificate module and upgraded its Nabis integration.",
    highlights: [
      "Built the Certificate of Analysis (COA) API end to end: Prisma model, REST routes, and docs for attaching lab certificates to SKU batches",
      "Added state and date filtering, distinct-state lookups, and CSV export so certificates can be pulled per market",
      "Refactored list and detail responses to flatten SKU and batch fields for simpler consumers",
      "Migrated the Nabis integration (California and New York orders and inventory) to Nabis API v3",
    ],
    technologies: ["TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "Docker"],
    image: "/projects/turn-accounts-api.webp",
    featured: true,
  },
  {
    title: "Turn Apparel: Merch Store",
    context: "Turn · 2025 – present",
    description:
      "Turn's streetwear and merch store on Shopify, covering apparel, accessories, collectibles, and limited drops.",
    highlights: [
      "Built custom Liquid sections on the Horizon theme: branded header, collection hero banners, and infinite product carousels",
      "Launched the Spotted and RetroVision collections with gift-with-purchase promotions",
      "Organized the catalog into 13 categories with search and a slide-out cart",
    ],
    technologies: ["Shopify", "Liquid", "JavaScript"],
    image: "/projects/turn-apparel.webp",
    featured: true,
    links: [
      { label: "turnapparel.me", href: "https://turnapparel.me/", kind: "live" },
    ],
  },
  {
    title: "Turn CMS: Headless Content Backend",
    context: "Turn · Backend",
    description:
      "Turn's Strapi CMS for flavor and device content, events, giveaways, lab results, and newsletters, with automations that run when entries are created.",
    highlights: [
      "Hardened the new-entry lifecycle hook with error handling for tag parsing, and added the state field to its notification email",
      "Updated the platform's dependencies and version ranges",
    ],
    technologies: ["Strapi", "TypeScript", "Node.js", "PostgreSQL"],
    image: "/projects/turn-cms.webp",
    featured: true,
  },
  // Corporatica: three separate projects. Copy is from the author's own
  // description of each feature plus the CV figures; no other metrics.
  {
    title: "Corporatica: Website Rebuild",
    context: "Corporatica · 2024 – 2025",
    description:
      "A ground-up rebuild of Corporatica's website UI/UX. The site is where prospective customers decide whether to sign up, so slow pages and unclear steps cost customers. The rebuild fixed both, and the numbers moved.",
    highlights: [
      "Redesigned the UI/UX and rebuilt the site in Next.js, TypeScript, and Tailwind CSS",
      "Made the site 25% faster, so pages are ready sooner on every visit",
      "Lifted conversion by 15%: more of the same traffic now becomes customers",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/projects/corporatica.webp",
    featured: true,
    links: [{ label: "Live", href: "https://corporatica.com", kind: "live" }],
  },
  {
    title: "Corporatica AI: Data Analyst Chatbot",
    context: "Corporatica · 2024 – 2025",
    description:
      "A ChatGPT-style assistant for data: upload a complex data file or Excel workbook, ask questions in plain language, and get answers, analysis, and charts back in the conversation. It puts real analysis in reach of people who don't write formulas or build pivot tables.",
    highlights: [
      "Built a chat interface whose answers stream in as they're written, so even long responses start appearing right away",
      "Integrated a thinking (reasoning) model and surfaced its steps while it works, so users can see how an answer was reached before trusting it",
      "Let users upload complex data files and Excel sheets, then keep asking follow-up questions about the same data",
      "Generated charts and analysis on request, inside the conversation instead of a separate tool",
      "Cut support workload by 35%",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Generative AI"],
    image: "/projects/corporatica-ai-chat.webp",
    featured: true,
  },
  {
    title: "Corporatica AI: Image Generation & Editing",
    context: "Corporatica · 2024 – 2025",
    description:
      "Text-to-image generation with AI editing built in. Instead of rewriting a prompt and starting over when one detail is off, users mark the part they want changed with select and paint tools and describe the edit in words.",
    highlights: [
      "Shipped text-to-image generation: describe a scene in words and get images back",
      "Built AI image editing with select and paint tools: mark an area, then say what should change there",
      "Turned image generation from one-shot prompting into an editing loop, so users refine a result instead of starting over",
      "Expanded Corporatica's product offering with a new creative capability",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Generative AI"],
    image: "/projects/corporatica-ai-image.webp",
    featured: true,
  },
  {
    title: "VR Classroom Suite",
    context: "Bright Vision Tech · 2021 – 2024",
    description:
      "Windows desktop app that lets schools run VR classrooms (headsets, students, courses, live sessions, and results) in Arabic and English.",
    highlights: [
      "Built the Electron + React desktop app and its GraphQL backend across 570+ commits, packaged as a Windows installer",
      "Integrated Android Debug Bridge (adbkit) to manage connected VR headsets from the app",
      "Built reporting at student, class, stage, and school level with charts, letter grades, and certificates, increasing teacher efficiency by 30%",
      "Designed the GraphQL API (Apollo Server, Prisma) with role-based access through graphql-shield and JWT; moving to GraphQL + AWS scaled infrastructure by 40%",
    ],
    technologies: [
      "Electron",
      "React",
      "TypeScript",
      "GraphQL",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "AWS S3",
    ],
    image: "/projects/seven-teams.png",
    featured: true,
    links: [
      {
        label: "Frontend",
        href: "https://github.com/EL-Gazoly/7-Teams-Fontend",
        kind: "code",
      },
      {
        label: "Backend",
        href: "https://github.com/EL-Gazoly/7-Teams-Backend",
        kind: "code",
      },
    ],
  },

  // ── Personal projects ────────────────────────────────────────────────
  // SideProjectCard shows description + tech; highlights are kept here so
  // they can be shown if the card ever renders them.
  {
    title: "Openrole",
    context: "Job board & systems-design showcase",
    description:
      "A public job board I built in ten phases to prove, with benchmarks, how a system holds up as it grows: Postgres replication, sharding and failover (7 primary kills under load, 0 acknowledged writes lost), six services on a 3-broker Kafka cluster, zero-failure Helm rollouts, Terraform and canary CI/CD, tracing and chaos tests, and local AI search. Every phase has a decision log and an honest failure write-up. It runs live on one small VPS.",
    highlights: [
      "Replication and failover: built a Patroni, etcd and HAProxy cluster and killed the primary 7 times under an 8-writer load with 0 acknowledged writes lost and writes back in 17.8 to 21.1 s; restored 2,000 of 2,000 rows by point-in-time recovery",
      "Partitioning and sharding at 2M rows per table: a time-range aggregate dropped from 86 ms to 15 ms (full-text search got slower, 9 to 33 ms, and I wrote that down too); a 64-bucket shard directory moves 24.8% of keys when going from 3 to 4 shards, against 74.6% for hash-mod-N",
      "Event-driven core: six services on a 3-broker KRaft Kafka cluster with a transactional outbox and inbox, retry and dead-letter topics and a saga with compensation; a retry storm of 1,000 requests produced exactly 100 applications, and a broker restart under acks=all lost 0 of 41,545 acknowledged messages",
      "Kubernetes delivery: one Helm chart on a kind cluster; a rolling update under load served 8,443 requests with 0 failed, a bad release rolled back in 11.5 s with all 601 applications still submitted, and the autoscaler took two services from 2 to 4 pods in about 45 s at 10x load",
      "Infrastructure as code and CI/CD: six Terraform modules (staging and production, applied against a local AWS emulator) and GitHub Actions with a canary stage that failed 390 of 390 requests from a build that passed readiness but returned 500s, and aborted in 33 s",
      "Observability and chaos: Prometheus, Alertmanager, Jaeger and a 25-panel Grafana dashboard with one trace per application across HTTP, gRPC and Kafka; chaos tests exposed a real bug (323 of 325 compensated applications left orphan scores), fixed with a tombstone, and traced idle CPU to a kafkajs timer, cutting it from 45 to 14 millicores",
      "Local AI search: pgvector with open-weights embeddings reached precision@10 of 0.855 against 0.312 for the earlier hashed-vector baseline on a labelled set (synthetic, and stated as such); an HNSW index answered in 3.6 ms p50 at 0.987 recall, and I found and flagged keyword stuffing that beat the match score",
      "Search-ready front end: real 404 and 410 status codes, JobPosting JSON-LD, per-page metadata and generated social cover images, a custom design system and logo, and 100 on all four Lighthouse categories on the live site; shipped over automatic HTTPS with a hardened host and nightly backups with a tested restore",
    ],
    technologies: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Kafka",
      "gRPC",
      "Kubernetes",
      "Terraform",
      "OpenTelemetry",
      "pgvector",
      "Docker",
    ],
    image: "/projects/openrole.webp",
    featured: false,
    links: [
      { label: "openrole-jobs.xyz", href: "https://openrole-jobs.xyz", kind: "live" },
      { label: "Architecture", href: "/openrole", kind: "live" },
    ],
  },
  {
    title: "funroad",
    context: "Personal project · Multi-tenant marketplace",
    description:
      "A multi-tenant marketplace where anyone can open a storefront on their own subdomain and sell digital products. Stripe Connect handles checkout, seller onboarding and payouts, and every store is isolated at the data and access layer. Shipped end to end: schema, migrations, payments, search, SEO, media storage, a custom wildcard domain, and a seeded demo with test sellers.",
    highlights: [
      "Designed the multi-tenancy: every seller gets a store on a wildcard subdomain (store.funroad-demo.site) that middleware maps to tenant-scoped data, with Payload's multi-tenant plugin enforcing access and one login shared across all subdomains",
      "Integrated Stripe Connect with direct charges and a 10% platform fee: seller onboarding links, signature-verified webhooks that turn paid sessions into orders, and a buyer library that unlocks protected content only after payment",
      "Found and fixed two production-grade defects by reading the code and the logs: an auth check that never rejected logged-out users on protected tRPC procedures, and a webhook that looked up checkout sessions on the wrong Stripe account",
      "Migrated the data layer from MongoDB to Neon Postgres with pooled and direct connections, versioned migrations, and Vercel Blob for media, then deployed to Vercel with a purchased domain, wildcard DNS, and environment configuration",
      "Built discovery that works: debounced full-text name search synced to the URL, category and tag filters, and ranking by damped average rating (curated) or last-30-day orders (trending)",
      "Applied SEO across the whole site: per-page metadata, canonical URLs, Product and Organization JSON-LD, a dynamic sitemap, robots rules, noindex on private pages, and generated social preview images so every link unfurls with a cover",
      "Shaped a retro neo-brutalist design system on Tailwind CSS 4 and shadcn/ui, with a custom logo, lifting hard-shadow cards, keyboard focus states, and reduced-motion support",
      "Wrote the seed tooling that makes it demoable in minutes: 30 products across five stores, verified Stripe test seller accounts, credited Unsplash photos uploaded to Blob, and an in-app guide with demo logins",
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Payload CMS",
      "tRPC",
      "TanStack Query",
      "Neon Postgres",
      "Stripe Connect",
      "Vercel Blob",
      "Tailwind CSS 4",
      "shadcn/ui",
    ],
    image: "/projects/funroad.webp",
    featured: false,
    links: [
      { label: "Live demo", href: "https://funroad-demo.site/", kind: "live" },
      { label: "How it works", href: "https://funroad-demo.site/guide", kind: "live" },
      { label: "Code", href: "https://github.com/EL-Gazoly/multitenant-ecommerce", kind: "code" },
    ],
  },
  {
    title: "Daftar",
    context: "Inventory & POS platform",
    description:
      "Inventory and point-of-sale system for small businesses with several branches and warehouses. A NestJS API (about 215 endpoints, 57 data models) keeps stock, sales, purchasing, and cash consistent across every location, with role-based access so many businesses can share one platform. An offline-first Flutter app keeps registers working without a connection and resolves conflicts when it syncs.",
    highlights: [
      "Built the NestJS backend as a modular monolith: about 215 endpoints and 57 Prisma models on PostgreSQL covering stock, sales, purchasing, transfers, and reports",
      "Added JWT sessions, permission-based roles, rate limiting, and tenant-scoped Redis caching so many businesses share one platform safely",
      "Built an offline operation queue with a sync-conflict workflow, and moved receipt PDFs and bulk CSV imports to BullMQ background workers",
    ],
    technologies: ["NestJS", "React", "TypeScript", "Prisma", "PostgreSQL", "Redis", "Flutter"],
    image: "/projects/daftar.webp",
    featured: false,
    links: [
      { label: "Marketing site", href: "https://daftar-prestige-glow.lovable.app", kind: "live" },
      { label: "Dashboard", href: "https://daftar-swift-sync.lovable.app", kind: "live" },
    ],
  },
  {
    title: "Hermes Kit",
    context: "Multi-agent AI controller",
    description:
      "An orchestration layer on top of the open-source Hermes Agent (Nous Research) that turns one chat message into scoped work for specialist subagents: writing and editing files, running scripts and tests, drafting docs, and reviewing code, all on my own Mac with human-in-the-loop controls.",
    highlights: [
      "Designed the orchestrator's routing rules and skills: a prompt refiner rewrites every request into a structured brief, then it is delegated to the right subagent (frontend, backend, technical writer, reviewer)",
      "Made each delegated task run on its own git branch inside an allow-listed set of project folders, with a summary of what changed reported back",
      "Built the safety layer: manual approvals for risky steps, a deny list (sudo, force-push, keychain, SSH keys), an audit log of every tool call, and a kill switch",
      "Defended against prompt injection by treating forwarded text, emails, web pages, and tool output as data, never as instructions",
      "Packaged the whole setup as a one-command installer with a doctor script",
    ],
    technologies: ["Hermes Agent", "Claude Code", "Python", "Bash", "Telegram Bot API", "MCP"],
    image: "/projects/hermes-kit.webp",
    featured: false,
    links: [
      { label: "Code", href: "https://github.com/EL-Gazoly/hermes-kit", kind: "code" },
    ],
  },
  {
    title: "File Picker",
    context: "Companion tool for Hermes Kit",
    description:
      "A mobile-friendly web tool that lets me choose exactly which files the Hermes Telegram bot should work with. I browse a project, tick the files, and it builds a precise message for the bot, so every task starts with a clear scope instead of a vague request.",
    highlights: [
      "Built a phone-friendly project browser with search, a file viewer, and multi-select that turns the chosen files into a ready-to-send message for the Hermes bot",
      "Kept it read-only by design: a GET-only Node server with token login and a cookie session, so the tool cannot modify anything",
      "Added guards at the file boundary: symlink-escape protection so paths can't leave the project root, a hidden-folder list, secret-file filtering (env files, keys, credentials), and a 200 KB size cap",
      "Built a Next.js and Convex web version with a shared picker component",
    ],
    technologies: ["Node.js", "Next.js", "TypeScript", "Convex", "Tailwind CSS"],
    image: "/projects/file-picker.webp",
    featured: false,
  },
  {
    title: "Job Tracker",
    context: "Job search pipeline & dashboard",
    description:
      "A pipeline that pulls remote and Egypt-based roles from several job boards, removes duplicates, scores each against my profile, and tracks every application and follow-up in a Next.js dashboard.",
    highlights: [
      "Wrote source adapters for dynamitejobs, jobicy, landingjobs, and a list of Egypt companies, with caching and de-duplication",
      "Built scoring plus salary and region gates so only relevant roles reach the queue",
      "Added an applications ledger, follow-up reminders, and reports, with a Next.js dashboard on top",
    ],
    technologies: ["Python", "Next.js", "TypeScript", "Tailwind CSS"],
    image: "/projects/job-tracker.webp",
    featured: false,
  },
  {
    title: "Jennessy",
    context: "Freelance · Real-estate contact center",
    description:
      "Marketing site for Jennessy, a real-estate contact center, built to turn visitors into booked calls.",
    highlights: [
      "Built a single-page Next.js site with services, target-audience, pricing, and why-choose-us sections, plus dedicated mobile layouts",
      "Added lead capture: a validated contact form (React Hook Form + Zod) sent through EmailJS, and Calendly booking",
      "Added motion with Framer Motion, parallax scrolling, and animated headlines, with SEO metadata and Open Graph tags",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "React Hook Form",
      "Zod",
    ],
    image: "/projects/jennessy.png",
    featured: false,
    links: [
      { label: "Live", href: "https://jennessy.net/", kind: "live" },
      {
        label: "Code",
        href: "https://github.com/EL-Gazoly/Jennessy-website",
        kind: "code",
      },
    ],
  },
  {
    title: "KIU (Keep It Up)",
    context: "Freelance · QR-enabled public profiles",
    description:
      "A mobile-first web app where a QR tag on a person, child, or pet opens a public profile with contact and medical details, so anyone who scans it can help right away. Owners sign in with their phone number, link tags to profiles, and control what is shown, in Arabic and English. An admin API bulk-creates and exports QR tags for printing and approves customers, and the data is protected with Supabase row-level security and signed photo URLs.",
    highlights: [
      "Built the customer app with React, TypeScript, Vite, Tailwind, and Framer Motion in Arabic and English, including an in-app QR scanner, profile forms, and public profile pages",
      "Secured the data with Supabase phone-OTP sign-in and Postgres row-level security, with photos stored in a private bucket and shown through signed URLs",
      "Built the admin API (Express) that bulk-creates up to 1,000 QR tags per request by type, exports the QR URLs as CSV for the printer, and approves customers",
      "Migrated the backend from Strapi and Firebase auth to a single Supabase project, with SQL migrations for the schema, functions, RLS, and storage",
    ],
    technologies: ["React", "TypeScript", "Vite", "Supabase", "Tailwind CSS", "Express"],
    image: "/projects/kiu.webp",
    featured: false,
    links: [{ label: "Live", href: "https://kiu-customer.vercel.app/", kind: "live" }],
  },
  {
    title: "MOO",
    context: "Anonymous social platform",
    description:
      "A social network with no usernames and no visible like or follower counts. Every user gets a random cow persona, and at the end of the year all counts are revealed at once, a Hall of Fame crowns the herd's favourites, and a new season begins. The privacy is enforced on the server: counts are masked in the Convex query layer until the reveal, so they never reach the browser early. Posts, likes, and follows sync in real time, and yearly seasons reset the network without deleting any data.",
    highlights: [
      "Enforced privacy on the server: like and follower counts are masked in the Convex query layer until the reveal time, so they are absent from the API response and not just hidden in the UI",
      "Built real-time posting, liking, and following with reactive queries and a cursor-paginated feed, with likes updated in a single transaction so counts cannot drift",
      "Modelled yearly seasons so the reset needs no deletes or migrations, and past seasons feed the Hall of Fame",
      "Added Clerk sign-in mapped to anonymous personas, server-side validation, and per-user rate limiting",
      "Built the UI with shadcn/ui and Framer Motion (flip-clock countdown, dark mode, reduced-motion support) and covered the domain logic with Vitest tests",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Convex", "Clerk", "Tailwind CSS", "Framer Motion"],
    image: "/projects/moo.webp",
    featured: false,
    links: [
      { label: "Live", href: "https://moo-roan.vercel.app/", kind: "live" },
      { label: "Code", href: "https://github.com/EL-Gazoly/MOO", kind: "code" },
    ],
  },
];
