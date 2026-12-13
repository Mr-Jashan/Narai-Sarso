# Narai Sarso — Website

A brand website for **Narai Sarso**, a family-run pure mustard oil brand from Naraingarh, Haryana, India.

---

## Brand Overview

**Narai Sarso** sells pure mustard oil made the traditional way — pressed slowly in a ghani, one ingredient, no blending. The brand is built on a real multi-generation family story and the idea that the mustard oil available in Indian cities is a pale shadow of what people grew up with on farms.

**What we do NOT claim:** The oil is not cold-pressed and not certified organic. Neither claim should ever appear on the website.

**Tagline:** Pure. Healthy. Fresh.

**Hero line:** *the mustard oil your body remembers.*

**Origin line:** *From a seed to a flower to a seed again — only to serve you the purest mustard experience.*

---

## The Family Story

- **Ranjit** — the founding generation, a farmer's son who stayed in his village, farmed mustard (and wheat, rice, sugarcane) in Naraingarh, Haryana. Up at 4 AM every day. Pressed brilliant golden mustard oil every winter and shared it with the whole community. Everyone stored a barrel for the year.
- **Neeraj** (Ranjit's son) — raised on the oil. Married **Monika**, whose father **Surjeet** also had the same farm-to-plate mustard tradition.
- Neeraj and Monika moved to the city. The oils available there smelled of chemicals, upset their stomachs, gave Neeraj weird burps, and Monika could no longer use them on her hair and skin.
- Their parents kept supplying them from home. They shared with city neighbours; everyone wanted more.
- **Narai was born** to bring this oil to people everywhere.

**Name origin:** Narai comes from **Naraingarh**, the town in Ambala district, Haryana, where the family's fields have been for generations.

---

## Pages

| File | Purpose |
|---|---|
| `index.html` | Landing page — hero, why Narai, poem, process, uses, fields media, testimonials, team teaser, contact CTA |
| `story.html` | Our Story — full narrative (Ranjit → Neeraj & Monika → Narai), Naraingarh section, video message placeholder |
| `product.html` | Product page — Narai Pure Mustard Oil, 500 ml and 1 L, health benefits, uses, testimonials |
| `contact.html` | Contact — three WhatsApp CTAs (order / bulk / hello), hours |
| `team.html` | Team page |
| `404.html` | 404 error page |

---

## Sizes Sold

- **500 ml**
- **1 L**

(Larger sizes like 2 L and 5 L have been removed from the current site. Add them back when available.)

---

## Content Placeholders (things still needed)

- **WhatsApp number** — replace `91XXXXXXXXXX` in `contact.html`'s inline script (one place).
- **Testimonials** — real customer quotes needed; placeholder quotes are in `index.html` and `product.html`. Get from Laila Paapi customers.
- **Field photos and videos** — real images from Naraingarh fields to replace the `.media-slot` placeholders in `index.html`.
- **Team page** — real team bios and photos.
- **Dadu video** — a video message from the family elder for `story.html`.
- **Product photo** — real bottle photography to replace the SVG bottle illustration in `product.html`.
- **Prices** — add to `product.html` when ready.
- **Phone number** — appears in footer across all pages.
- **Naraingarh detail** — more context about the town and its mustard farming history for `story.html`.
- **Lab / nutrition details** — exact nutritional facts from lab report for `product.html` benefits list.
- **Shelf life wording** — add to product benefits once confirmed.

---

## Design

**Palette:** Warm creams (`#fdf8ef`, `#f5edda`), mustard yellows (`#d4a017`, `#a87d0f`), earthy browns (`#3e2a1a`, `#6b4a2c`), near-black ink (`#221408`).

**Fonts:** Playfair Display (headings, italic for poem/quotes) + Source Sans 3 (body). Loaded from Google Fonts.

**CSS files:**
- `css/styles.css` — global design system (variables, layout, nav, footer, cards, buttons, grid, animations)
- `css/home.css` — landing page styles (hero, poem section, process steps, media grid, etc.)
- `css/story.css` — Our Story page styles
- `css/product.css` — Product page styles
- `css/contact.css` — Contact page styles (WhatsApp cards)
- `css/team.css` — Team page styles

**JS:** `js/nav.js` — hamburger nav, IntersectionObserver scroll reveals.

---

## Decisions Made

- No "cold-pressed" or "organic" claims anywhere — the oil is neither.
- No Hindi text in the logo or nav (removed `नराई सरसों` from the nav span). It can appear inside body content where appropriate.
- Address removed from contact page until ready to publish.
- Three pre-filled WhatsApp message types on contact page: order enquiry, bulk/wholesale, general hello.
- Sizes limited to 500 ml and 1 L.
- No prices on the site yet.
- The poem on the landing page is a placeholder; can be replaced with a real one.

---

## Git

Owner commits manually. Do not commit on their behalf.
