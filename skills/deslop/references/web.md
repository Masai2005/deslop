# Great web design

## Page structure (landing pages)

1. **Hero:** a specific headline (what it does, for whom, in a few words), one line of support, **one** primary CTA, and the real product or a real photo from the product's world. No pill above the headline, no glow, no eyebrow.
2. **Show, don't list:** replace the three-icon-card row with the product doing its job (screenshot, short video, interactive demo). Enlarge the main feature; don't give five features equal weight.
3. **Proof:** real numbers with a source, real customer quotes with names, real logos. If you don't have them, leave the section out.
4. **Pricing / CTA:** repeat the same primary action. The accent colour goes on it.
5. **Footer:** plain.

Every page: [ux-laws.md](ux-laws.md) has the flow audit to run on each screen.

## Pricing and plan pickers

- **Three plans on screen, at most.** More plans go below as a line ("Team or Enterprise? Talk to us") or behind "Compare all plans" (Hick's law, choice overload).
- **Mark one plan as recommended** and give only that one the accent (Von Restorff). Pre-select it if it's genuinely the best fit; otherwise pre-select the free plan.
- Same structure in each plan (price, who it's for, 3–5 differences), so they can be compared at a glance. List what *changes* between plans, not every feature.
- Yearly/monthly toggle shows the saving; keep the user's choice when they move to checkout (working memory).

## Sign-up and long forms

- **Ask only what you need to create the account** (usually email + password, or one-tap sign-in). Profile questions (skill level, home spot, phone) come after, in context, when they unlock something (progressive disclosure, Parkinson's law).
- **Infer, don't ask** (Tesler's law): country and currency from locale (`Intl.DateTimeFormat().resolvedOptions()`, `navigator.language`), time zone, city from postcode. Show the inferred value with a way to change it.
- **Accept any reasonable format** (Postel's law): spaces and dashes in phone and card numbers, pasted codes, uppercase emails. Normalise on submit.
- Group fields (contact / address / payment) with more space between groups than inside them (proximity). Multi-step flows show "Step 2 of 3" and keep a summary of earlier answers visible.
- Use `autocomplete` on every field (`name`, `email`, `new-password`, `tel`, `postal-code`, `cc-number`, `one-time-code`).
- No confirm-password field: a show/hide toggle does the job.
- The success screen is part of the design (peak-end): show what happened and what's next in the product's world (the first forecast, the booking, the receipt), not a toast.

## Navigation

- Follow conventions (Jakob's law): logo top-left links home; primary nav top or left; account and cart top-right; ≤ 5–7 top-level items.
- Most important items first and last (serial position). "Sign up" or "Get started" goes last, as the one filled button; "Log in" is a plain link next to it.
- The hamburger menu was drawn (Xerox Star, 1981) for less-used, miscellaneous commands. On desktop, show primary nav items; use the menu only for overflow.
- Current page marked by more than colour (weight, underline or an indicator).

Method that works (from the paint-chip demos): pick two base colours from one family (dusk blue + midnight navy), build the page in them with a real photo, then add **one splash** of a contrasting accent on the thing being sold. If the result looks "way too safe", the accent is missing or too small.

## Layout

- Group with spacing (law of proximity), not boxes. Related things close; sections clearly apart.
- Align by eye: optically centre icons in buttons, nudge play triangles right, hang punctuation. Pixel-equal is not the same as looking equal.
- Use a grid and keep everything on it (the Swiss lesson). One element may break it on purpose.
- Full-height sections: `100svh`, never `100vh` (taller than the screen on mobile). `100svh` doesn't jump when the address bar hides; use `100dvh` only for app shells that must track the visible area (chat input pinned to the keyboard).
- Nothing scrolls sideways: long URLs, code and emails get `overflow-wrap: anywhere`; check at 320 px wide.
- **Fewer alignment lines.** Every element starts on one of a few shared edges. One stray edge (an icon indented differently from the text under it) is what makes a layout look off. Hang quote marks and bullets outside the text edge so the letters align.
- Highlights stick out: a selected row's background extends past the text with negative margin, so the label doesn't shift sideways when it becomes active.
- Buttons on one line: labels short enough not to wrap on a 360 px phone; `white-space: nowrap` on button text.
- Reserve space for every image: `aspect-ratio` or `width`/`height`, so nothing jumps.
- Sticky header + anchor links: `scroll-margin-top` equal to the header height.

## Type

- Headlines: `font-size: clamp(2rem, 1rem + 5vw, 4rem)` rather than jumping at breakpoints; `text-wrap: balance`; tight leading (`h1 { line-height: 1.1 }`).
- Headings get more space above than below (`h2 { margin: 24px 0 8px }`), so they belong to the text that follows.
- All-caps labels ("SETTINGS") get positive `letter-spacing`.
- Body: `text-wrap: pretty`; 60–75 characters per line; line-height 1.4–1.6. In multi-column text, set `orphans` and `widows` so no lone line is stranded at the top of a column.
- Links: `text-underline-offset: 0.2em`.
- Numbers in tables, prices, counters: `font-variant-numeric: tabular-nums`.
- A price and its unit sit on one baseline (`$24` + `/ month`): `.price { display: flex; align-items: baseline }`.
- Acronyms: `font-variant-caps: all-small-caps`.
- Curly quotes and apostrophes (“ ” ’), never straight.
- Tabs and toggles that bold on select: reserve the bold width (stack a hidden bold copy in the same grid cell) so the layout doesn't shift.
- Labels and buttons: `text-box-trim: trim-both; text-box-edge: cap alphabetic` for true vertical centring (where supported).
- Superscripts: `sup { line-height: 0; position: relative; vertical-align: baseline; top: -0.5em; }`.
- File names: truncate the middle so the extension stays visible ("Q4 board update fina….pdf"): `.file { display: flex }`, `.name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap }`, `.ext { flex-shrink: 0 }`.
- Card titles: clamp to two lines.
- Narrow columns: `hyphens: auto` with `lang="en"` on `<html>`.
- No thin, small text: under ~16 px, use regular weight (400+); hairline weights (100–300) vanish at small sizes and on low-DPI screens.
- Codes, IDs and access codes in a font with a slashed or dotted zero (`font-variant-numeric: slashed-zero` where the font supports it), so 0 and O can't be confused.
- Match icon stroke width to the weight of the text beside it.

## Colour

- Build palettes in **OKLCH**, so equal lightness looks equal. Gradients: `linear-gradient(90deg in oklch, …)` so they don't go grey in the middle.
- Neutrals are tinted toward the brand hue, so they look chosen.
- Borders: alpha (`rgb(0 0 0 / 0.12)`), so they sit on any surface.
- Dark mode: show depth with lighter surfaces, not shadows. Set the theme in a blocking `<script>` in `<head>` so it never flashes. Disable transitions while switching themes.
- Add a little film grain over large gradients to kill banding.
- **All shades of one hue.** Greys, surfaces and borders tinted toward the same hue. Mixing a cool grey border with a warm beige surface is a common AI tell.
- **Eased gradients and fades.** A straight `linear-gradient(transparent, black)` leaves a visible hard line where it ends. Use several stops along an ease curve (or a tool like "easing gradients") for image fades and scrims.
- **Tint shadows on colour.** On a coloured background, a grey shadow looks dirty: use a darker shade of the background hue (`box-shadow: 0 8px 24px oklch(45% 0.15 50 / 0.35)` on orange). Layer a tight and a wide soft shadow rather than one (see design-system.md).
- **Tint text on colour too.** Text on a coloured surface is a darker shade of that surface's hue, not black or grey (deep amber text on an amber trial banner).
- **Textured or image backgrounds stay in one hue** with low internal contrast, so text over them stays readable.
- **Semantic colours from the palette.** Keep success/error meaning, but shift the green and red to sit in the brand's palette (same lightness and chroma as the accent).
- **Urgency in words, not only red.** "Due Aug 9" in red is invisible to colour-blind users; write "Overdue: due Aug 9" or add an icon.
- Product shots on white: `mix-blend-mode: multiply` to drop the white box.

## Interaction and forms

- Wrap inputs in a `<form>` with `onSubmit`, so Enter submits.
- Disable the submit button while the request runs and change its label ("Saving…"), so a double click can't submit twice.
- Validate on blur or submit for format errors. After a field has shown an error, re-check it live as the user types (reward early, punish late). The exception is a high-value check (a common password, a taken username): show it live while typing, as a neutral hint, not error styling.
- Request failed → say what happened + a retry button. Never an endless spinner or a blank screen.
- Optimistic updates for cheap actions (like, save, toggle); roll back on failure.
- Toasts: pause the timer on hover and while the tab is hidden. More padding on the sides than top and bottom, like buttons, chips and pills (see components.md).
- Small icon buttons: keep the icon small, give it a 44 px hit area with a pseudo-element (`::before { position: absolute; inset: -10px; }`).
- Hover effects only for real pointers: `@media (hover: hover) and (pointer: fine)`.
- Popovers and menus grow from their trigger (`transform-origin` at the button), not from the centre of the screen.
- Keep the focus ring. Never `outline: none` without a visible replacement; style it with `:focus-visible` so mouse users don't see it on click.
- Overlapping elements (avatar stacks, stacked cards) fade as one group (`opacity` on the parent), or the overlaps show through.
- Motion runs at 60 fps: animate only `transform` and `opacity`; anything under 24 fps reads as broken.
- Carousels: fade the edges with a mask (`mask: linear-gradient(90deg, transparent, black 15%, black 85%, transparent)`).
- Empty states: say what goes here and give the one action that fills it.
- AI/chat UIs: tappable prompt suggestions instead of an empty box (recognition over recall); citations open from their own number; reserve paragraph space before streaming text in; ask before the AI changes user data. Set the streamed answer and the headline in a reading serif on a plain page; the all-sans purple chat widget is the default look.

## Sharing and meta

- Open Graph image 1200×630 on every shareable page, plus a favicon.
- Real `<title>` and description. A leftover "Create Next App", "Vite + React" or "React App" title is the first thing Google results and group chats show.

## Hero effects that come from the product

Big effects (shaders, 3D, parallax) are slop when they're generic, and memorable when they act out the product's idea. The method: start with the headline, then add one effect layer at a time, each one taken from the product's world, and stop when the idea is clear.

- A desert-wind clothing brand ("Harmattan"): grainy sand-coloured gradient, then the model's coat breaking out of the frame.
- A calligraphy studio ("One stroke. No undo."): paper with a slight 3D bend, then a brush stroke drawing itself once.
- An iceberg-data product ("Nine tenths unseen."): 3D parallax on the tip, god rays, then the scroll reveals the whole iceberg below the waterline.
- A portfolio: the projects as one distinctive interactive component drawn from the work (a record wall, a book flip, a particle morph per project), not the default grid of cards.

**One signature effect per page**, not ten. Named effects you can ask for are in motion.md (Vocabulary), under the same test.

- **Shader backgrounds** (grain gradients, prism): build them with a shader library (shaders.paper.design, canvasui.dev), not hand-written CSS gradients.
- **Libraries:** ShaderGradient (grainy moving gradients), Paper Shaders / Liquid Logo, WebGL Fluid Simulation (fluid that follows the cursor), three-geospatial (volumetric clouds on real 3D maps), React Three Fiber (start from its examples), Spark (3D scans that dissolve on scroll), Canvas UI (shaders on real HTML), Pokemon Cards CSS (holo tilt card for a welcome, discount or pricing moment), Pretext (text layout).
- **Liquid glass, when you have a reason:** one lens over a huge display headline that it visibly bends, refracting at the edge. Pick the blur by material: rainbow dispersion at the edge (prism), heavy blur (thick), no blur with a clear centre (crystal), light frost (veil). ASCII and pixel effects follow the same rule: only when the brand is about them.

Skip the effect when it doesn't say anything the headline doesn't. Respect `prefers-reduced-motion` with a still frame of the final state.

## Polish pass before you publish

Run this list on the finished page:

1. Few alignment lines; no stray edge.
2. `<title>`, description, OG image, favicon.
3. Motion at 60 fps (`transform`/`opacity` only).
4. All neutrals in one hue family.
5. Button labels on one line at 360 px.
6. Gradients and fades eased, no hard line.
7. Slashed zeros in codes.
8. Overlapping groups fade together.
9. Active highlights extend past the text; nothing jumps sideways.
10. Uses the design system's tokens; semantic colours tuned to the palette.
11. Visible focus ring.
12. Nothing scrolls sideways at 320 px.
13. No thin small text.
14. Urgency in words, not colour alone.
15. Full screens in `svh`.
16. Shadows tinted on coloured surfaces.
17. Quote marks hung outside the text edge.

## Accessibility (non-negotiable)

- Contrast: body ≥ 4.5:1, large text ≥ 3:1.
- Visible focus states; keyboard reachable; no animation on things the arrow keys move.
- `prefers-reduced-motion`: replace movement with opacity or nothing.
