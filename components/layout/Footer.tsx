"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/constants";
import { scrollToTop } from "@/utils";

const socials = [
  { icon: Github, href: profile.github, label: "GitHub" },
  { icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-card/40">
      <div className="container mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 md:flex-row md:justify-between md:px-8">
        <div className="text-center md:text-left">
          <p className="font-heading text-lg font-semibold text-foreground">
            {profile.name}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {profile.role} · {profile.location}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> ·
            Built with Next.js and Three.js
          </p>
        </div>

        <div className="flex items-center gap-2">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith("mailto:")
                ? {}
                : { target: "_blank", rel: "noopener noreferrer" })}
              aria-label={label}
              className="grid h-10 w-10 place-items-center rounded-md border border-white/10 text-foreground/80 transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </a>
          ))}
          <button
            type="button"
            onClick={scrollToTop}
            className="ml-2 inline-flex h-10 items-center gap-1.5 rounded-md border border-white/10 px-3 text-sm text-foreground/80 transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}
