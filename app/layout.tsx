import type React from "react";
import type { Metadata, Viewport } from "next";
import { Sora, DM_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import AEFav from "@/public/icon/favicon.ico";
import AEFav16 from "@/public/icon/favicon-16x16.png";
import AEFav32 from "@/public/icon/favicon-32x32.png";

// Display face for headings; DM Sans for body; Instrument Serif italic for
// accent words; JetBrains Mono for small technical labels.
const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sora",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  style: ["italic"],
  variable: "--font-instrument",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  variable: "--font-jetbrains",
});

const SITE_TITLE =
  "Adham El-Gazoly | Full-Stack Developer (TypeScript, React/Next.js, Node.js)";
const SITE_DESCRIPTION =
  "Full-stack developer with 4+ years building fast, scalable web apps in TypeScript, React/Next.js, Node.js, PostgreSQL and MongoDB. Shipped 30% faster storefront loads, a 20% SEO gain and 40% faster bug resolution. Open to full-stack and frontend roles.";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: SITE_TITLE,
  description:
    SITE_DESCRIPTION,
  keywords: [
    "Adham El-Gazoly",
    "Adham ElGazoly",
    "Full Stack Developer",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "Web Development",
    "Frontend Developer",
    "Backend Developer",
    "Portfolio",
    "Cairo Developer",
    "Egypt Developer",
    "PostgreSQL",
    "MongoDB",
    "Convex",
    "Remote Developer",
  ],
  authors: [{ name: "Adham El-Gazoly", url: "https://www.adhamelgazoly.com" }],
  creator: "Adham El-Gazoly",
  publisher: "Adham El-Gazoly",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://www.adhamelgazoly.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_TITLE,
    description:
      SITE_DESCRIPTION,
    url: "https://www.adhamelgazoly.com/",
    siteName: "Adham El-Gazoly",
    images: [
      {
        url: "https://www.adhamelgazoly.com/cover.jpg",
        width: 1200,
        height: 630,
        alt: "Adham El-Gazoly — Full-Stack Developer portfolio",
      },
    ],
    locale: "en_US", // underscore for OG/WhatsApp
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description:
      SITE_DESCRIPTION,
    images: ["https://www.adhamelgazoly.com/cover.jpg"],
    creator: "@elgazoly_m",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: AEFav16.src, sizes: "16x16", type: "image/png" },
      { url: AEFav32.src, sizes: "32x32", type: "image/png" },
    ],
    shortcut: AEFav.src,
    apple: [
      {
        url: AEFav32.src,
        sizes: "180x180",
        type: "image/png",
      },
    ],
    other: [
      {
        rel: "icon",
        url: AEFav.src,
        type: "image/x-icon",
      },
    ],
  },
  manifest: "/site.webmanifest",
  verification: {},
  category: "technology",
  classification: "Portfolio",
  referrer: "origin-when-cross-origin",
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${dmSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      style={{ overflowX: "hidden" }}
    >
      <head>
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Favicon fallback */}
        <link rel="icon" type="image/x-icon" href="/icon/favicon.ico" />

        {/* Web App Manifest */}
        <link rel="manifest" href="/site.webmanifest" />

        {/* --- Explicit OG/Twitter tags for WhatsApp --- */}
        <meta
          property="og:title"
          content={SITE_TITLE}
        />
        <meta
          property="og:description"
          content={SITE_DESCRIPTION}
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.adhamelgazoly.com/" />
        <meta property="og:site_name" content="Adham El-Gazoly" />
        <meta property="og:locale" content="en_US" />

        {/* Image – JPEG, absolute HTTPS */}
        <meta
          property="og:image"
          content="https://www.adhamelgazoly.com/cover.jpg"
        />
        <meta
          property="og:image:secure_url"
          content="https://www.adhamelgazoly.com/cover.jpg"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="Adham El-Gazoly — Full-Stack Developer portfolio"
        />
        <meta property="og:image:type" content="image/jpeg" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content={SITE_TITLE}
        />
        <meta
          name="twitter:description"
          content={SITE_DESCRIPTION}
        />
        <meta
          name="twitter:image"
          content="https://www.adhamelgazoly.com/cover.jpg"
        />
        <meta name="twitter:creator" content="@elgazoly_m" />

        {/* PWA/Apple */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Adham El-Gazoly" />

        {/* Additional SEO meta */}
        <meta name="geo.region" content="EG-C" />
        <meta name="geo.placename" content="Cairo" />
        <meta name="geo.position" content="30.0444;31.2357" />
        <meta name="ICBM" content="30.0444, 31.2357" />

        {/* Language alternative */}
        <link
          rel="alternate"
          hrefLang="en"
          href="https://www.adhamelgazoly.com/"
        />

        {/* Structured Data - JSON-LD */}
        <script
          type="application/ld+json"
          // Keep in sync with OG/twitter above
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Adham El-Gazoly",
              alternateName: "Adham ElGazoly",
              url: "https://www.adhamelgazoly.com/",
              jobTitle: "Full-Stack Developer",
              description: SITE_DESCRIPTION,
              worksFor: { "@type": "Organization", name: "Turn" },
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Ain Shams University",
              },
              address: {
                "@type": "PostalAddress",
                addressLocality: "Cairo",
                addressCountry: "Egypt",
              },
              email: "elgazoly11@gmail.com",
              sameAs: [
                "https://github.com/EL-Gazoly",
                "https://www.linkedin.com/in/adham-elgazoly-075385190/",
              ],
              knowsAbout: [
                "TypeScript",
                "React",
                "Next.js",
                "Node.js",
                "GraphQL",
                "PostgreSQL",
                "MongoDB",
                "Convex",
                "AWS",
                "Docker",
                "Web performance",
                "Real-time systems",
              ],
              image: "https://www.adhamelgazoly.com/cover.jpg",
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <Toaster position="bottom-center" />
      </body>
    </html>
  );
}
