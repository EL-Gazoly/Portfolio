import type { Project } from "../types";

// Project copy, checked against each project's code and git history where it
// was available (Turn repos, Jennessy, notion-clone, 7-Teams, FileFortress).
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
      "Migrated the data stack to Convex + MongoDB to speed up reporting, with Metabase analytics and Excel exports",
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
    title: "turnnow: Headless Shopify Store",
    context: "Turn · 2025 – present",
    description:
      "Headless Next.js codebase that runs Turn's Shopify stores, including turnnow, on the Storefront API.",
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
    title: "Daftar",
    context: "Inventory & POS platform",
    description:
      "Inventory and point-of-sale system for small businesses that run several branches and warehouses. One NestJS API (about 215 endpoints, 57 data models) keeps stock, sales, purchasing, and cash consistent across every location. It covers batch-tracked stock, purchase orders from draft to received, transfer requests with an approval step, manufacturing recipes with versioned ingredients, receivables, and sales, inventory, and profit-and-loss reports. An offline-first Flutter app keeps registers working when the connection drops, then syncs and resolves conflicts once it's back. JWT sessions, permission-based roles, rate limiting, activity logs, and tenant-scoped caching let many businesses share one platform safely, while background workers handle receipt PDFs and bulk sales imports so the API stays fast. A separate AI service turns sales data into insight cards for the dashboard. Ships with Docker, nginx, and Swagger API docs.",
    highlights: [
      "Built the NestJS backend as a modular monolith: about 215 endpoints and 57 Prisma models on PostgreSQL covering stock, sales, purchasing, transfers, and reports",
      "Added JWT sessions, permission-based roles, rate limiting, and tenant-scoped Redis caching so many businesses share one platform safely",
      "Built an offline operation queue with a sync-conflict workflow, and moved receipt PDFs and bulk CSV imports to BullMQ background workers",
    ],
    technologies: ["NestJS", "TypeScript", "Prisma", "PostgreSQL", "Redis", "Flutter"],
    image: "/projects/daftar.webp",
    featured: false,
  },
  {
    title: "Jennessy",
    context: "Real-estate contact center",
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
    title: "Gotion",
    context: "Notion-style note workspace",
    description:
      "Notion-style workspace for writing and organizing notes, with nested pages, realtime sync, and one-click publishing.",
    highlights: [
      "Built a block-based editor (BlockNote) with emoji page icons and cover images uploaded through EdgeStore",
      "Modeled nested documents in Convex with a realtime sidebar, recursive archive and restore, and a trash view",
      "Added Cmd+K search, Clerk authentication, and publish-to-web pages with a public preview route",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Convex",
      "Clerk",
      "BlockNote",
      "EdgeStore",
      "Tailwind CSS",
    ],
    image: "/projects/gotion.png",
    featured: false,
    links: [
      // Live link hidden: https://gotion-five.vercel.app/ returned HTTP 500
      // (MIDDLEWARE_INVOCATION_FAILED) on 2026-12-06. Restore once redeployed.
      {
        label: "Code",
        href: "https://github.com/EL-Gazoly/notion-clone",
        kind: "code",
      },
    ],
  },
  {
    title: "KIU (Keep It Up)",
    context: "QR-enabled public profiles",
    description:
      "Digital profiles opened by QR code for quick access to contact and medical data, with location features and category roles.",
    technologies: ["React", "GraphQL", "Strapi"],
    image: "/projects/kiu.webp",
    featured: false,
  },
  {
    title: "MOO",
    context: "Anonymous social platform",
    description:
      "Privacy-centric posting and moderation with strong session control and a real-time feed.",
    technologies: ["Next.js", "Firebase"],
    image: "/projects/moo.webp",
    featured: false,
  },
  {
    title: "File Fortress",
    context: "Cloud file storage",
    description:
      "Google Drive-style cloud storage app: sign in, upload, manage, and download your files from anywhere.",
    highlights: [
      "Built the Express backend with Sequelize models on PostgreSQL and file uploads via Multer",
      "Implemented sign-in with email/password, Google, and GitHub through Passport, with sessions stored in Postgres",
      "Built the React + TypeScript + Tailwind frontend for browsing and managing files",
    ],
    technologies: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Sequelize",
      "Passport",
      "React",
      "TypeScript",
    ],
    image: "/projects/file-fortress.webp",
    featured: false,
    links: [
      {
        label: "Code",
        href: "https://github.com/EL-Gazoly/FileFortress",
        kind: "code",
      },
    ],
  },
];
