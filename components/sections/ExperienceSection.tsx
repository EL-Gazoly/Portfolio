"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Accent, Reveal, SectionHeading } from "@/components/common";
import { BackdropWord, ScrollSlide } from "@/components/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { experience } from "@/constants";

/** Wrap percentages in the copy so recruiters' eyes land on the numbers. */
function emphasizeMetrics(text: string) {
  return text.split(/(\d+%)/g).map((part, i) =>
    /^\d+%$/.test(part) ? (
      <strong key={i} className="font-semibold text-emerald-300">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export function ExperienceSection() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });
  // A glowing head rides the tip of the rail as it draws.
  const headTop = useTransform(
    lineScale,
    (v) => `calc(0.5rem + (100% - 1rem) * ${v})`,
  );
  const headOpacity = useTransform(
    scrollYProgress,
    [0, 0.03, 0.97, 1],
    [0, 1, 1, 0],
  );
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="section overflow-x-clip"
    >
      <BackdropWord text="Experience" className="top-6 md:top-10" />
      <div className="container relative mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            id="experience-title"
            eyebrow="Experience"
            title={
              <>
                Where I&apos;ve <Accent>shipped</Accent>
              </>
            }
          >
            Three companies, one thread: production software that people rely on
            every day.
          </SectionHeading>
        </Reveal>

        <ol
          ref={listRef}
          className="relative space-y-6 md:space-y-8 pl-8 md:pl-12"
        >
          {/* Timeline rail, drawn in as you scroll. */}
          <span
            className="absolute left-[7px] md:left-[15px] top-2 bottom-2 w-px bg-white/10"
            aria-hidden="true"
          />
          <motion.span
            style={reducedMotion ? undefined : { scaleY: lineScale }}
            className="absolute left-[7px] md:left-[15px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-emerald-300 via-accent to-transparent"
            aria-hidden="true"
          />
          {!reducedMotion && (
            <motion.span
              style={{ top: headTop, opacity: headOpacity }}
              className="absolute left-[7px] md:left-[15px] h-10 w-[3px] -translate-x-1/2 -translate-y-full rounded-full bg-gradient-to-b from-transparent via-emerald-300 to-white shadow-[0_0_18px_4px_rgba(52,211,153,0.55)]"
              aria-hidden="true"
            />
          )}
          {experience.map((job, i) => (
            <Reveal
              as="li"
              key={`${job.company}-${job.start}`}
              delay={i * 60}
              className="relative"
            >
              <span
                className="absolute -left-[33px] md:-left-[41px] top-8 grid h-4 w-4 place-items-center rounded-full bg-background ring-2 ring-accent shadow-[0_0_16px_rgba(16,185,129,0.8)]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              </span>
              <ScrollSlide from={90}>
                <article className="surface-card grid gap-4 p-5 md:grid-cols-[13rem_1fr] md:gap-8 md:p-8">
                  <header>
                    <h3 className="font-heading text-xl font-semibold text-foreground">
                      {job.company}
                    </h3>
                    <p className="mt-1 text-emerald-300 font-medium">
                      {job.role}
                    </p>
                    <p className="mt-2 font-mono text-xs text-muted-foreground">
                      <time>{job.start}</time> – <time>{job.end}</time>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      {job.location}
                    </p>
                  </header>
                  <div>
                    <ul className="space-y-2.5 text-[0.95rem] md:text-base text-muted-foreground leading-relaxed">
                      {job.highlights.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70"
                            aria-hidden="true"
                          />
                          <span>{emphasizeMetrics(item)}</span>
                        </li>
                      ))}
                    </ul>
                    <ul
                      className="mt-5 flex flex-wrap gap-2"
                      aria-label={`${job.company} tech stack`}
                    >
                      {job.stack.map((tech) => (
                        <li key={tech}>
                          <Badge
                            variant="outline"
                            className="rounded-full border-white/15 px-2.5 font-normal text-foreground/80"
                          >
                            {tech}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </ScrollSlide>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
