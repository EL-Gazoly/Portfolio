"use client";

import { ArrowUpRight, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Accent, Reveal, SectionHeading } from "@/components/common";
import { TiltCard } from "@/components/motion";
import { projects } from "@/constants";
import type { Project, ProjectLink } from "@/types";
import { cn } from "@/lib/utils";

function ProjectLinks({
  project,
  compact,
}: {
  project: Project;
  compact?: boolean;
}) {
  if (!project.links?.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {project.links.map((link: ProjectLink) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            compact ? "px-3 py-1" : "px-4 py-1.5",
            link.kind === "live"
              ? "border-accent/50 bg-accent/10 text-emerald-200 hover:bg-accent/20 hover:border-accent"
              : "border-white/15 text-foreground/85 hover:border-white/40 hover:text-foreground",
          )}
        >
          {link.kind === "code" ? (
            <Github className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          )}
          {link.label}
          <span className="sr-only">
            {" "}
            — {project.title} (
            {link.kind === "code" ? "source code" : "live site"}, opens in a new
            tab)
          </span>
        </a>
      ))}
    </div>
  );
}

function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <article className="surface-card group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-accent/20 to-emerald-900/30">
        <img
          src={project.image}
          alt=""
          loading="lazy"
          decoding="async"
          width={1200}
          height={675}
          className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent"
          aria-hidden="true"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-7">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-emerald-400">
          {project.context}
        </p>
        <h3 className="mt-2 font-heading text-xl md:text-2xl font-semibold text-foreground">
          {project.title}
        </h3>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          {project.description}
        </p>

        {project.highlights && (
          <ul className="mt-4 space-y-2 text-sm md:text-[0.95rem] text-foreground/85">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.technologies.map((tech) => (
            <li key={tech}>
              <Badge
                variant="secondary"
                className="rounded-full px-2.5 font-normal"
              >
                {tech}
              </Badge>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

function SideProjectCard({ project }: { project: Project }) {
  return (
    <article className="surface-card group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-accent/15 to-emerald-900/20">
        <img
          src={project.image}
          alt=""
          loading="lazy"
          decoding="async"
          width={800}
          height={450}
          className="h-full w-full object-cover opacity-90 transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-semibold text-foreground">
          {project.title}
        </h3>
        <p className="text-sm text-emerald-300">{project.context}</p>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          {project.description}
        </p>
        <p className="mt-3 text-xs text-foreground/70">
          <span className="sr-only">Tech stack: </span>
          {project.technologies.join(" · ")}
        </p>
        <div className="mt-auto pt-4">
          <ProjectLinks project={project} compact />
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const featured = projects.filter((p) => p.featured);
  const side = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="section bg-gradient-to-b from-background to-card/30"
    >
      <div className="container mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            id="projects-title"
            eyebrow="Selected work"
            title={
              <>
                Projects with <Accent>measurable</Accent> outcomes
              </>
            }
          >
            Production work from my roles at Turn, Corporatica, and Bright
            Vision Tech, followed by projects I built on my own.
          </SectionHeading>
        </Reveal>

        <ul className="grid gap-6 md:grid-cols-2">
          {featured.map((project, i) => (
            <Reveal as="li" key={project.title} delay={(i % 2) * 80}>
              <TiltCard maxTilt={4}>
                <FeaturedProjectCard project={project} />
              </TiltCard>
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <h3 className="mt-16 mb-6 font-heading text-xl md:text-2xl font-semibold text-foreground">
            Personal projects
          </h3>
        </Reveal>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {side.map((project, i) => (
            <Reveal as="li" key={project.title} delay={(i % 3) * 60}>
              <TiltCard maxTilt={5}>
                <SideProjectCard project={project} />
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
