import {
  Monitor,
  Server,
  Database,
  Cloud,
  FlaskConical,
  Layers,
} from "lucide-react";
import type { SkillCategory } from "../types";

// Mirrors the "Core Skills" section of the CV — keep the two in sync.
export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: Monitor,
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "Framer Motion",
      "Flutter",
      "React Query",
      "TanStack Table",
      "SSR / ISR",
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      "Node.js",
      "NestJS",
      "Express.js",
      "GraphQL",
      "REST",
      "WebSockets",
      "RBAC",
      "OAuth",
      "JWT",
    ],
  },
  {
    title: "Data & Infra",
    icon: Database,
    skills: ["PostgreSQL", "MongoDB", "Prisma", "Redis", "Convex", "Supabase", "Metabase"],
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    skills: [
      "AWS",
      "AWS CloudFront",
      "Docker",
      "Docker Compose",
      "CI/CD (GitHub Actions)",
      "Vercel",
    ],
  },
  {
    title: "Testing & Monitoring",
    icon: FlaskConical,
    skills: ["Vitest", "Sentry"],
  },
  {
    title: "Architecture",
    icon: Layers,
    skills: ["API design", "Performance optimization", "Real-time systems"],
  },
];
