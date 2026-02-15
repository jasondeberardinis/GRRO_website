# GRRO Website

The official website for GRRO — a growth agency building modern, interconnected growth systems.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** — fast dev server and build tool
- **Framer Motion** — scroll-driven animations and transitions
- **Tailwind CSS** (CDN)
- **Lucide React** — icons

## Getting Started

**Prerequisites:** Node.js

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the dev server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:5173](http://localhost:5173)

## Project Structure

```
├── App.tsx                    # Main app layout and section ordering
├── index.html                 # Entry HTML with Tailwind CDN and fonts
├── index.tsx                  # React root mount
├── components/
│   ├── Header.tsx             # Fixed nav bar with mobile menu
│   ├── Hero.tsx               # Split hero (text + video) with scroll parallax
│   ├── ServiceParallax.tsx    # Apple-style scroll sections for services
│   ├── Mission.tsx            # Scroll-driven word-by-word reveal
│   ├── CaseStudies.tsx        # Dark card grid with client metrics
│   ├── Process.tsx            # Timeline with confetti on completion
│   ├── ContentCarousel.tsx    # Infinite blog post carousel
│   ├── MissionTeam.tsx        # Manifesto + founder cards with scroll animations
│   ├── FinalCTA.tsx           # "Ready to GRRO?" void/portal reveal CTA
│   └── Footer.tsx             # Minimal footer with socials and email opt-in
├── pages/
│   ├── BlogIndex.tsx          # Blog listing page
│   └── BlogPost.tsx           # Individual blog post renderer
├── public/
│   ├── bg-waves.png           # Wavy line texture for FinalCTA background
│   ├── logos/                 # Client logo assets
│   └── team/                  # Founder headshot images (placeholder)
└── vite.config.ts             # Vite configuration
```

## Sections (in order)

1. **Hero** — "Traditional Agencies Are Dead..." with word-by-word entrance animations, scroll parallax, subheader ("We Build Modern Growth Systems That Speak With Each Other"), client logo marquee, and CTA button
2. **Service Parallax** — Four full-screen service cards (Performance Creatives, AI Search Optimization, Sync Dashboard, Custom Solutions) with Apple-style scroll animations (pull-up, slide-right variants)
3. **Mission** — "We Are The GRROWTH Agency Of The Future..." with scroll-driven word-by-word fade-in and "See Why" prompt
4. **Case Studies** — Six dark cards showcasing client metrics (reach, revenue, leads) with staggered whileInView animations
5. **Process** — Four-phase timeline with scroll-driven progress bar and confetti on completion
6. **Content Carousel** — Infinite-scroll blog post marquee with hover pause
7. **Mission & Team** — Scroll-pinned dark section: manifesto text ("Growth Is Engineered Not Guessed") reveals with clipPath wipe, then three founder cards (Jason, Jake, Anish) fly in from different directions with rotation/blur/scale. "Growth, Engineered By Us" tagline above cards.
8. **Final CTA** — Scroll-pinned void/portal reveal: a pulsing orange dot on dark background expands via clipPath circle to reveal a wavy-textured light background with an orange gradient card containing "Ready to GRRO?", subtext, and Calendly booking button. Mobile: static orange gradient rounded card.
9. **Footer** — Minimal dark footer with services list, social links (Instagram, TikTok, X, LinkedIn), email opt-in, and contact info (hello@grro.com)

## Fonts

- **Anton** — Display/heading font (`font-display` class)
- **Inter** — Body/UI font (default)

## Brand Colors

- **Orange** — `#FF6B35` (primary accent)
- **Dark** — `slate-900` / `slate-950` (dark sections)
- **Light** — `#f2f2f2` (page background)

## Polish Details

- **Text selection** — Orange (`#FF6B35`) highlight with white text site-wide
- **Logo marquee** — Pauses on hover (Hero section)
- **Card shadows** — White glow on CaseStudies and MissionTeam cards

## Build

```bash
npm run build
```

Output goes to `dist/`.
