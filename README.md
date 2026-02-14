# GRRO Website

The official website for GRRO — a growth agency building interconnected growth systems.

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
├── index.html                 # Entry HTML with Tailwind CDN and marquee CSS
├── index.tsx                  # React root mount
├── components/
│   ├── Header.tsx             # Fixed nav bar with mobile menu
│   ├── Hero.tsx               # Split hero (text + video) with scroll parallax
│   ├── ServiceParallax.tsx    # Apple-style scroll sections for services
│   ├── Mission.tsx            # Scroll-driven word-by-word reveal
│   ├── WorkGrid.tsx           # Portfolio/work showcase grid
│   ├── Newsletter.tsx         # Email signup section
│   ├── Podcast.tsx            # Podcast section
│   └── Footer.tsx             # Site footer
├── public/
│   └── logos/                 # Client logo assets
└── vite.config.ts             # Vite configuration
```

## Sections

1. **Hero** — "Traditional Agencies Are Dead..." with word-by-word entrance animations, scroll parallax (text splits left, video splits right with fade/blur), client logo marquee, and CTA button
2. **Service Parallax** — Four full-screen service cards (Performance Creatives, AI Search Optimization, Sync Dashboard, Custom Solutions) with Apple-style scroll animations (pull-up, slide-right, zoom-out variants)
3. **Mission** — "We Are The GRROTH Agency Of The Future..." with scroll-driven word-by-word fade-in and "See Why" prompt
4. **Work Grid** — Portfolio showcase
5. **Newsletter** — Email signup
6. **Podcast** — Podcast content

## Build

```bash
npm run build
```

Output goes to `dist/`.
