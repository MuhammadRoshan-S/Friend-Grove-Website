---
name: design-taste-frontend
description: High-craft anti-slop frontend design skill inspired by Leonxlnx/taste-skill. Enforces disciplined editorial typography, asymmetric layouts, restrained physical motion, strict color systems, real product media, and a pre-flight visual check gate.
---

# Design Taste — Frontend Engineering Skill (`taste-skill`)

## 1. Three Dials Baseline (Friend Grove Launch Calibration)
- `DESIGN_VARIANCE`: **8 / 10** — Asymmetric editorial splits, stark ivory/obsidian contrast interludes, hairline architectural rails; zero generic symmetrical 3-column card soup.
- `MOTION_INTENSITY`: **6 / 10** — Tactile hover lifts (`-1.5px` / `165ms` in, `115ms` out), subtle image framing zoom (`1.022x`), scroll-triggered `.reveal` entrances, real 24-frame 3D sprite scrubbing, full `prefers-reduced-motion` fallback.
- `VISUAL_DENSITY`: **4 / 10** — Generous museum-grade negative space, one primary story per viewport screen, equal outer alignment rails.

## 2. Pre-Code Design Read
> **Stack:** React 19 + Vite 6 + TypeScript + `lucide-react` (zero backend).
> **Page kind:** Product launch & interactive PWA demo website for Friend Grove.
> **Audience:** Close-knit mobile users, investors, and partners evaluating the Friend Grove PWA.
> **Vibe language:** Quiet horological dark-editorial luxury — matte obsidian-charcoal ground, antique 18K brushed-brass accent, warm bone-ivory contrast interlude, botanical shadow.
> **Design system:** Custom Friend Grove Sanctuary Editorial (`src/styles/theme.css`).

## 3. Core Anti-Slop Rules
1. **Typography Discipline:**
   - Strictly ban `Inter`, `Roboto`, `Arial`, `Helvetica`, and `Open Sans`.
   - Pair `Plus Jakarta Sans` (tight display tracking `-0.048em`, condensed leading `0.94`) with `Cormorant Garamond` italic serif accents and `JetBrains Mono` strictly for technical specs.
   - Keep hero display headlines short and editorial (4–7 punchy words).
2. **Layout Discipline:**
   - Never open with a generic centered pill badge + purple gradient heading + stacked SaaS box. Open with an asymmetric split pairing concise typography directly against the real mastered 9×16 product film.
   - Maintain equal left/right outer content edges down the vertical rhythm of the page.
   - Use real product UI screenshots, 3D renders, and interactive hardware demos instead of placeholder boxes or generic icon cards.
3. **Color Discipline:**
   - Single dominant accent: Antique Brushed Brass (`#D6B15E` / `#ECD086`).
   - Restrained secondary state: Quiet Forest Emerald (`#52B07A`) strictly for verified/encrypted/deliverable states.
   - Never inject uncalibrated rainbow or purple AI-slop gradients.
4. **Motion Discipline:**
   - Restraint over carnival. Interactive cards lift cleanly (`1.5px–2px`), buttons press down on active click, and hover-out transitions finish faster than hover-in (`115ms` vs `165ms`).
   - Always honor `@media (prefers-reduced-motion: reduce)`.

## 4. Pre-Flight Check Gate
Before shipping any edit, run `npm run build` and visually inspect both desktop (`1440×900`) and mobile (`390×844`) renders to confirm:
- [ ] Hero fills initial viewport cleanly with zero horizontal overflow and zero awkward vertical clipping.
- [ ] Left/right grid rails align cleanly across every section.
- [ ] All media (promo video, poster, 10 app screens, 3D lantern sprite, 3 preset gift photos) decode cleanly with zero broken links.
- [ ] All interactive controls (cinema player, chapter jumps, sanctuary explorer, interactive PIN-code lookup, draggable 3D lantern, PWA install modal) function cleanly with zero backend dependency.
