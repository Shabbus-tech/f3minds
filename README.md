# F3 Minds — Marketing Agency Website

A fast, static, single-page website for **F3 Minds**, an AI-powered marketing agency. No build step: open `index.html` or host the folder anywhere (GitHub Pages, Netlify, Vercel).

## Structure

```
index.html              page markup (hero, services, work, AI studio, process, contact)
css/style.css           styles, animations, responsive layout
js/main.js              nav, scroll reveals, contact form (set CONTACT_EMAIL here)
assets/generated/       visuals generated with Higgsfield
scripts/prompts.json    prompts for every image on the site
scripts/generate_assets.py  pulls images from the Higgsfield API
```

## Visuals with Higgsfield

Every image slot shows a branded gradient until its Higgsfield file exists, so the site looks finished either way.

**Images (API):**

```bash
pip install higgsfield-client requests
export HF_KEY="key-id:key-secret"     # create at https://cloud.higgsfield.ai
python scripts/generate_assets.py
```

This writes `hero.jpg`, `studio.jpg` and `work-1.jpg` … `work-5.jpg` into `assets/generated/`. Edit `scripts/prompts.json` to change the look.

**Videos:** in the Higgsfield app, turn `hero.jpg` and `studio.jpg` into image-to-video clips (a slow camera push works well), then save them as:

- `assets/generated/hero.mp4` (16:9, background of the hero)
- `assets/generated/studio.mp4` (9:16, plays inside the phone mockup)

Keep them short (5–8 s) and under ~5 MB so the page stays fast.

## Publish on GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / root.
