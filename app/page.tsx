import { Suspense } from "react";
import { Navigation, Footer } from "@/components/layout";
import {
  MotionProvider,
  ScrollProgress,
  VelocityMarquee,
} from "@/components/motion";
import {
  HeroSection,
  AboutSection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection,
  EducationSection,
  ContactSection,
} from "@/components/sections";

// Sections are server-rendered directly; only the hero's WebGL scene is
// split out (see HeroSection), so there is no spinner flash or layout shift.
// Each section sits in its own <Suspense> boundary so React hydrates them one
// at a time and yields in between: the browser can paint the server HTML
// right away instead of waiting for the whole page to hydrate in one block.
// (No fallbacks: the boundaries never suspend; they only split hydration.)
export default function HomePage() {
  return (
    <MotionProvider>
      <ScrollProgress />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-black"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense>
          <HeroSection />
        </Suspense>
        <Suspense>
          <AboutSection />
        </Suspense>
        <Suspense>
          <ExperienceSection />
        </Suspense>
        <Suspense>
          <VelocityMarquee
            rows={[
              [
                "TypeScript",
                "React",
                "Next.js",
                "Node.js",
                "GraphQL",
                "PostgreSQL",
                "MongoDB",
              ],
              [
                "Internal tools",
                "Storefronts",
                "Real-time apps",
                "APIs",
                "Dashboards",
              ],
            ]}
          />
        </Suspense>
        <Suspense>
          <ProjectsSection />
        </Suspense>
        <Suspense>
          <SkillsSection />
        </Suspense>
        <Suspense>
          <EducationSection />
        </Suspense>
        <Suspense>
          <ContactSection />
        </Suspense>
      </main>
      <Suspense>
        <Footer />
      </Suspense>
    </MotionProvider>
  );
}
