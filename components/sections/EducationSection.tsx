"use client";

import { GraduationCap, Trophy } from "lucide-react";
import { Accent, Reveal, SectionHeading } from "@/components/common";
import {
  BackdropWord,
  ParallaxGlow,
  ParallaxShapes,
  ScrollTilt,
} from "@/components/motion";
import { education, recognition } from "@/constants";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="section overflow-x-clip"
    >
      <BackdropWord text="Background" className="top-6 md:top-10" />
      <ParallaxGlow className="-left-40 top-1/3 h-[28rem] w-[28rem]" />
      <ParallaxShapes seed={5} className="hidden md:block" />
      <div className="container relative mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            id="education-title"
            eyebrow="Background"
            title={
              <>
                Education &amp; <Accent>recognition</Accent>
              </>
            }
          />
        </Reveal>

        <div className="grid gap-4 md:grid-cols-[1fr_1.4fr]">
          <ScrollTilt angle={20}>
            <Reveal className="surface-card h-full p-5 md:p-7">
              <GraduationCap
                className="h-6 w-6 text-accent"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-heading text-xl font-semibold text-foreground">
                {education.degree}
              </h3>
              <p className="mt-1 text-emerald-300">{education.school}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {education.years}
              </p>
            </Reveal>
          </ScrollTilt>

          <ScrollTilt angle={20}>
            <Reveal delay={80} className="surface-card h-full p-5 md:p-7">
              <Trophy className="h-6 w-6 text-accent" aria-hidden="true" />
              <dl className="mt-4 divide-y divide-white/10">
                {recognition.map((item) => (
                  <div
                    key={item.title}
                    className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[11rem_1fr] sm:gap-4"
                  >
                    <dt className="font-medium text-foreground">
                      {item.title}
                    </dt>
                    <dd className="text-muted-foreground">{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </ScrollTilt>
        </div>
      </div>
    </section>
  );
}
