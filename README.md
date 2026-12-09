# F3 Minds: Minds That Move Brands

Premium agency website for **F3 Minds**: digital marketing, branding, website and app development, AI solutions and AI creative production.

**Stack:** Next.js 16 (App Router, TypeScript) · Framer Motion · Lenis smooth scroll · React Three Fiber (hero sculpture)

## Design system

| Token | Value |
|---|---|
| Deep black | `#090909` |
| Charcoal | `#151515` |
| Electric orange | `#FF5A1F` |
| Golden yellow | `#FFC928` |
| Warm white | `#F5F2EB` |
| Display / body | Space Grotesk / Manrope |

All tokens live at the top of `app/globals.css`.

## Homepage

1. **Hero**: interactive 3D sculpture (molten core, metal rings and rising blades) that follows the mouse and transforms as you scroll, ending in a warm-white wipe. Lighter on small or low-power devices; a static CSS version for reduced motion or no WebGL.
2. **Our Thinking**: oversized typography that slides apart; paragraph lights up as you read.
3. **Services**: six chapters, each with its own animated visual (radar, brand mark, site build, neural network, devices, film frames) and a sticky index.
4. **Our Difference**: scroll-driven growth ecosystem; each differentiator connects to the core.
5. **Process**: horizontal five-stage journey with an active stage.
6. **Selected Work**: editorial rows with clip reveals and parallax.
7. **Engagement models** comparison, **Industries** selector, **FAQ** accordion (with FAQ structured data).
8. **Final CTA**: kinetic letters that react to the cursor.

Inner pages: `/services`, `/services/[slug]`, `/work`, `/work/[slug]`, `/about`, `/contact`.

## Content

Everything editable is in `lib/data.ts`: services, differentiators, process, engagement models, industries, FAQs and projects.

- Website project images: if `public/assets/work/<slug>.jpg` exists it is used; otherwise a live screenshot is fetched from WordPress mShots. Add your own screenshots for best quality.
- Design projects use their Behance covers.

## Run

```bash
npm install
npm run dev
```

Deploys on Vercel with no extra settings.
