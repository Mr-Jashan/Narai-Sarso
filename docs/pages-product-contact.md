# Pages built: Product, Contact

Date: 2026-12-07. Scope: `product.html`, `contact.html`,
`css/product.css`, `css/contact.css`. `styles.css`, `js/nav.js` and all
other pages untouched.

## Product (`product.html` + `product.css`)

- One product only: Narai Sarso Kachi Ghani Mustard Oil.
- Big inline-SVG bottle: tall mustard-yellow label bottle, Devanagari on
  the label, oil gradient, drop badge, cap shine.
- Name, short lede, benefits list (5 items: cold-pressed, one ingredient,
  good fats, natural preservative, dated batches).
- Size selector: 5L / 2L / 1L / 500ml chips, display only. 1L highlighted
  by default. Tapping moves the highlight via `aria-pressed` on the chips;
  nothing is stored or submitted. A tiny page-local inline script (allowed)
  does just this toggle.
- No prices anywhere (owner gave none). CTA is "Enquire on WhatsApp"
  linking to `contact.html`.
- "Why our oil" strip: 3 cards (ghani press, oil drop, hand+bottle SVGs).
- Usage ideas: tadka, marinade, pickles — 3 cards with SVG icons.
- Reveal-on-scroll on every section; reduced motion respected.

## Contact (`contact.html` + `contact.css`)

- WhatsApp is the ONLY action. Big WhatsApp-green button (theme-tuned
  green #1faa54 with cream text) with a WhatsApp icon.
- The number lives in ONE spot: the inline script block near the end of
  `contact.html`, as the constant `PLACEHOLDER_WHATSAPP_NUMBER`
  (currently `91XXXXXXXXXX`). The script builds
  `https://wa.me/<number>?text=<prefilled message>` with a Namaste
  enquiry message and sets it on the button (`target="_blank"`,
  `rel="noopener"`), which opens the visitor's WhatsApp app on phone.
- Details cards, all `<!-- PLACEHOLDER -->` marked: business name,
  address lines, city/pincode, phone (tel: link with placeholder number),
  email (non-functional placeholder), opening hours, closed-day note.
- No mailto form, no backend, no API keys. The old scaffold form is gone.
- Reveal-on-scroll; reduced motion respected.

## Placeholders left

- `PLACEHOLDER_WHATSAPP_NUMBER` in the inline script in `contact.html`
  (single spot; also the prefilled text string sits right below it).
- All address/phone/email/hours text in `contact.html`.
- Nutrition and shelf-life wording, sourcing region, in `product.html`.
- Footer contact lines on all pages (owned by earlier tasks).

## Not done / notes

- No new JS beyond nav.js except the two tiny inline blocks described
  above (chip toggle, WhatsApp link builder) — both page-local, no state.
- No cart, no order form, no saved selection, no prices.
- Untested in a real browser (host memory constraints); hand-checked only.
