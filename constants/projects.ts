import type { Project } from "../types";

// Descriptions and outcomes come from the CV. Links are the ones already
// published on the site / listed on the CV — don't add new ones without a source.
export const projects: Project[] = [
  // ── Professional work ────────────────────────────────────────────────
  {
    title: "Internal Operations Platform",
    context: "Turn · 2025 – present",
    description:
      "One place for the company to track nearly all of its work — reporting, ticketing, email, and asset management.",
    highlights: [
      "Ticketing with team chat, in-app + email notifications, @mentions, and drag-and-drop tasks",
      "Reports that export to Excel and render as charts",
      "Data stack migrated to Convex + MongoDB, with analytics in Metabase",
    ],
    technologies: ["Next.js", "TypeScript", "Convex", "MongoDB", "Metabase"],
    image: "/projects/turnbrands_cover.png",
    featured: true,
    links: [{ label: "Live", href: "https://turnportal.me/", kind: "live" }],
  },
  {
    title: "Website & Shopify Storefront",
    context: "Turn · 2025 – present",
    description:
      "Redesigned the main website and shop in code, integrated with Shopify for order tracking.",
    highlights: [
      "30% faster page loads and a 20% SEO gain on the Next.js storefronts",
      "Layouts reworked to match each event and product-line launch",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Shopify"],
    image: "/projects/turnbrands_cover.png",
    featured: true,
    links: [
      { label: "turn.me", href: "https://turn.me/", kind: "live" },
      {
        label: "RetroVision",
        href: "https://retrovision.turn.me/",
        kind: "live",
      },
    ],
  },
  {
    title: "Website Rebuild & AI Features",
    context: "Corporatica · 2024 – 2025",
    description:
      "Rebuilt the company website and shipped two AI features: a document-parsing chatbot and text-to-image generation.",
    highlights: [
      "25% faster performance and a 15% higher conversion rate after the UI/UX rebuild",
      "AI chatbot for document parsing and chart generation cut support workload by 35%",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Generative AI"],
    image: "/projects/corporatica.png",
    featured: true,
    links: [
      { label: "Live", href: "https://corporatica.com", kind: "live" },
    ],
  },
  {
    title: "VR Classroom Suite",
    context: "Bright Vision Tech · 2021 – 2024",
    description:
      "Desktop app for running VR classrooms, with live streaming, recording, and real-time collaboration.",
    highlights: [
      "Increased teacher efficiency by 30%",
      "Adopted GraphQL + AWS to scale infrastructure by 40%",
      "RBAC and real-time user control for enterprise-grade security",
    ],
    technologies: [
      "Electron",
      "React",
      "Node.js",
      "GraphQL",
      "PostgreSQL",
      "Redis",
      "AWS",
    ],
    image: "/projects/seven-teams.png",
    featured: true,
    links: [
      {
        label: "Code",
        href: "https://github.com/EL-Gazoly/7-Teams-Fontend",
        kind: "code",
      },
    ],
  },

  // ── Personal projects ────────────────────────────────────────────────
  {
    title: "Jennessy",
    context: "Real-estate lead generation",
    description:
      "Fast, responsive property discovery platform with motion-enhanced UX and SEO-optimized rendering.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/projects/jennessy.png",
    featured: false,
    links: [
      // Live link hidden: https://jennessy.com was unreachable on 2026-12-06.
      {
        label: "Code",
        href: "https://github.com/EL-Gazoly/Jennessy-website",
        kind: "code",
      },
    ],
  },
  {
    title: "Gotion",
    context: "Collaborative Notion-style editor",
    description:
      "Real-time document editing with user roles and presence tracking for smooth multi-user sessions.",
    technologies: ["Next.js", "TypeScript", "Convex"],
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
    image: "/projects/kiu.png",
    featured: false,
  },
  {
    title: "MOO",
    context: "Anonymous social platform",
    description:
      "Privacy-centric posting and moderation with strong session control and a real-time feed.",
    technologies: ["Next.js", "Firebase"],
    image: "/projects/moo.png",
    featured: false,
  },
  {
    title: "File Fortress API",
    context: "Secure storage backend",
    description:
      "Encrypted file handling and social login, deployed in containerized environments.",
    technologies: ["Node.js", "PostgreSQL", "Docker"],
    image: "/projects/file-fortress.png",
    featured: false,
  },
];
