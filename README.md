# Ward 12 Community Editorial — Next.js

Bilingual (**English** & **বাংলা**) documentary-editorial civic storytelling website for **Nusrat Jahan** (Fictional Demo Profile, Ward 12, Dhaka), converted from the original static HTML prototype into an optimized, scalable, fully responsive Next.js 15 App Router application.

## Highlights

- **Next.js 15 App Router + React 19 + TypeScript (strict):** Server-Component-first architecture with static generation (`SSG`) for both `/en` and `/bn`.
- **Ward 12 Design System (Tailwind CSS v4 `@theme`):** Warm cream (`#F7F5EF`), beige (`#E9E4D8`), forest green (`#245B45`), and WCAG AA charcoal/olive ink tokens with zero drop shadows and zero `backdrop-blur`.
- **Self-Hosted Bilingual Typography (`next/font/google`):** `Instrument Sans`, `Plus Jakarta Sans`, and `Noto Sans Bengali` with Bangla line-height and fallback cascade rules.
- **Local Optimized Photography (`next/image`):** Curated documentary photos in `public/images/` served with AVIF/WebP, intrinsic aspect ratios (zero CLS), blur placeholders, and `priority` + `fetchPriority="high"` on the hero LCP image.
- **Modern Accessible Interactions:** Native `<dialog>` Photo Journal lightbox (`closedby="any"` + Safari pointer fallback + top-layer scroll containment + keyboard navigation), Participation-to-Contact topic prefill, and post-interaction Zod-validated Listening Desk form backed by a Next.js Server Action stub.

## Getting Started

```bash
pnpm install
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) (automatically routes to `/en` or saved `WARD12_LOCALE` preference).

## Scripts

- `pnpm dev` — Start development server with Turbopack
- `pnpm build` — Build optimized production bundle (SSG `/en` and `/bn`)
- `pnpm start` — Run production server
- `pnpm lint` — Run ESLint (`next/core-web-vitals`, `next/typescript`)
- `pnpm typecheck` — Run TypeScript strict check (`tsc --noEmit`)

## Project Structure

- `src/app/[locale]/` — Localized App Router layout, landing page, metadata, and `not-found`
- `src/app/actions/` — Server Action stub (`contact.ts`) ready for email/DB integration
- `src/components/ui/` — Reusable design-system primitives (`Container`, `Button`, `SectionHeader`, `EditorialImage`, `LightboxDialog`)
- `src/components/layout/` — Sticky header, mobile drawer, language switcher, skip link, demo bar, footer
- `src/components/sections/` — Landing page editorial bands (Hero, Story, Mission/Vision, Community Work, Stories, Vision, Governance, Photo Journal, Participation & Contact)
- `src/i18n/` — Strongly typed `en` and `bn` dictionaries with 100% key parity
- `src/data/` — Static media manifest (`media.ts`) and navigation anchors
- `docs/reference-html/` — Archived original HTML files and design specification
