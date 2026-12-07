# Round 0 — Plan Review (Narai Sarso static site)

Reviewer: round-0 worker. Review only; no site code written.

## Wrong premises
- **WhatsApp number is missing.** The Contact page needs the real business number (with country code, digits only, for `wa.me/<number>?text=...`). No item collects it. Item 3 will stall or ship a placeholder. Get the number into the plan (or into `docs/`) before item 3 starts.
- **No image source.** `assets/` is scaffolded but nothing says where the product photos, logo, or hero image come from, or who owns making them. Pages 2 and 3 need these; today they would ship empty placeholders.

## Flaws in the plan
- **Shared header/footer markup has no strategy.** Plain HTML, no templating: the nav and footer get copy-pasted into five files. A nav change later means five edits. Acceptable for a five-page site, but say so in the plan, or use one small `js/nav.js` that injects the header (kept tiny, no framework). Pick one now, not during item 2.
- **`styles.css` ownership is ambiguous.** Item 1 owns it, but every page will want page-specific styles. If items 2 and 3 both append to it, edits collide. Rule: each page gets its own `css/<page>.css`, or one worker owns all CSS edits. State the rule in the plan.
- **Item split is otherwise sound.** Scaffold → pages → product/contact → review is the right order; nothing needs to hand work back within one round as long as it runs sequentially.

## Missing from the brief
- **Meta/SEO per page**: `<title>`, meta description, Open Graph tags, favicon. Small, per-page, currently nobody's job.
- **`404.html`** — S3 static hosting needs it (or it's a CloudFront-level miss later).
- **Mobile check in item 4**: the plan says "responsive nav" but item 4 should explicitly test each page at ~360px width, not just the nav.
- **Footer content**: address/phone/copyright — not assigned to any item.

## Latency (S3 + CloudFront) — the plan is silent
- **Images are the whole game.** Compress everything, prefer WebP, set explicit `width`/`height` on every `<img>` (prevents layout shift), `loading="lazy"` for below-fold images. Put this in item 1's scaffold notes so every worker follows it.
- No build step, no framework: good — keep it that way. JS should be near-zero (nav toggle, that's it).
- Use long cache headers via CloudFront later; file names don't need hashing for a small site, just don't hot-edit files in place once live. Not a build-item concern; noted for the hoster.

## Over-engineering risk
- **"Design system" can balloon.** Cap it: color variables, two fonts, a spacing scale, and ~8 utility/component classes. No CSS framework, no preprocessor.
- **Product page is display-only.** The quantity selector is a visual choice (4 buttons or a segmented control), not a cart. Any state, localStorage, or "add to basket" logic is out of scope — say it explicitly or someone will build it.
- No form on Contact (WhatsApp deep link replaces it) — do not add a mailto form.

## Verdict
Plan is workable after three fixes: (1) supply the WhatsApp number and image assets before items 2–3, (2) decide header/footer and CSS ownership rules, (3) fold meta tags, 404.html, and a 360px mobile check into the scaffold and review items. No re-plan needed.
