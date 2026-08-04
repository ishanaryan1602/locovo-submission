# Locovo — Early Access Landing Page

A single-page marketing site for Locovo, an at-home wellness marketplace. Built with Next.js (App Router), React, TypeScript, and Tailwind CSS v4.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts: `npm run build` (production build), `npm start` (serve the build), `npm run lint`.

## How it's put together

- **`app/page.tsx`** composes the whole page by stacking section components in order (hero → services → how it works → why Locovo → safety → launch cities → wellness professionals → FAQ → coming soon → footer).
- **`components/custom/`** — one folder per section/UI piece, each exporting from `index.tsx`. Shared, repeated bits (section eyebrow/heading/subtext, CTA buttons, cards) are factored into their own components and reused across sections.
- **`components/constants.ts`** — all copy and per-section data (services, FAQ items, cities, etc.) lives here as typed arrays, kept separate from markup.
- **`components/ui/`** — shadcn-generated primitives (not all currently used; kept for future UI work).
- **Navbar** (`components/custom/navbar`) is a client component: nav links scroll page section-by-section (`IntersectionObserver`) and highlight the active link in the brand green; it also collapses into a hamburger menu below the `lg` breakpoint.

## Notes

- Fully responsive (mobile / tablet / desktop) — desktop is the source-of-truth design; smaller breakpoints add stacking, padding, and typography adjustments on top of it.
- No backend — the early-access and provider forms are UI only (no submit handler wired up yet).
