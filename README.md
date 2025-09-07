# Adham ElGazoly — Developer Portfolio

A modern, production‑grade personal portfolio built with Next.js 15, React 19, and Tailwind CSS 4. It showcases projects, skills, and contact workflows with polished UI, 3D visuals, strong performance, and SEO best practices.

## Tech Stack

- **Framework**: Next.js 15 (App Router), React 19
- **Styling**: Tailwind CSS 4, tailwind-merge, clsx, Geist font
- **UI**: Radix UI Primitives + custom components (buttons, dialogs, forms, etc.)
- **3D & Visuals**: three.js, @react-three/fiber, @react-three/drei, animated particles/stars
- **Forms & Validation**: react-hook-form, zod (resolvers)
- **Charts/Visualization**: recharts
- **Notifications**: Novu
- **Tooling**: TypeScript 5, PostCSS 8

## Features

- **Polished sections**: Hero, About, Projects, Skills, and Contact
- **3D hero scene** with animated objects, particle field, and starfield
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
# Novu
NEXT_PUBLIC_NOVU_SECRET_KEY=your_novu_api_key
```

Notes:

- Novu is used by the contact API workflow. Ensure the secret exists and that the configured workflow and subscriber IDs match your Novu project.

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
  3d/                       # three.js R3F scene: AnimatedSphere, ParticleField, CodeMatrix
  layout/                   # Navigation, Footer
  sections/                 # Hero, About, Projects, Skills, Contact
  ui/                       # Reusable UI primitives (Radix-based)
constants/                  # Projects, skills, and navigation config
hooks/                      # UI/UX hooks (mouse/scroll/loading etc.)
lib/
  novu.ts                   # Novu client trigger
  novu-server.ts            # Server helper (used by API route)
public/                     # Static assets, cover images, icons, resume
styles/                     # Global styles
```

## Key Implementation Details

- **Section streaming**: `app/page.tsx` lazy-loads each section with `next/dynamic` and wraps in `<Suspense>` for better interactivity.
- **SEO**: `app/layout.tsx` exports `metadata` and injects explicit OG/Twitter tags and a `Person` JSON‑LD schema; canonical/manifest/icons included.
- **3D Scene**: `HeroSection` composes R3F scene elements (lights, stars, animated mesh, HUD text) with camera controls and performance-friendly defaults.
- **Contact API**: `app/api/contact/route.ts` validates payload and triggers Novu notification (`lib/novu-server.ts` / `lib/novu.ts`).
- **Configuration‑as‑data**: `constants/projects.ts`, `constants/skills.tsx`, and `constants/navigation.ts` drive sections via JSON‑like definitions.

## Customization

- Update personal metadata in `app/layout.tsx` (title, description, social, JSON‑LD).
- Replace images in `public/` (cover, icons, project thumbnails).
- Edit `constants/projects.ts` and `constants/skills.tsx` to reflect your portfolio.
- Tweak 3D scene behavior inside `components/sections/HeroSection.tsx` and `components/3d/*`.

## Deployment

- Optimized for Vercel. Typical flow:

```bash
# Build locally
npm run build
# Push to GitHub and import the repo in Vercel
```

Ensure `NEXT_PUBLIC_NOVU_SECRET_KEY` is configured in Vercel Project Settings → Environment Variables.

## Scripts

- **dev**: start local dev server
- **build**: production build
- **start**: start production server
- **lint**: run Next.js/TypeScript lint

## Security & Privacy

- No analytics by default. Add your preferred provider if needed.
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
