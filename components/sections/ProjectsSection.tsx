"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Accent, Reveal, SectionHeading } from "@/components/common";
import {
  BackdropWord,
  Parallax,
  ParallaxGlow,
  ParallaxImage,
  ParallaxShapes,
  ScrollTilt,
  TiltCard,
} from "@/components/motion";
import { experience, projects } from "@/constants";
import type { Project, ProjectLink } from "@/types";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/**
 * Heading for a group of projects: an outlined index number, the company
 * name in the hero gradient, and a rule that draws across on scroll.
 */
function GroupHeading({
  index,
  title,
  eyebrow,
  period,
  count,
}: {
  index: number;
  title: string;
  eyebrow?: string;
  period?: string;
  count: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 45%"],
  });
  const titleX = useTransform(scrollYProgress, [0, 1], [-70, 0]);
  const numberY = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const rule = useTransform(scrollYProgress, [0.2, 1], [0, 1]);
  const on = !reduced;

  return (
    <div ref={ref} className="relative mb-8">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 pb-5">
        <div className="flex items-end gap-4 md:gap-6">
          <motion.span
            aria-hidden="true"
            style={on ? { y: numberY } : undefined}
            className="text-outline-strong font-heading text-[clamp(3rem,7vw,5.25rem)] font-bold leading-[0.8] tracking-[-0.04em] tabular-nums"
          >
            {String(index).padStart(2, "0")}
          </motion.span>
          <div className="min-w-0">
            {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
            <motion.h3
              style={on ? { x: titleX } : undefined}
              className="text-gradient-hero w-fit font-heading text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] pb-[0.08em]"
            >
              {title}
            </motion.h3>
          </div>
        </div>
        <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.06] px-3.5 py-1.5 font-mono text-xs text-emerald-300">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
          />
          {period && (
            <>
              <span>{period}</span>
              <span aria-hidden="true" className="text-emerald-400/50">
                /
              </span>
            </>
          )}
          {count} {count === 1 ? "project" : "projects"}
        </p>
      </div>
      {/* Base rule, plus an emerald one that draws across as you scroll. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-white/10"
      />
      <motion.div
        aria-hidden="true"
        style={on ? { scaleX: rule } : undefined}
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-emerald-300 via-emerald-400/70 to-transparent shadow-[0_0_12px_rgba(52,211,153,0.6)]"
      />
    </div>
  );
}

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
      {project.links.map((link: ProjectLink) => {
        const internal = link.href.startsWith("/");
        return (
          <a
            key={link.href}
            href={link.href}
            {...(internal
              ? {}
              : { target: "_blank", rel: "noopener noreferrer" })}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              compact ? "px-3 py-1" : "px-4 py-1.5",
              link.kind === "live"
                ? "border-accent/50 bg-accent/10 text-emerald-300 hover:bg-accent/20 hover:border-accent"
                : "border-white/15 text-foreground/80 hover:border-white/25 hover:text-foreground",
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
              {internal
                ? "case study"
                : `${link.kind === "code" ? "source code" : "live site"}, opens in a new tab`}
              )
            </span>
          </a>
        );
      })}
    </div>
  );
}

function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <article className="surface-card group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-accent/20 to-emerald-900/30">
        <ParallaxImage
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          width={1200}
          height={675}
          className="transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent"
          aria-hidden="true"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-7">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-emerald-400">
          {project.context}
        </p>
        <h4 className="mt-2 font-heading text-xl md:text-2xl font-semibold text-foreground">
          {project.title}
        </h4>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          {project.description}
        </p>

        {project.highlights && (
          <ul className="mt-4 space-y-2 text-sm md:text-[0.95rem] text-foreground/80">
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
        <ParallaxImage
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          width={800}
          height={450}
          strength={5}
          className="opacity-90 transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h4 className="font-heading text-lg font-semibold text-foreground">
          {project.title}
        </h4>
        <p className="text-sm text-emerald-300">{project.context}</p>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          {project.description}
        </p>
        <p className="mt-3 text-xs text-foreground/80">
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
  // Professional work grouped by company ("Turn · 2025 – present" → "Turn"),
  // in the order the data lists them (most recent employer first).
  const groups = featured.reduce<{ company: string; items: Project[] }[]>(
    (acc, project) => {
      const company = project.context.split(" · ")[0];
      const group = acc.find((g) => g.company === company);
      if (group) group.items.push(project);
      else acc.push({ company, items: [project] });
      return acc;
    },
    [],
  );
  const side = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="section overflow-x-clip bg-gradient-to-b from-background to-card/30"
    >
      <BackdropWord text="Selected work" className="top-6 md:top-10" />
      <ParallaxGlow className="-left-48 top-[18%] h-[34rem] w-[34rem]" />
      <ParallaxGlow
        className="-right-48 top-[55%] h-[30rem] w-[30rem]"
        offset={160}
      />
      <ParallaxShapes seed={2} className="hidden md:block" count={10} />
      <div className="container relative mx-auto max-w-6xl px-5 md:px-8">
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

        {groups.map(({ company, items }, gi) => {
          const job = experience.find((e) => e.company === company);
          return (
            <div key={company} className={gi ? "mt-16 md:mt-20" : undefined}>
              <GroupHeading
                index={gi + 1}
                title={company}
                eyebrow={job?.role}
                period={job ? `${job.start} – ${job.end}` : undefined}
                count={items.length}
              />
              <ul className="grid gap-6 md:grid-cols-2">
                {items.map((project, i) => (
                  <Reveal as="li" key={project.title} delay={(i % 2) * 80}>
                    {/* Right column drifts at its own depth on two-column layouts. */}
                    <Parallax offset={i % 2 ? 70 : 0} minWidth={768}>
                      <ScrollTilt>
                        <TiltCard maxTilt={4}>
                          <FeaturedProjectCard project={project} />
                        </TiltCard>
                      </ScrollTilt>
                    </Parallax>
                  </Reveal>
                ))}
              </ul>
            </div>
          );
        })}

        <div className="mt-20 md:mt-24">
          <GroupHeading
            index={groups.length + 1}
            title="Personal projects"
            eyebrow="Built on my own"
            count={side.length}
          />
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {side.map((project, i) => (
            <Reveal as="li" key={project.title} delay={(i % 3) * 60}>
              <ScrollTilt angle={10}>
                <TiltCard maxTilt={5}>
                  <SideProjectCard project={project} />
                </TiltCard>
              </ScrollTilt>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
