# NARAI SARSON — SESSION CONTEXT AND DECISIONS LOG
# Read this at the start of every new session before touching any file.

## CURRENT STATE (Dec 2026)

Branch: feature/update-website
All HTML/CSS/JS committed. Owner merges manually.
WhatsApp placeholder: 91XXXXXXXXXX — replace in contact.html and index.html scripts.

---

## CRITICAL FACTS — DO NOT VIOLATE

1. Spelling: Narai Sarson (ends in N). NOT Sarso. Check every file before committing.
2. No cold-pressed claim — the oil is NOT cold-pressed. Never write this.
3. No organic claim — not certified organic. Never write this.
4. Founder photo = team.html ONLY — not on homepage hero.
5. Hindi text removed from nav — do not add back to logo or nav span.
6. Email: narai.farms@gmail.com
7. WhatsApp: single number, one pre-filled message. NOT multiple cards.
8. Sizes: 500 ml and 1 L only. Do NOT add 5L or 2L.
9. Address: removed — do not add until owner asks.
10. Nav label: Our Story page is called "Know Us Better" in navigation.

---

## MEDIA FILES — SOURCE OF TRUTH

Source folder: C:\Users\Jashan Walia\OneDrive\Desktop\New folder

SOURCE FILE                          -> REPO FILE                              -> USED ON
founder image.jpeg                   -> assets/images/founder.jpg              -> team.html only
farm2.jpg (in subfolder)             -> assets/images/farm2.jpg                -> index.html farm visit
farmer working in field.png          -> assets/images/farmer-field-1.png       -> index.html media grid
farmer working in field 2.png        -> assets/images/farmer-field-2.png       -> index.html media grid
black sarso oil bottle.png           -> assets/images/black-sarson-bottle.png  -> product.html bottle
yellow sarso oil bottle.png          -> assets/images/yellow-sarson-bottle.png -> product.html bottle
black_sarson.png                     -> assets/images/black-sarson-seeds.png   -> product.html seed section
yellow_sarson.png                    -> assets/images/yellow-sarson-seeds.png  -> product.html seed section
1001398611_1797350891742510.png      -> assets/images/field-1.png              -> story.html Ranjit section
118573279_1797349456760401.png       -> assets/images/field-2.png              -> available
535013311_1797349625831952.png       -> assets/images/field-3.png              -> available
743235325_1797350880116661.png       -> assets/images/field-4.png              -> available/unused
farm view on scooty.mp4 (subfolder) -> assets/images/farm.jpg via farm2.jpg   -> story.html
farmer sitting.jpg (subfolder)       -> assets/images/farmer-sitting.jpg       -> story.html Naraingarh
farm1 (1).mp4  (subfolder)          -> assets/videos/farm1.mp4                -> index.html portrait video
musturd farm video (1).mp4           -> assets/videos/mustard-farm.mp4         -> index.html portrait video
farm view on scooty.mp4             -> assets/videos/farm-view.mp4            -> GITIGNORED 41MB, story dadu
farmer walking.mp4                  -> assets/videos/farmer-walking.mp4       -> fallback only

---

## CRITICAL VIDEO RULES

ALWAYS use the (1) versions: farm1 (1).mp4 and musturd farm video (1).mp4
These are 9.3 MB each — already correctly sized. Use them directly.

The plain farm1.mp4 (53MB) and musturd farm video.mp4 (40MB) are raw originals.
Never use them. Never compress them again.

Do NOT compress with -vf scale=-2:720.
Reason: portrait videos are 1080x1920 (9:16). That flag rescales to 720px WIDTH which
makes portrait video tiny and blurry. This was the mistake that caused blurry video.

Portrait video CSS: aspect-ratio: 9/16; object-fit: cover;

farm-view.mp4 (41MB, scooty) is gitignored. Story page shows poster image on GitHub Pages
until owner hosts it on YouTube/Vimeo and replaces the src attribute.

ffmpeg installed via winget. After install refresh PATH in PowerShell:
$env:PATH = [System.Environment]::GetEnvironmentVariable("PATH","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("PATH","User")

Check video resolution command:
ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "file.mp4"

---

## MISTAKES MADE AND FIXED

Round 1
- Added Hindi text to logo nav span. Fixed: removed.
- Claimed cold-pressed in hero. Fixed: removed.
- Sizes showed 5L and 2L. Fixed: 500ml and 1L only.
- Three WhatsApp buttons on contact. Fixed: one button.
- Address left as placeholder. Fixed: removed entirely.

Round 2 — Large videos
- Used raw 53MB/40MB source videos directly. Fix: use (1) versions (9.3MB each).
- ffmpeg -vf scale=-2:720 made portrait videos blurry and wrong-ratio. Fix: use (1) files directly.
- farm-view.mp4 (41MB) cannot go in git. Fix: gitignore it.

Round 3 — Media assignments
- Bottle images in home media grid. Fixed: home grid = farmer videos and farmer field photos only.
- Founder photo in home hero. Fixed: home hero = brand SVG illustration. Founder = team only.
- farmer-sitting.jpg in home grid. Fixed: removed from home, stays in story page.
- Unnamed testimonial showing. Fixed: removed — only Parul Sharma until real ones arrive.
- Random field images used for product seed section. Fixed: black-sarson-seeds.png and yellow-sarson-seeds.png.
- Sun-dried seeds had random image. Fixed: text only — no image exists for this.

Round 4 — Video quality
- Compressed farm1 with ffmpeg CRF 32. Result blurry and wrong ratio. Fix: use farm1 (1).mp4 directly.
- The (1) suffix = owner already exported compressed web-ready version. Use it directly.

Round 5 — Autoplay
- Dadu video on story page had controls but no autoplay. Fixed: added autoplay muted.
- All grid videos use: autoplay muted loop playsinline

---

## CSS ARCHITECTURE

styles.css   — global: palette, typography, nav, footer, cards, buttons, grid
home.css     — landing page specific
story.css    — Know Us Better page
product.css  — Products page
contact.css  — Contact page
team.css     — Team page
lightbox.css — click-to-expand images/videos + mobile sizing fixes
animations.css — float-in, scroll reveal, button pop, pulse icons

JS files:
js/nav.js      — hamburger, aria-current, IntersectionObserver reveals + list stagger
js/lightbox.js — click any .expandable to open fullscreen; click/Escape to close

---

## COLOUR PALETTE

Forest:       #243D2B
Mustard:      #D9A514
Ivory:        #FFF5DF
Earth:        #713D24
Forest dark:  #182b1e
Forest mid:   #2f5239
Mustard deep: #b8880e

---

## PENDING TASKS (owner decides)

- Replace 91XXXXXXXXXX with real WhatsApp number in contact.html and index.html
- Add real testimonials from Laila Paapi customers (Parul Sharma already in)
- Host farm-view.mp4 on YouTube/Vimeo and add URL to story.html video src
- Add product prices when ready
- Add Instagram profile URL to Find us on Instagram button
- More detail on Naraingarh in story.html

---

## FILE EDIT PATTERN FOR NEW SESSIONS

1. Read README.md and CONTEXT.md first.
2. Read the specific HTML file before editing.
3. Use PowerShell: Set-Content with -Encoding UTF8 for all writes.
4. Commit in groups: assets then CSS then HTML pages.
5. Never commit farm-view.mp4 — gitignored at 41MB.
6. Always check spellings: Sarson not Sarso, Naraingarh, khaandani.
7. After copying videos check their size: Get-ChildItem assets/videos.
8. Before writing large strings to files, avoid patterns that look like ssh URLs.
