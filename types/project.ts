export interface ProjectLink {
  label: string;
  href: string;
  kind: "live" | "code";
}

export interface Project {
  title: string;
  /** Employer or "Personal project" — shown as a small eyebrow label. */
  context: string;
  /** One-sentence summary of what was built. */
  description: string;
  /** Outcome bullets, taken from the CV. */
  highlights?: string[];
  technologies: string[];
  image: string;
  featured: boolean;
  links?: ProjectLink[];
}
