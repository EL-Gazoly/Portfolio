"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useInView } from "framer-motion";
import { MousePointer2 } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Accent, Reveal, SectionHeading } from "@/components/common";
import {
  BackdropWord,
  Parallax,
  ParallaxGlow,
  ParallaxShapes,
  ScrollTilt,
  TiltCard,
} from "@/components/motion";
import { skillCategories } from "@/constants";

const SkillSphere = dynamic(() => import("@/components/3d/SkillSphere"), {
  ssr: false,
  loading: () => null,
});

const sphereSkills = skillCategories.flatMap((c) =>
  c.skills.map((text) => ({ text })),
);

export function SkillsSection() {
  const sphereRef = useRef<HTMLDivElement>(null);
  const sphereInView = useInView(sphereRef, { margin: "150px" });
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="section overflow-x-clip bg-gradient-to-b from-card/30 to-background"
    >
      <BackdropWord text="The stack" className="top-6 md:top-10" />
      <ParallaxGlow
        className="-left-48 top-[40%] h-[32rem] w-[32rem]"
        offset={140}
      />
      <ParallaxShapes seed={4} className="hidden md:block" />
      <div className="container relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-10 grid items-center gap-6 lg:mb-14 lg:grid-cols-[1fr_1.05fr]">
          <Reveal>
            <SectionHeading
              className="mb-0 md:mb-0"
              id="skills-title"
              eyebrow="Skills"
              title={
                <>
                  The stack I work in <Accent>every day</Accent>
                </>
              }
            >
              TypeScript across the stack, React/Next.js on the front end,
              Node.js and GraphQL/REST behind it, and PostgreSQL, MongoDB, or
              Convex underneath.
            </SectionHeading>
          </Reveal>

          <Reveal delay={100}>
            {/* The globe floats at its own depth beside the heading. */}
            <Parallax offset={-50} minWidth={1024}>
              <div
                ref={sphereRef}
                className="relative mx-auto aspect-square w-full max-w-[460px]"
              >
                <div
                  className="pointer-events-none absolute inset-[18%] rounded-full bg-accent/15 blur-3xl"
                  aria-hidden="true"
                />
                {sphereInView || reducedMotion ? (
                  <SkillSphere
                    skills={sphereSkills}
                    active={sphereInView}
                    reducedMotion={reducedMotion}
                  />
                ) : null}
                <p className="pointer-events-none absolute bottom-0 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-background/70 px-3 py-1 font-mono text-xs text-muted-foreground backdrop-blur-md">
                  <MousePointer2
                    className="h-3 w-3 text-accent"
                    aria-hidden="true"
                  />
                  Drag to spin · hover a skill
                </p>
              </div>
            </Parallax>
          </Reveal>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map(({ title, icon: Icon, skills }, i) => (
            <Reveal as="li" key={title} delay={(i % 3) * 80}>
              {/* Three columns, three depths. */}
              <Parallax offset={[0, 45, 90][i % 3]} minWidth={1024}>
                <ScrollTilt angle={22}>
                  <TiltCard maxTilt={4}>
                    <div className="surface-card h-full p-5 md:p-6">
                      <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-accent/25 to-emerald-900/30 text-emerald-300 ring-1 ring-accent/30">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="font-heading text-lg font-semibold text-foreground">
                          {title}
                        </h3>
                      </div>
                      <motion.ul
                        className="mt-5 flex flex-wrap gap-2"
                        aria-label={`${title} skills`}
                        initial="hidden"
                        whileInView="shown"
                        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                        variants={{
                          shown: {
                            transition: {
                              staggerChildren: 0.04,
                              delayChildren: 0.15,
                            },
                          },
                        }}
                      >
                        {skills.map((skill) => (
                          <motion.li
                            key={skill}
                            variants={{
                              hidden: { opacity: 0, scale: 0.85, y: 6 },
                              shown: { opacity: 1, scale: 1, y: 0 },
                            }}
                            whileHover={{ y: -2 }}
                            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-foreground/85 transition-colors hover:border-accent/50 hover:text-emerald-200"
                          >
                            {skill}
                          </motion.li>
                        ))}
                      </motion.ul>
                    </div>
                  </TiltCard>
                </ScrollTilt>
              </Parallax>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
