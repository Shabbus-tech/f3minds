# F3 Minds: interactive agency website

A multi-page, scroll-driven site for **F3 Minds**, built in the style of Higgsfield-powered product sites. Higgsfield videos play as you scroll, big type sits behind the hero object, and visitors can drop "ingredients" into their growth mix.

**Stack:** Next.js 16 (App Router, TypeScript) · Framer Motion · Lenis smooth scroll · React Three Fiber (3D placeholders)

## Pages

| Route | What's interactive |
|---|---|
| `/` | 16k-particle WebGL hero with bloom (particles fly in and assemble F3 MINDS, scatter from the cursor, click for a shockwave, morph into a sphere and galaxy on scroll), "THINK BIGGER" fly-through, scroll-lit manifesto, stacking service cards, draggable 3D ring of projects, cursor image-trail finale |
| `/services`, `/services/[slug]` | Animated accordion, per-service pages |
| `/work`, `/work/[slug]` | Animated category filter, case studies with clip-path parallax |
| `/studio` | Higgsfield prompt playground (demo or live), pipeline |
| `/about` | Scroll-lit manifesto text, values |
| `/contact` | Three-step enquiry; picks up the mix from the home page |

Site-wide: preloader, page-transition curtain, custom cursor, magnetic buttons, full-screen menu, scroll-velocity marquees.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy on Vercel

Import the repo in Vercel. It detects Next.js, so no settings are needed. Set the env vars from `.env.example` only if you want live generation on `/studio`.

## Higgsfield visuals

All media lives in `public/assets/hf/`. The full list of files, prompts and video motions is in **[HIGGSFIELD_ASSETS.md](HIGGSFIELD_ASSETS.md)**. Until a file exists, its slot shows a 3D object, an animated fallback or a branded gradient, so the site works at every stage.

Scroll-scrubbed videos need a keyframe on every frame:

```bash
ffmpeg -i raw.mp4 -c:v libx264 -g 1 -crf 22 -an -movflags +faststart public/assets/hf/reveal.mp4
```

## Edit content

- Services, projects and studio prompts: `lib/data.ts`. Websites come from the Lovable portfolio, design work from [Behance](https://www.behance.net/ferozshaik665e) (covers load from Behance).
- Website screenshots: drop a screenshot at `public/assets/work/<slug>.jpg` (e.g. `stackyon.jpg`) and it replaces the browser-frame placeholder.
- Enquiry inbox: `CONTACT_EMAIL` in `lib/data.ts` (contact@f3minds.com).
- Colours and type: variables at the top of `app/globals.css`.
