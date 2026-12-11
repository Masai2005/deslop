# Great web design

## Page structure (landing pages)

1. **Hero:** a specific headline (what it does, for whom, in a few words), one line of support, **one** primary CTA, and the real product or a real photo from the product's world. No pill above the headline, no glow, no eyebrow.
2. **Show, don't list:** replace the three-icon-card row with the product doing its job (screenshot, short video, interactive demo). Enlarge the main feature; don't give five features equal weight.
3. **Proof:** real numbers with a source, real customer quotes with names, real logos. If you don't have them, leave the section out.
4. **Pricing / CTA:** repeat the same primary action. The accent colour goes on it.
5. **Footer:** plain.

Method that works (from the paint-chip demos): pick two base colours from one family (dusk blue + midnight navy), build the page in them with a real photo, then add **one splash** of a contrasting accent on the thing being sold. If the result looks "way too safe", the accent is missing or too small.

## Layout

- Group with spacing (law of proximity), not boxes. Related things close; sections clearly apart.
- Align by eye: optically centre icons in buttons, nudge play triangles right, hang punctuation. Pixel-equal is not the same as looking equal.
- Use a grid and keep everything on it (the Swiss lesson). One element may break it on purpose.
- Full-height sections: `100dvh`, never `100vh` (breaks on mobile Safari).
- Reserve space for every image: `aspect-ratio` or `width`/`height`, so nothing jumps.
- Sticky header + anchor links: `scroll-margin-top` equal to the header height.

## Type

- Headlines: `font-size: clamp(2rem, 1rem + 5vw, 4rem)` rather than jumping at breakpoints; `text-wrap: balance`.
- Body: `text-wrap: pretty`; 60–75 characters per line; line-height 1.4–1.6.
- Links: `text-underline-offset: 0.2em`.
- Numbers in tables, prices, counters: `font-variant-numeric: tabular-nums`.
- Acronyms: `font-variant-caps: all-small-caps`.
- Curly quotes and apostrophes (“ ” ’), never straight.
- Tabs and toggles that bold on select: reserve the bold width (stack a hidden bold copy in the same grid cell) so the layout doesn't shift.
- Labels and buttons: `text-box-trim: trim-both; text-box-edge: cap alphabetic` for true vertical centring (where supported).
- Superscripts: `sup { line-height: 0; position: relative; vertical-align: baseline; top: -0.5em; }`.
- File names: truncate the middle so the extension stays visible.
- Card titles: clamp to two lines.
- Narrow columns: `hyphens: auto` with `lang="en"` on `<html>`.

## Colour

- Build palettes in **OKLCH**, so equal lightness looks equal. Gradients: `linear-gradient(90deg in oklch, …)` so they don't go grey in the middle.
- Neutrals are tinted toward the brand hue, so they look chosen.
- Borders: alpha (`rgb(0 0 0 / 0.12)`), so they sit on any surface.
- Dark mode: show depth with lighter surfaces, not shadows. Set the theme in a blocking `<script>` in `<head>` so it never flashes. Disable transitions while switching themes.
- Add a little film grain over large gradients to kill banding.
- Product shots on white: `mix-blend-mode: multiply` to drop the white box.

## Interaction and forms

- Wrap inputs in a `<form>` with `onSubmit`, so Enter submits.
- Disable the submit button while the request runs and change its label ("Saving…"), so a double click can't submit twice.
- Validate on blur or submit. After a field has shown an error, re-check it live as the user types (reward early, punish late).
- Request failed → say what happened + a retry button. Never an endless spinner or a blank screen.
- Optimistic updates for cheap actions (like, save, toggle); roll back on failure.
- Toasts: pause the timer on hover and while the tab is hidden.
- Small icon buttons: keep the icon small, give it a 44 px hit area with a pseudo-element (`::before { position: absolute; inset: -10px; }`).
- Hover effects only for real pointers: `@media (hover: hover) and (pointer: fine)`.
- Popovers and menus grow from their trigger (`transform-origin` at the button), not from the centre of the screen.
- Carousels: fade the edges with a mask (`mask: linear-gradient(90deg, transparent, black 15%, black 85%, transparent)`).
- Empty states: say what goes here and give the one action that fills it.
- AI/chat UIs: tappable prompt suggestions instead of an empty box (recognition over recall); citations open from their own number; reserve paragraph space before streaming text in; ask before the AI changes user data.

## Sharing and meta

- Open Graph image 1200×630 on every shareable page.
- Real `<title>` and description.

## Accessibility (non-negotiable)

- Contrast: body ≥ 4.5:1, large text ≥ 3:1.
- Visible focus states; keyboard reachable; no animation on things the arrow keys move.
- `prefers-reduced-motion`: replace movement with opacity or nothing.
