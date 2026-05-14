# CO+I — Website (Unofficial Demo)

A futuristic, Apple-caliber marketing website for **Microsoft CO+I**
(Cloud Operations + Innovation), the team that designs, builds, and runs
Microsoft's global cloud infrastructure.

> **Disclaimer:** This is an unofficial fan/learning project. It is **not**
> affiliated with, endorsed by, or representative of Microsoft Corporation
> or its CO+I organization. All numbers, regions, quotes, and roles are
> illustrative placeholders.

## What's inside

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4** with a custom dark "Liquid Glass" design system
- **Framer Motion** for scroll-driven animations and physics
- **Lenis** for buttery-smooth inertia scrolling
- **lucide-react** for icons

### "Wow" features

- **Cursor shadow** — soft glowing blob trails the cursor with spring physics
- **Magnetic buttons** — gently attract the cursor when nearby
- **3D tilt cards** with cursor-tracked spotlight highlights
- **Scroll-pinned storytelling** sections (apple.com style)
- **Infinite-scroll** in 4 ways: marquees, IntersectionObserver feed,
  draggable region carousel, and long pinned sections
- **Animated mesh gradients** + aurora backdrops
- **SplitTextReveal** kinetic word-by-word headings
- **Number odometers** that animate when scrolled into view
- **Glass-morphism** with backdrop-blur, specular borders, and inner glows
- Fully respects `prefers-reduced-motion: reduce`

## Pages

| Route             | Highlights |
|-------------------|------------|
| `/`               | Hero, capability marquee, stats, BentoGrid, scroll-pinned story, infinite feed |
| `/about`          | Mission/vision, three pillars, scroll-revealed timeline |
| `/datacenters`    | Global stats, animated tabbed regions, pinned "inside a datacenter" section, draggable carousel |
| `/sustainability` | Aurora hero, 4 pillars, stat odometers, innovations grid, gradient closing quote |
| `/careers`        | Why CO+I, BentoGrid teams, animated open roles, CTA |
| `/contact`        | Glass form with floating labels + success morph, offices grid |

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Command          | What it does |
|------------------|--------------|
| `npm run dev`    | Start the dev server (Turbopack) |
| `npm run build`  | Production build |
| `npm run start`  | Run the production build |
| `npm run lint`   | Run ESLint |

## Project structure

```
src/
├── app/                  # App Router routes
│   ├── (each page)/page.tsx
│   ├── layout.tsx        # Providers, header, footer
│   ├── globals.css       # Tailwind v4 theme + glass utilities
│   ├── loading.tsx       # Shimmer skeleton
│   └── not-found.tsx     # Themed 404
├── components/
│   ├── effects/          # Cursor shadow, smooth scroll, mesh gradient, marquee, etc.
│   ├── ui/               # Hero, TiltCard, MagneticButton, GlassCard, etc.
│   ├── layout/           # SiteHeader, SiteFooter
│   └── sections/         # Page-level client components (RegionExplorer, ContactForm)
└── lib/
    ├── content.ts        # All placeholder copy and data
    └── utils.ts          # `cn()` helper
```

## License & credits

This demo project uses no Microsoft logos, wordmarks, or proprietary content.
Icons by [Lucide](https://lucide.dev). Smooth scrolling by
[Lenis](https://lenis.darkroom.engineering). Animations by
[Framer Motion](https://www.framer.com/motion/).
