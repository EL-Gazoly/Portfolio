import { profile } from "@/constants";

/** Canonical origin. Override with NEXT_PUBLIC_SITE_URL for previews. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.adhamelgazoly.com"
).replace(/\/$/, "");

export const SITE_NAME = "Adham El-Gazoly";

// Titles stay under ~60 characters and descriptions under ~160 so search
// results show them in full.
export const SITE_TITLE = "Adham El-Gazoly | Senior Full-Stack Engineer";
export const SITE_DESCRIPTION =
  "Senior full-stack engineer with 5 years shipping production web apps in TypeScript, Next.js, Node.js and Shopify. Sole engineer on Turn Portal. Remote, Cairo.";

export const OG_IMAGE = {
  url: `${SITE_URL}/og-cover.png`,
  width: 1200,
  height: 630,
  alt: "Adham El-Gazoly — Senior Full-Stack Engineer portfolio",
};

const PERSON_ID = `${SITE_URL}/#person`;
const SITE_ID = `${SITE_URL}/#website`;

/**
 * Structured data for the home page: a Person, the WebSite, and the
 * ProfilePage that ties them together. Every fact is on the page and in the CV.
 */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE_NAME,
      alternateName: "Adham ElGazoly",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/icon/android-chrome-512x512.png`,
      jobTitle: profile.role,
      description: SITE_DESCRIPTION,
      email: `mailto:${profile.email}`,
      worksFor: { "@type": "Organization", name: "Turn" },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Ain Shams University",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cairo",
        addressCountry: "EG",
      },
      knowsLanguage: "English",
      sameAs: [profile.github, profile.linkedin],
      knowsAbout: [
        "TypeScript",
        "JavaScript",
        "Python",
        "React",
        "Next.js",
        "Node.js",
        "NestJS",
        "GraphQL",
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "Convex",
        "Shopify",
        "AWS",
        "Docker",
        "LLM applications",
        "Web performance",
        "Technical SEO",
      ],
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: `${SITE_URL}/`,
      name: SITE_TITLE,
      isPartOf: { "@id": SITE_ID },
      about: { "@id": PERSON_ID },
      mainEntity: { "@id": PERSON_ID },
      inLanguage: "en",
    },
  ],
};
