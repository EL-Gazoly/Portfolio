import type { Experience } from "../types";

// Mirrors the "Experience" section of the CV.
export const experience: Experience[] = [
  {
    role: "Full-Stack Developer",
    company: "Turn",
    location: "Remote",
    start: "Jan 2025",
    end: "Present",
    highlights: [
      "Built internal tools that let the company track nearly all of its work in one place — reports that export to Excel and render as charts, an email system, and an asset manager.",
      "Built Turn's internal ticketing system end to end: team chat, in-app and email notifications, @mentions, and drag-and-drop task management.",
      "Redesigned the main website and shop in code and integrated the shop with Shopify for order tracking, reworking layouts as events and new product lines launched.",
      "Migrated the data stack to Convex + MongoDB, powering analytics in Metabase and speeding up reporting.",
      "Refactored legacy systems for scalability, cutting bug-resolution time by 40%, and optimized Next.js storefronts for 30% faster loads and a 20% SEO gain.",
      "Upgraded infrastructure and tooling to scale from individual states to nationwide across the US: Redis/CDN caching, database optimization, queues and background jobs, autoscaling, and monitoring/alerts.",
    ],
    stack: ["Next.js", "TypeScript", "Convex", "MongoDB", "Metabase", "Shopify", "Redis"],
  },
  {
    role: "Front-End Developer",
    company: "Corporatica",
    location: "Remote",
    start: "Jun 2024",
    end: "Jan 2025",
    highlights: [
      "Rebuilt the website UI/UX for engagement and conversion, delivering 25% faster performance and a 15% higher conversion rate.",
      "Created an AI chatbot for document parsing and chart generation that reduced support workload by 35%.",
      "Added a text-to-image generative AI feature, expanding the company's product offering.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Generative AI"],
  },
  {
    role: "Full-Stack Developer",
    company: "Bright Vision Tech",
    location: "Giza, Egypt",
    start: "Jul 2021",
    end: "Jun 2024",
    highlights: [
      "Built a VR classroom app with live streaming, recording, and real-time collaboration, increasing teacher efficiency by 30%.",
      "Worked across Electron, React, Node.js, Redis, and PostgreSQL, later adopting GraphQL + AWS to scale infrastructure by 40%.",
      "Implemented RBAC and real-time user control for enterprise-grade security.",
    ],
    stack: ["Electron", "React", "Node.js", "GraphQL", "PostgreSQL", "Redis", "AWS"],
  },
];
