# Higgsfield asset brief: F3 Minds website

Every file goes in `public/assets/hf/`. The site already points at these names, and it shows 3D or gradient placeholders until each file exists.

Look across all assets: dark forest-green studio (#06100b to #12301f), cream (#f2e8cf) and electric lime (#c6ff3d) accents, moody cinematic lighting, premium product-commercial quality, **no text or logos in any image**.

## STEP 1: Images

| # | File | Size | Prompt / instruction |
|---|------|------|----------------------|
| 1 | `hero-object.png` | 1:1 | A sculpted glass human brain with three glowing lime-green neural filaments inside, standing on a small dark plinth, centred, studio product shot on plain dark green background, soft rim light. Then **Remove Background** (transparent PNG). |
| 2 | `reveal-start.jpg` | 16:9 | Same glass brain (1) centred in a dark green studio, almost hidden by thick drifting white smoke. |
| 3 | `reveal-end.jpg` | 16:9 | Edit of 2: smoke cleared, brain fully visible and glowing, change nothing else. |
| 4 | `pour-start.jpg` | 16:9 | A glowing glass bottle of liquid lime-green light tilting above an empty tall crystal glass, dark green studio, centred. |
| 5 | `vessel-base.png` | 3:4 | Empty tall crystal glass, front view, dark green background, then Remove Background. |
| 6 | `vessel-strategy.png` | 3:4 | Edit of 5: glass one quarter full of cream liquid with tiny gold flecks. Remove Background. |
| 7 | `vessel-video.png` | 3:4 | Edit of 6: half full, a glowing lime layer added above the cream. Remove Background. |
| 8 | `vessel-social.png` | 3:4 | Edit of 7: three quarters full, a pink layer added. Remove Background. |
| 9 | `vessel-ads.png` | 3:4 | Edit of 8: full, a sky-blue fizzy layer on top with bubbles. Remove Background. |
| 10 | `ing-strategy.png` | 4:3 | Brass katori bowl holding a small cream chess knight. Remove Background. |
| 11 | `ing-video.png` | 4:3 | Brass katori bowl holding a tiny glowing lime film reel. Remove Background. |
| 12 | `ing-social.png` | 4:3 | Brass katori bowl holding pink glossy heart-shaped candies. Remove Background. |
| 13 | `ing-ads.png` | 4:3 | Brass katori bowl holding a small sky-blue dartboard target with a dart. Remove Background. |
| 14 | `studio.jpg` | 9:16 | Sleek sneaker floating mid-air, lime and violet rim light, particles, dark green background. |
| 15 | `work-1.jpg` | 9:16 | High-fashion editorial, model in bold spring streetwear, coral and purple grade. |
| 16 | `work-2.jpg` | 4:3 | Sparkling drink can splashing in clear water, cyan backlight, dark navy. |
| 17 | `work-3.jpg` | 4:3 | Athlete mid-sprint on a dark track, lime light trails, motion blur. |
| 18 | `work-4.jpg` | 16:9 | Luxury modern villa at golden hour, infinity pool, orange and magenta sky. |
| 19 | `work-5.jpg` | 4:3 | Minimal skincare bottle on a lavender stone pedestal, water droplets. |
| 20–25 | `service-<slug>.jpg` | 4:5 | One mood image per service: brand-strategy, ai-video-ads, social-media, performance-marketing, content-production, web-experiences. |

## STEP 2: Videos (scroll-scrubbed)

| # | File | From | Motion |
|---|------|------|--------|
| V1 | `reveal.mp4` | 2 → 3 | Smoke slowly clears to reveal the glowing brain, camera static, 5 s. |
| V2 | `pour.mp4` | 4 | The bottle pours glowing lime liquid into the glass until it is full, bubbles rise, camera static, 6 s. |
| V3 | `loop.mp4` | 14 | Static loop: sneaker slowly rotates, particles drift, 5 s, 9:16. |

## STEP 3: Prepare videos for scrubbing

Scroll-scrubbed video needs a keyframe on every frame:

```bash
ffmpeg -i reveal_raw.mp4 -c:v libx264 -g 1 -crf 22 -an -movflags +faststart public/assets/hf/reveal.mp4
```
