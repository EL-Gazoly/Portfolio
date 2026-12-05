"use client";

import { motion } from "framer-motion";
import { Accent, Reveal, SectionHeading } from "@/components/common";
import { TiltCard } from "@/components/motion";
import { skillCategories } from "@/constants";

const allSkills = skillCategories.flatMap((c) => c.skills);

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="section bg-gradient-to-b from-card/30 to-background"
    >
      <div className="container mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            id="skills-title"
            eyebrow="Skills"
            title={
              <>
                The stack I work in <Accent>every day</Accent>
              </>
            }
          >
            TypeScript across the stack, React/Next.js on the front end, Node.js
            and GraphQL/REST behind it, and PostgreSQL, MongoDB, or Convex
            underneath.
          </SectionHeading>
        </Reveal>

        {/* Infinite marquee of the full stack — decorative duplicate of the list below. */}
        <div
          className="relative -mx-5 mb-12 overflow-hidden py-2 md:mx-0 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
          aria-hidden="true"
        >
          <div className="marquee flex w-max gap-3">
            {[...allSkills, ...allSkills].map((skill, i) => (
              <span
                key={i}
                className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-sm text-foreground/70"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map(({ title, icon: Icon, skills }, i) => (
            <Reveal as="li" key={title} delay={(i % 3) * 80}>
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
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
