# Narai Sarson — Website

A brand website for **Narai Sarson**, a family-run pure mustard oil brand from Naraingarh, Haryana, India.

---

## Brand

**Name:** Narai Sarson (not Narai Sarso — correct spelling always ends in "n")  
**Tagline:** Pure. Healthy. Tasty.  
**Hero line:** *the mustard oil that makes your body feel loved.*  
**Origin line:** *From a seed to a flower to a seed again — only to serve you the purest mustard experience.*  
**Email:** narai.farms@gmail.com  
**Palette:** Forest `#243D2B` · Mustard `#D9A514` · Ivory `#FFF5DF` · Earth `#713D24`

### What we do NOT claim
- NOT cold-pressed — do not write this anywhere
- NOT certified organic — do not write this anywhere

---

## Family Story (source of truth)

- **Ranjit** — founding generation. Farmer's son, stayed in village, farmed mustard in Naraingarh. 4 AM starts. Shared oil with community. Everyone stored a barrel yearly.
- **Neeraj** (Ranjit's son) — raised on the oil. Married **Monika** (father: **Surjeet**, also a khaandani farmer).
- Neeraj and Monika moved to city. City oils smelled chemical, gave Neeraj weird burps, Monika couldn't use for hair/skin.
- **Monika** took charge — kept supply from home, shared with city community, everyone wanted more.
- **Narai born** from Monika's decision to bring it to the world. She is the founder and driver.
- **Name origin:** Naraingarh, Ambala district, Haryana — at the border of Haryana, Punjab and Himachal. "Narain" = Lord Vishnu.

---

## Pages

| File | Purpose |
|---|---|
| `index.html` | Landing page |
| `story.html` | "Know Us Better" — full story, Naraingarh, values, dadu video |
| `product.html` | Products — Black Sarson Oil & Yellow Sarson Oil, 500ml + 1L, process |
| `team.html` | Monika Walia founder page |
| `contact.html` | Single WhatsApp CTA + hours + email |
| `team.html` | Team |
| `404.html` | 404 |

---

## Assets

### Images (`assets/images/`)
| File | Used on |
|---|---|
| `founder.jpg` | team.html only |
| `farm2.jpg` | index.html farm visit section |
| `farmer-field-1.png` | index.html media grid |
| `farmer-field-2.png` | index.html media grid |
| `farm.jpg` | story.html field break image |
| `farmer-sitting.jpg` | story.html Naraingarh section |
| `field-1.png` | story.html Ranjit section |
| `field-2.png` | product.html Black Sarson seed |
| `field-3.png` | product.html Yellow Sarson seed |
| `field-4.png` | (available, unused — add when needed) |
| `black-sarson-bottle.png` | product.html Black Sarson product |
| `yellow-sarson-bottle.png` | product.html Yellow Sarson product |
| `black-sarson-seeds.png` | product.html Black Sarson seed section |
| `yellow-sarson-seeds.png` | product.html Yellow Sarson seed section |

### Videos (`assets/videos/`)
| File | Size | Used on |
|---|---|---|
| `farm1.mp4` | 9.3 MB | index.html media grid (portrait 9:16) |
| `mustard-farm.mp4` | 9.3 MB | index.html media grid (portrait 9:16) |
| `farmer-walking.mp4` | 5.2 MB | Available as fallback |
| `farm-view.mp4` | 41 MB | **GITIGNORED** — story.html dadu section (local only until hosted) |

**Source files** (Desktop/New folder/Website videos and photos):
- `farm1 (1).mp4` = the correct file for `farm1.mp4` (9.3 MB original — do NOT compress again)
- `musturd farm video (1).mp4` = the correct file for `mustard-farm.mp4` (9.3 MB original)
- `farm view on scooty.mp4` = the dadu video (41 MB, gitignored, needs CDN hosting)
- `farm1.mp4` (53 MB) and `musturd farm video.mp4` (40 MB) = originals, do NOT use these

---

## CSS Architecture

| File | Purpose |
|---|---|
| `css/styles.css` | Global: palette, typography, nav, footer, cards, buttons, grid |
| `css/home.css` | Landing page specific |
| `css/story.css` | Know Us Better page |
| `css/product.css` | Products page |
| `css/contact.css` | Contact page |
| `css/team.css` | Team page |
| `css/lightbox.css` | Click-to-expand for images/videos + mobile sizing fixes |
| `css/animations.css` | Page animations: float-in, scroll reveal, button pop, pulse icons |

**JS:** `js/nav.js` — hamburger, aria-current, IntersectionObserver reveals + list stagger  
**JS:** `js/lightbox.js` — click any `.expandable` to open fullscreen; click/Escape to close

---

## Content Placeholders (things still needed)

- **WhatsApp number** — replace `91XXXXXXXXXX` in `contact.html` and `index.html` scripts
- **Testimonials** — add real ones from Laila Paapi customers (Parul Sharma already in)
- **Dadu scooty video** — `farm view on scooty.mp4` is 41 MB; host on YouTube/Vimeo/CDN and embed in `story.html`
- **Team page** — add more team members when ready
- **Product prices** — add when ready
- **Naraingarh detail** — more context about the town for story.html

---

## Important Decisions Made

1. **No cold-pressed / organic claims** — the oil is neither. These words must never appear as a claim.
2. **Spelling: Narai Sarson** (with n) — not "Sarso". Check every file.
3. **No Hindi text in nav/logo** — removed `नराई सरसों` from the nav span after first version.
4. **Founder photo only on team page** — not on home page hero.
5. **Home hero = brand illustration** (SVG mustard field + bottle) — not a photo, keeps it clean.
6. **Portrait videos (9:16)** — farm1 and mustard-farm are 1080×1920 portrait. Use `aspect-ratio: 9/16` and `object-fit: cover` in CSS. Do NOT compress with `-vf scale=-2:720` as that breaks ratio for portrait. The `(1)` files are already correctly sized.
7. **Video compression** — only use the `(1)` versions from Desktop. The originals (53 MB, 40 MB) are too large. ffmpeg was installed via winget.
8. **Large video gitignore** — `farm-view.mp4` (scooty, 41 MB) is gitignored. All others in assets/videos are tracked.
9. **WhatsApp icon** — use a gradient SVG (green radial/linear gradient, rounded square). The flat green rectangle was wrong.
10. **Media per page** — each image/video appears once across the site. farm2 = farm visit; farmer-field-1/2 = home grid; farm.jpg = story; farmer-sitting = story Naraingarh; field-1..4 = story/product.
11. **Sizes** — 500 ml and 1 L only. Removed 5 L and 2 L.
12. **Contact** — single WhatsApp number, one pre-filled message. Address removed until ready.
13. **Nav label** — "Our Story" page is called "Know Us Better" in the nav.
14. **Autoplay videos** — all videos in grids use `autoplay muted loop playsinline`. The dadu video on story page also uses `autoplay muted controls`.

---

## Git Branch

Currently on `feature/update-website`. Push and merge when ready.

---

## Owner Commits Manually

Do not push or merge without being asked.
