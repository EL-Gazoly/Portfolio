# Adham ElGazoly — Developer Portfolio

A modern, production‑grade personal portfolio built with Next.js 15, React 19, and Tailwind CSS 4. It showcases projects, skills, and contact workflows with polished UI, 3D visuals, strong performance, and SEO best practices.

## Tech Stack

- **Framework**: Next.js 15 (App Router), React 19
- **Styling**: Tailwind CSS 4, tailwind-merge, clsx; Sora, DM Sans, Instrument Serif and JetBrains Mono via `next/font/google`
- **UI**: Radix UI Primitives + custom components (buttons, dialogs, forms, etc.)
- **3D & Visuals**: three.js, @react-three/fiber, @react-three/drei, framer-motion
- **Forms & Validation**: react-hook-form, zod (resolvers)
- **Charts/Visualization**: recharts
- **Notifications**: Novu
- **Analytics**: Vercel Web Analytics
- **Tooling**: TypeScript 5, PostCSS 8

## Features

- **Polished sections**: Hero, About, Experience, Projects, Skills, Education, and Contact
- **3D hero scene**: a shader energy core, orbit rings, a node network, particles and stars, with floating `</>` and coffee-cup fragments
- **Dynamic imports with Suspense** per section for faster TTI
- **SEO & Social sharing**: rich `metadata`, explicit OG/Twitter tags, JSON‑LD schema
- **Responsive & accessible** components using Radix primitives
- **Contact workflow** wired to Novu for notifications
- **Theming** and dark/light color scheme support

## Getting Started

### Prerequisites

- Node.js 18+ (recommended 20+)
- pnpm, yarn, or npm

### Installation

```bash
# Clone
git clone https://github.com/EL-Gazoly/developer-portfolio.git
cd developer-portfolio

# Install deps (choose one)
pnpm install
yarn install
npm install
```

### Environment Variables

Create a `.env.local` in the project root:

```bash
# Novu (server-only: read by the contact API route, never sent to the browser)
NOVU_SECRET_KEY=your_novu_api_key
```

Notes:

- Novu is used by the contact API workflow. Do not prefix the key with `NEXT_PUBLIC_`: Next.js inlines those variables into the client bundle. Ensure the secret exists and that the configured workflow and subscriber IDs match your Novu project.

### Development

```bash
npm run dev
# or: pnpm dev / yarn dev
```

App runs on `http://localhost:3000`.

### Build & Run

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Project Structure

```
app/
  api/contact/route.ts      # Contact form endpoint (Novu trigger)
  layout.tsx                # Root layout, SEO metadata, JSON-LD
  page.tsx                  # Home: dynamic sections + Suspense boundaries
components/
  3d/                       # three.js R3F scenes: HeroScene, EnergyCore, CodeMatrix, NetworkField, SkillSphere, ContactGlobe…
  common/                   # Shared pieces (Reveal, SectionHeading)
  layout/                   # Navigation, Footer
  motion/                   # Scroll/pointer motion helpers (Parallax, WordReveal, TiltCard…)
  sections/                 # Hero, About, Experience, Projects, Skills, Education, Contact
  ui/                       # Reusable UI primitives (Radix-based)
constants/                  # Profile, experience, projects, skills, education, navigation
hooks/                      # UI/UX hooks (mouse/scroll/loading etc.)
lib/
  novu-server.ts            # Novu trigger, server-only (used by the API route)
  utils.ts                  # cn() class-name helper
public/                     # Static assets, cover images, icons, resume
styles/                     # Global styles
```

## Key Implementation Details

- **Section streaming**: `app/page.tsx` lazy-loads each section with `next/dynamic` and wraps in `<Suspense>` for better interactivity.
- **SEO**: `app/layout.tsx` exports `metadata` and injects explicit OG/Twitter tags and a `Person` JSON‑LD schema; canonical/manifest/icons included.
- **3D Scene**: `HeroSection` loads `components/3d/HeroScene` client-only with `next/dynamic`. The scene pauses rendering when scrolled out of view, renders a single frame under reduced motion, and follows the pointer for parallax.
- **Contact API**: `app/api/contact/route.ts` validates payload and triggers a Novu notification through `lib/novu-server.ts`.
- **Configuration‑as‑data**: `constants/profile.ts`, `constants/projects.ts`, `constants/skills.ts`, `constants/experience.ts` and `constants/navigation.ts` drive sections via JSON‑like definitions.

## Customization

- Update personal metadata in `app/layout.tsx` (title, description, social, JSON‑LD).
- Replace images in `public/` (cover, icons, project thumbnails).
- Edit the files in `constants/` to reflect your portfolio.
- Tweak 3D scene behavior inside `components/sections/HeroSection.tsx` and `components/3d/*`.

## Deployment

- Optimized for Vercel. Typical flow:

```bash
# Build locally
npm run build
# Push to GitHub and import the repo in Vercel
```

Ensure `NOVU_SECRET_KEY` is configured in Vercel Project Settings → Environment Variables.

## Scripts

- **dev**: start local dev server
- **build**: production build
- **start**: start production server
- **lint**: run Next.js/TypeScript lint

## Security & Privacy

- Page views are collected with Vercel Web Analytics. Enable it for this project in the Vercel dashboard (Analytics) so production traffic is recorded.
- Do not commit secrets; keep them in `.env.local` and CI/CD environment settings.

## Roadmap Ideas

- Project detail pages with MDX or CMS
- Image optimization pipeline and blur placeholders
- i18n support
- More granular accessibility audits

## License

Copyright © 2025 Adham ElGazoly. All rights reserved.

## Contact

- Portfolio: `https://www.adhamelgazoly.com`
- Email: `elgazoly11@gmail.com`
- LinkedIn: `https://www.linkedin.com/in/adham-elgazoly-075385190/`
- GitHub: `https://github.com/EL-Gazoly`
