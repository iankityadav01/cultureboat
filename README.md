# Cultre Boat — The Story Issue

Production Next.js App Router marketing website for **Cultre Boat** (New Delhi creative studio: brand strategy, design, PR, and social media, founded 2017).

## Tech Stack

- **Framework**: Next.js 16 (App Router, React Server Components by default, Cache Components)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 (`@theme inline` design tokens in `src/styles/globals.css`)
- **Animation**: Framer Motion (`motion`) with `useReducedMotion` support
- **Validation & Email**: Zod + Resend (`/api/contact`)
- **Icons & Fonts**: `lucide-react` + `next/font/google` (`Playfair Display`, `Inter`, `Space Mono`, `Fraunces`)

## Getting Started

1. **Install dependencies**:

   ```bash
   pnpm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and set values as needed:

   ```bash
   cp .env.example .env.local
   ```
   - `NEXT_PUBLIC_SITE_URL`: Canonical site URL (defaults to `https://cultreboat.com`)
   - `RESEND_API_KEY`: Optional Resend API key for live contact emails (if omitted, `/api/contact` logs safely and returns a demo success response)
   - `CONTACT_FROM_EMAIL`: Verified sender address for Resend
   - `CONTACT_TO_EMAIL`: Recipient inbox for studio enquiries

3. **Run the development server**:
   ```bash
   pnpm dev
   ```

## Scripts

| Command             | Description                      |
| ------------------- | -------------------------------- |
| `pnpm dev`          | Start Next.js development server |
| `pnpm build`        | Create production build          |
| `pnpm start`        | Serve production build           |
| `pnpm lint`         | Run ESLint across the repository |
| `pnpm typecheck`    | Run TypeScript (`tsc --noEmit`)  |
| `pnpm format`       | Format files with Prettier       |
| `pnpm format:check` | Check formatting with Prettier   |

## Folder Structure

```text
src/
  app/
    layout.tsx              Root layout, Google Fonts via next/font, global metadata, JSON-LD
    page.tsx                Home page (/)
    work/page.tsx           Work archive page (/work) with URL-synced filtering
    api/contact/route.ts    POST contact handler (Zod validation, honeypot, rate-limit stub, Resend)
    manifest.ts             Web app manifest
    robots.ts               robots.txt
    sitemap.ts              sitemap.xml
    opengraph-image.tsx     Dynamic 1200x630 Open Graph image
    icon.svg                Studio favicon
    apple-icon.tsx          180x180 Apple touch icon
    not-found.tsx           404 page
    error.tsx               Error boundary
    loading.tsx             Route loading skeleton
  components/
    layout/                 Header, MobileMenu, Footer, SkipLink
    sections/               Home & Work editorial sections
    ui/                     ArchImage, Badge, Button, Chip, Container, SectionHeading, WaveDivider
    motion/                 CountUp, HoverLift, Marquee, Parallax, Reveal, RotatingBadge, Stagger
    forms/                  ContactForm (Mad-Libs two-step validated form)
    seo/                    JsonLd script helper
  data/                     Typed editorial copy & 52-brand index (no long copy in JSX)
  lib/                      constants.ts, seo.ts, utils.ts, validators.ts
  styles/                   globals.css (Tailwind v4 @theme tokens & utilities)
  types/                    Shared TypeScript interfaces
public/
  images/                   Local optimised photography & labelled placeholder plates
```

## Editing Content (`/src/data`)

All copy, client rosters, disciplines, and metadata live in typed files under `src/data/`:

- `src/data/site.ts` — Hero copy, manifesto, home stats, testimonial (`placeholder: true`), social links, studio address
- `src/data/nav.ts` — Header/footer links (includes `TODO` notes for future dedicated `/services` and `/about` routes)
- `src/data/services.ts` — 6 editorial disciplines (`01 — 06`) and preview image paths
- `src/data/process.ts` — 4-stop voyage steps
- `src/data/clients.ts` — Marquee client names
- `src/data/work.ts` — Featured home cases, spotlight case-study spreads (`placeholder: true`), and all 52 brands (`Brand[]`)

## Swapping Images (`/public/images`)

All imagery is loaded locally through `next/image` from `public/images/`. To replace generated/placeholder plates with real studio photography, overwrite the matching `.jpg` files in `public/images/` (keeping similar aspect ratios) or update the `src`/`image` paths in `src/data/site.ts`, `src/data/services.ts`, and `src/data/work.ts`.

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com) (Framework Preset: **Next.js**).
3. Add environment variables (`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`) in Project Settings → Environment Variables.
4. Deploy — Vercel automatically runs `pnpm build` and serves optimised AVIF/WebP images via Next.js Image Optimization.
