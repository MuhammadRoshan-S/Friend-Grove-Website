# Friend Grove — Promotional & PWA Download Website (React + Vite + TypeScript)

A zero-backend, frontend-only promotional website for **Friend Grove**, crafted with scroll-driven cinema choreography, high-resolution 3D studio renders, and the **GitHub `taste-skill`** editorial design system inside a clean **React 19 + Vite 6 + TypeScript** app.

---

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default `http://localhost:5174`).

### Build for Production (Static Frontend Only)

```bash
npm run build
```

This builds a ready-to-host static bundle inside `dist/` that deploys cleanly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages** with zero backend required.

---

## Easy Management Guide

All copy, links, film chapters, 3D spaces, gift presets, and install instructions live in **one file**:

- **[`src/config/siteConfig.ts`](src/config/siteConfig.ts)** — Update `SITE_CONFIG.pwaUrl` to point every **Download App / Open Friend Grove** button to your live deployed Friend Grove PWA URL.

### Project Structure

```text
friend grove website/
├── .agent/skills/design-taste-frontend/SKILL.md   # GitHub taste-skill design guide
├── public/assets/
│   ├── video/friend-grove-promo.mp4               # Mastered 1080×1920 60fps launch film
│   └── img/                                       # 1080p studio 3D renders, bloom video, lantern, gift photos
├── src/
│   ├── config/siteConfig.ts                       # Single source of truth for URLs & content
│   ├── hooks/                                     # useReveal.ts, usePwaInstall.ts
│   ├── styles/theme.css                           # Scroll-choreographed editorial design system
│   └── components/
│       ├── Navbar.tsx
│       ├── HeroMonolith.tsx                       # Act I: 3D Brass Wreath studio opening
│       ├── ScrollCinemaReveal.tsx                 # Act II: Scroll-pinned dashed reticle film player
│       ├── StudioArtifactShowcase.tsx             # Act III: 5 studio 3D spaces (zero low-res screenshots)
│       ├── ManifestoBand.tsx                      # Act IV: Bone-ivory sanctuary break & stat cards
│       ├── InteractiveLabSection.tsx              # Act V: Curated gifting + 3D Heritage Lantern
│       ├── GiftingSandbox.tsx
│       ├── LanternTurntable.tsx
│       ├── PrivacyLedgerSection.tsx               # Act VI: Privacy architecture + brass medallion emblem
│       ├── PwaInstallSection.tsx                  # Act VII: iPhone / Android / Desktop install hub
│       ├── Footer.tsx
│       └── Modals.tsx
└── vercel.json
```
