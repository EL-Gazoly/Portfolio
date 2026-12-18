"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { useInView } from "framer-motion";
import { FileText, Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Accent, Reveal, SectionHeading } from "@/components/common";
import {
  BackdropWord,
  Parallax,
  ParallaxGlow,
  ParallaxShapes,
  ScrollTilt,
} from "@/components/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useContactForm } from "@/hooks/useContactForm";
import { profile } from "@/constants";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Adham El-Gazoly",
    href: profile.linkedin,
    external: true,
  },
  {
    icon: Github,
    label: "GitHub",
    value: `@${profile.githubHandle}`,
    href: profile.github,
    external: true,
  },
];

const ContactGlobe = dynamic(() => import("@/components/3d/ContactGlobe"), {
  ssr: false,
  loading: () => null,
});

const fieldClass =
  "h-11 rounded-xl border-white/15 bg-background/60 focus-visible:border-accent focus-visible:ring-accent/40";

export function ContactSection() {
  const { formData, updateField, submitForm, isSubmitting } = useContactForm();
  const globeRef = useRef<HTMLDivElement>(null);
  const globeInView = useInView(globeRef, { margin: "100px" });
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section relative overflow-hidden bg-gradient-to-br from-background via-accent/5 to-emerald-500/5"
    >
      <BackdropWord text="Let's talk" className="top-6 md:top-10" />
      <ParallaxGlow className="-right-40 top-1/4 h-[34rem] w-[34rem]" />
      <ParallaxShapes seed={6} className="hidden md:block" />
      <div className="container relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              id="contact-title"
              eyebrow="Contact"
              title={
                <>
                  Hiring for a full-stack or <Accent>frontend</Accent> role?
                </>
              }
              className="mb-6"
            >
              I&apos;m open to roles focused on performance and scalability.
              Send a note with the role and team — email is the fastest way to
              reach me.
            </SectionHeading>

            <Parallax offset={-40} minWidth={1024} className="h-auto">
              <div
                ref={globeRef}
                className="relative mx-auto my-2 aspect-square w-full max-w-[300px] md:max-w-[340px] lg:mx-0"
              >
                <div
                  className="absolute inset-[12%] rounded-full bg-accent/15 blur-3xl"
                  aria-hidden="true"
                />
                {globeInView || reducedMotion ? (
                  <ContactGlobe
                    active={globeInView}
                    reducedMotion={reducedMotion}
                  />
                ) : null}
                <p className="absolute bottom-1 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-background/70 px-3 py-1 font-mono text-xs text-muted-foreground backdrop-blur-md">
                  <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
                  Based in Cairo · working remotely
                </p>
              </div>
            </Parallax>
          </Reveal>

          <Reveal delay={80} className="space-y-6">
            <ul className="grid gap-3 sm:grid-cols-2">
              {channels.map(
                ({ icon: Icon, label, value, href, external }, i) => (
                  <li
                    key={label}
                    className={i === 0 ? "sm:col-span-2" : undefined}
                  >
                    <ScrollTilt angle={18}>
                      <a
                        href={href}
                        {...(external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="surface-card flex items-center gap-3 p-3.5 hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm text-muted-foreground">
                            {label}
                          </span>
                          <span className="block truncate text-sm font-medium text-foreground">
                            {value}
                          </span>
                        </span>
                        {external && (
                          <span className="sr-only">(opens in a new tab)</span>
                        )}
                      </a>
                    </ScrollTilt>
                  </li>
                ),
              )}
            </ul>

            <ScrollTilt angle={12} className="h-auto">
              <form
                onSubmit={submitForm}
                noValidate
                className="surface-card space-y-5 p-5 md:p-8"
                aria-labelledby="contact-form-title"
              >
                <h3
                  id="contact-form-title"
                  className="font-heading text-xl font-semibold text-foreground"
                >
                  Send a message
                </h3>
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">Name</Label>
                    <Input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      required
                      className={fieldClass}
                      value={formData.name}
                      onChange={(e) => updateField("name", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-email">Email</Label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      className={fieldClass}
                      value={formData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-subject">
                    Subject{" "}
                    <span className="font-normal text-muted-foreground">
                      (optional)
                    </span>
                  </Label>
                  <Input
                    id="contact-subject"
                    name="subject"
                    placeholder="e.g. Senior Frontend Engineer at Acme"
                    className={fieldClass}
                    value={formData.subject}
                    onChange={(e) => updateField("subject", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="The role, the team, and anything I should know."
                    className="min-h-[130px] resize-y rounded-xl border-white/15 bg-background/60 focus-visible:border-accent focus-visible:ring-accent/40"
                    value={formData.message}
                    onChange={(e) => updateField("message", e.target.value)}
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="btn-shine h-12 w-full bg-accent text-base font-semibold text-black shadow-[0_10px_30px_-12px_rgba(16,185,129,0.5)] hover:bg-emerald-400"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {isSubmitting ? "Sending…" : "Send message"}
                </Button>
              </form>
            </ScrollTilt>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-11 w-full border-white/15 bg-white/[0.03] hover:bg-accent/10 hover:text-foreground hover:border-accent sm:w-auto"
            >
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                View CV (PDF)
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
