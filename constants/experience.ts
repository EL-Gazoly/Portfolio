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
      "Built Turn Portal, the one place the company works, with sales, operations, and HR: ticketing (team chat, @mentions, in-app and email notifications, drag-and-drop boards), forms, dashboards, CRM, events, and hiring in one realtime app.",
      "Shipped a no-code form builder for sales field reports and a dashboard builder that charts them, so managers see each rep's results and where sales are slipping.",
      "Led the piece-by-piece rewrite of the entire system onto Convex (cheaper, realtime, and easy for the team to use), moving only the tables Metabase analyzes to MongoDB to power analytics and Excel exports.",
      "Refactored legacy systems for scalability, cutting bug-resolution time by 40%, and optimized the Next.js storefronts for 30% faster loads and a 20% SEO gain.",
      "Redesigned the main website and shop in code and integrated the shop with Shopify, including order tracking by order ID or email through the Shopify Admin API.",
      "Scaled the stack from individual states to nationwide across the US at 500+ orders a day: Redis/CDN caching, database optimization, queues and background jobs, autoscaling, and Sentry monitoring.",
      "Onboarded a junior developer and reviewed their code; they now work independently on the storefronts.",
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
