# Pages built: Home, Story, Team

Date: 2026-12-07. Scope: `index.html`, `story.html`, `team.html` and their
page CSS (`css/home.css`, `css/story.css`, `css/team.css`). `styles.css`,
`js/nav.js` and all other pages untouched.

## Home (`index.html` + `home.css`)

- Hero: warm gradient, Devanagari kicker (नराई सरसों · since 1987), big headline,
  lede, CTAs "View our oil" / "Our story", mustard-field sun SVG.
- "Why kachi ghani mustard oil?" strip: 4 cards with inline SVG icons
  (ghani press, oil drop, tadka pan, shield) and short copy.
- Purity section (alt background): 3 cards — known seeds (Rewari sourcing),
  lab-tested lots, sealed at the press.
- Brand strip on dark brown: family-run / kachi ghani / one ingredient /
  bottled same day.
- Footer CTA: "Taste the difference" with buttons to product and contact.
- All sections use `.reveal` (IntersectionObserver from nav.js,
  reduced-motion respected).

## Story (`story.html` + `story.css`)

- Intro with Devanagari kicker and ghani-in-field SVG.
- Origin narrative: founder Shri Ram Prasad, 1987, one bull and a
  second-hand ghani near Rewari; growth through neighbours; "What we believe"
  values block (slow over fast, one thing done well, names not numbers).
- Pull-quote from the founder on a cream band.
- Timeline: 1987, 1994, 2003, 2012, 2019, 2026 — mustard-line vertical
  timeline, each item reveals on scroll.

## Team (`team.html` + `team.css`)

- 6 member cards: gradient + initials avatar SVGs, name, role, one-line bio.
  Ram Prasad (founder), Mohan Prasad (pressing), Sunita Devi (sourcing),
  Rakesh Yadav (quality), Meera Kumari (bottling), Ananya Prasad (web/orders).
- Two-column grid on tablet and up (overridden from the shared 3-col),
  single column at 360px.

## Placeholders left (marked `<!-- PLACEHOLDER -->` in the HTML)

- Home: sourcing region (Rewari), lab name / FSSAI number.
- Story: founder name, quote attribution, timeline names/numbers.
- Team: all six names, roles and bios are invented.
- Footer contact lines on all pages (address, phone) still placeholders.
- WhatsApp number remains the single marked spot in `contact.html`
  (`PLACEHOLDER_WHATSAPP_NUMBER`).

## Not done / notes

- No new JS added; all animation via existing `.reveal` + nav.js.
- No external image URLs; all visuals are inline SVG.
- Untested in a real browser (host memory constraints); HTML/CSS is
  plain and hand-checked.
