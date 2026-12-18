import { Monitor, Server, Bot, Cloud } from "lucide-react";
import type { SkillCategory } from "../types";

// Mirrors the "Skills" section of the CV — keep the two in sync.
export const skillCategories: SkillCategory[] = [
  {
    title: "Languages & frontend",
    icon: Monitor,
    skills: ["TypeScript", "JavaScript", "Python", "SQL", "React", "Next.js", "Tailwind CSS", "Electron", "Flutter"],
  },
  {
    title: "Backend & data",
    icon: Server,
    skills: ["Node.js", "NestJS", "GraphQL", "REST", "gRPC", "Prisma", "PostgreSQL", "MongoDB", "Redis", "Convex", "Kafka", "Event-driven systems"],
  },
  {
    title: "E-commerce & AI",
    icon: Bot,
    skills: ["Shopify Admin API", "LLM APIs", "Streaming chat UIs", "Multi-agent orchestration", "Vector search (pgvector)", "Local LLMs (Ollama)"],
  },
  {
    title: "Cloud & testing",
    icon: Cloud,
    skills: ["AWS", "Vercel", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "OpenTelemetry", "Prometheus & Grafana", "Sentry", "k6", "Jest", "Vitest", "Playwright"],
  },
];
