"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Accent, Reveal, SectionHeading } from "@/components/common";
import { BackdropWord, Counter, ScrollSlide } from "@/components/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { experience, turnStats } from "@/constants";

// Numbers like 47K+, $3.8M, 1.28M, ~$220, 91-table, 354 / 0.
const METRIC = String.raw`(?<![\w$])\$?\d+(?:[.,]\d+)*(?:[KM]\+?|\+)?(?:%|\/month)?(?![\w])`;

/** Wrap the numbers in the copy so recruiters' eyes land on them. */
function emphasizeMetrics(text: string) {
  const split = new RegExp(`(${METRIC})`, "g");
  const only = new RegExp(`^${METRIC}$`);
  return text.split(split).map((part, i) =>
    only.test(part) ? (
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

        <Reveal>
          <section aria-labelledby="turn-numbers-title" className="mb-10 md:mb-12">
            <h3
              id="turn-numbers-title"
              className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-emerald-300"
            >
              Turn by the numbers
            </h3>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md md:grid-cols-4">
              {turnStats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col-reverse bg-background/75 px-5 py-5"
                >
                  <dt className="mt-1.5 text-xs md:text-sm leading-snug text-muted-foreground">
                    {stat.label}
                  </dt>
                  <dd className="font-heading text-3xl md:text-4xl font-semibold tracking-tight text-gradient-accent">
                    <Counter value={stat.value} />
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-xs text-muted-foreground">
              Orders and sales are from Shopify; search figures are from Search Console.
            </p>
          </section>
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
