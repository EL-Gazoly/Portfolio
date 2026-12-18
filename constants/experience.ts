import type { Experience } from "../types";

// Mirrors the "Experience" section of the CV (Adham_El-Gazoly_CV.pdf).
export const experience: Experience[] = [
  {
    role: "Senior Full-Stack Engineer (sole engineer, Turn Portal)",
    company: "Turn",
    location: "Remote, US team",
    start: "Jan 2025",
    end: "Present",
    highlights: [
      "Migrated a 91-table production system to Convex with zero downtime, cutting hosting from ~$220 to $25/mo.",
      "Kept turnnow.me stable through 47K+ orders, $3.8M in sales and a 300-order, $28K peak day (Redis, CDN).",
      "Built Turn Portal, one internal app for sales, ops and HR: 70 staff, replacing 100 tools/spreadsheets.",
      "Built role-based access control (20 roles, 170 routes) and a no-code form and dashboard builder.",
      "Made turn.me readable to crawlers and AI search: crawler check 198 passed / 127 failed → 354 / 0.",
      "turn.me draws 84K Google clicks and 1.28M impressions per 90 days (Search Console).",
      "Built Shopify order tracking that cut “where is my order” tickets by 60%.",
      "Set the architecture and roadmap; review every PR from one engineer.",
    ],
    stack: ["Next.js", "TypeScript", "Convex", "Redis", "Shopify"],
  },
  {
    role: "Front-End Engineer (sole front-end engineer)",
    company: "Corporatica",
    location: "Remote, Dubai-based",
    start: "Jun 2024",
    end: "Jan 2025",
    highlights: [
      "Built an AI data-analyst chatbot that streams answers and charts from uploaded spreadsheets.",
      "Shipped AI image generation with mask-based editing: users paint the area to change.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "LLM APIs"],
  },
  {
    role: "Full-Stack Engineer (sole engineer)",
    company: "Bright Vision Tech",
    location: "Giza, Egypt",
    start: "2022",
    end: "2024",
    highlights: [
      "Built a VR classroom suite: Electron + React Windows app with live streaming, recording and headset management.",
      "Moved the platform to GraphQL on AWS (Apollo, Prisma, PostgreSQL, Redis) with JWT auth, RBAC and audit logging.",
    ],
    stack: ["Electron", "React", "GraphQL", "Prisma", "PostgreSQL", "Redis", "AWS"],
  },
];
