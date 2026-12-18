"use client";

import { Gauge, Workflow, Bot, Search } from "lucide-react";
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
    title: "Production scale you can measure",
    body: "Kept turnnow.me stable through 47K+ orders, $3.8M in sales and a 300-order, $28K peak day (Redis, CDN), and migrated a 91-table production system to Convex with zero downtime, cutting hosting from ~$220 to $25/mo.",
  },
  {
    icon: Workflow,
    title: "End-to-end ownership",
    body: "Sole engineer on Turn Portal: one internal app for sales, ops and HR, used by 70 staff and replacing 100 tools and spreadsheets, with role-based access control (20 roles, 170 routes) and a no-code form and dashboard builder.",
  },
  {
    icon: Bot,
    title: "AI in production",
    body: "Built an AI data-analyst chatbot that streams answers and charts from uploaded spreadsheets, and shipped AI image generation with mask-based editing, where users paint the area to change.",
  },
  {
    icon: Search,
    title: "Search and storefront results",
    body: "Made turn.me readable to crawlers and AI search (crawler check 198 passed / 127 failed → 354 / 0), and built Shopify order tracking that cut “where is my order” tickets by 60%.",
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
                I&apos;m a senior full-stack engineer with{" "}
                <strong className="font-semibold text-foreground">
                  5 years
                </strong>{" "}
                of experience shipping production web apps end to end, as the
                sole engineer or sole front-end engineer in my last three
                roles.
              </p>
              <p>
                Right now I&apos;m at{" "}
                <span className="text-foreground">Turn</span>, where I built
                Turn Portal, the internal app for sales, ops and HR, and keep
                the turnnow.me storefront stable at scale. Before that I
                shipped AI features at Corporatica and a VR classroom suite at
                Bright Vision Tech.
              </p>
              <p>
                I work remotely with a US team: written specs, PR reviews, and
                async collaboration across time zones.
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
