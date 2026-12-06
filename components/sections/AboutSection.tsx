"use client";

import { Gauge, Workflow, Radio, Users } from "lucide-react";
import { Accent, Reveal, SectionHeading } from "@/components/common";
import {
  Parallax,
  ParallaxGlow,
  ParallaxShapes,
  ScrollTilt,
  TiltCard,
} from "@/components/motion";

const strengths = [
  {
    icon: Gauge,
    title: "Performance you can measure",
    body: "Optimized Next.js storefronts for 30% faster loads and a 20% SEO gain; a UI rebuild at Corporatica made the site 25% faster and lifted conversion 15%.",
  },
  {
    icon: Workflow,
    title: "End-to-end ownership",
    body: "Built Turn's ticketing system from database to UI — team chat, in-app and email notifications, @mentions, and drag-and-drop task management.",
  },
  {
    icon: Radio,
    title: "Real-time systems at scale",
    body: "Shipped live streaming, recording, and real-time collaboration for a VR classroom app, and scaled infrastructure from individual states to nationwide across the US.",
  },
  {
    icon: Users,
    title: "Raises the team around me",
    body: "Trained junior developers and led open-source workshops. Refactoring legacy systems at Turn cut bug-resolution time by 40%.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section overflow-hidden bg-gradient-to-b from-card/40 to-background"
    >
      <div
        className="bg-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <ParallaxGlow className="-right-40 top-[10%] h-[30rem] w-[30rem]" />
      <ParallaxShapes seed={1} className="hidden md:block" />
      <div className="container relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              id="about-title"
              eyebrow="About"
              title={
                <>
                  Full-stack, with a bias for <Accent>speed</Accent> and
                  reliability
                </>
              }
              className="mb-6 md:mb-8"
            />
            <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed text-pretty">
              <p>
                I&apos;m a full-stack developer with{" "}
                <strong className="font-semibold text-foreground">
                  4+ years
                </strong>{" "}
                of experience building web apps in TypeScript, React/Next.js,
                Node.js, PostgreSQL, and MongoDB — plus Convex, Metabase, AWS,
                and Docker when the job calls for them.
              </p>
              <p>
                Right now I&apos;m at{" "}
                <span className="text-foreground">Turn</span>, where I build the
                internal tools the company runs on and the storefront customers
                shop from. Before that I shipped AI features at Corporatica and
                real-time VR classroom software at Bright Vision Tech.
              </p>
              <p>
                I&apos;m looking for a{" "}
                <span className="text-foreground">
                  full-stack or frontend role focused on performance and
                  scalability
                </span>
                .
              </p>
            </div>
          </Reveal>

          <ul
            className="grid gap-4 sm:grid-cols-2"
            aria-label="What I bring to a team"
          >
            {strengths.map(({ icon: Icon, title, body }, i) => (
              <Reveal as="li" key={title} delay={i * 90}>
                {/* Staggered columns: the right one drifts at its own depth. */}
                <Parallax offset={i % 2 ? 50 : 0} minWidth={640}>
                  <ScrollTilt angle={22}>
                    <TiltCard>
                      <div className="surface-card h-full p-5 md:p-6">
                        <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent/25 to-emerald-900/30 ring-1 ring-accent/30">
                          <Icon
                            className="h-5 w-5 text-emerald-300"
                            aria-hidden="true"
                          />
                        </span>
                        <h3 className="mt-5 font-heading text-lg font-semibold tracking-tight text-foreground">
                          {title}
                        </h3>
                        <p className="mt-2 text-sm md:text-[0.95rem] text-muted-foreground leading-relaxed">
                          {body}
                        </p>
                      </div>
                    </TiltCard>
                  </ScrollTilt>
                </Parallax>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
