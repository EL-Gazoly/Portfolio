import { Navigation, Footer } from "@/components/layout";
import { MotionProvider, ScrollProgress } from "@/components/motion";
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
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </MotionProvider>
  );
}
