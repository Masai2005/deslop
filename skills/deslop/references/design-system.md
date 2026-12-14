# The system before the screen

AI output is only as good as the system it builds from. Without tokens, scales and named components, it invents a new grey, a new radius and a new button every time: each slightly off in a different way. That drift is one of the clearest AI tells. **Set up (or read) the system first, then build from it, and never invent a one-off value.**

If the project already has tokens or a component library, read them and use only them. If it doesn't, define the small set below at the top of the stylesheet or theme file before writing any screen.

## Scales (everything on a 4 px grid)

- **Spacing:** multiples of 4 only: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64. Each step is a token with its rem value (px ÷ 16). A value like 13, 18 or 22 px is a tell of eyeballed layout.
- **Line heights** on the 4 grid too: 12/16, 14/20, 16/24, 20/28, 24/32. Headlines run tighter, near 1.1 (see web.md).
- **Headings get more space above than below** (24 above, 8 below), so each one belongs to the text it introduces.
- **Set line heights explicitly** (never Auto), so text blocks have predictable heights. **Align neighbours to the type stack:** an avatar beside a name and role is as tall as the two lines together (20 + 24 = 44 px text → a 44 px avatar), so tops and bottoms line up.
- **Button heights:** 48 / 40 / 32 / 28 / 24 (see components.md for which goes where).
- **Website type, small → large screens:**

| Role | S | M | L |
|---|---|---|---|
| Hero heading | 64/72 | 72/80 | 80/96 |
| Hero body | 16/24 | 20/28 | 24/32 |
| Button text | 14/20 | 16/24 | 18/28 |
| Label | 10/16 | 12/16 | 14/16 |
| Gap between hero blocks | 24 | 32 | 40 |

- **Breakpoints** go where the layout actually changes, not at device names: e.g. the nav collapses to a hamburger below ~490, the sidebar appears from ~1040, with 768 between; max content width 1440. Match the developers' media queries. Columns, gutters and margins are defined per breakpoint. Design mobile-first from the smallest phone (iPhone SE width) and scale up.
- **Measure:** body text max ~75 characters (`max-width: 75ch`); `fr` units for grid columns.
- **Radius:** one small set (e.g. 4 / 8 / 12 / 16 / full) reused everywhere. Nested: **outer = inner + padding**. A 12 px image with 8 px padding sits in a 20 px card; 20 + 24 → 44; 24 + 32 → 56. The same radius on parent and child is the "pinched corner" tell.
- **Shadows:** one or two styles, subtle, the same everywhere. A style can be layered: a tight shadow plus a wide soft one in one `box-shadow` counts as one style, and reads more real than a single shadow.

## Colour tokens

**Three layers.** Components use only the semantic layer; nothing in the UI uses a hex value or a primitive directly.

```
hex          #FFFFFF
primitive    grey-100            (names the look; a scale step)
semantic     color-bg-fill       (names the job)
component    button-primary-bg   (optional: names the part)
```

If a component uses `grey-100` directly, changing grey-100 to restyle one avatar repaints every card that shares it. That's why the middle layer exists.

**Naming grammar (fixed order, guessable before you look it up):** `color` + element + priority + state.
- Element: `bg`, `bg-surface`, `bg-surface-recessed`, `bg-fill`, `text`, `border`, `icon`.
- Priority: `primary`, `secondary`, `tertiary`.
- State: `default`, `hover`, `active`, `disabled`.
- Examples: `color-bg-surface-secondary-hover`, `color-bg-fill-primary-active`, `color-text-primary-disabled`, `color-border-tertiary-default`, `color-icon-secondary-hover`.
- Primitives carry a short prefix and a step: `mem-color-grey-100` … `grey-500`, `blue-100` … `blue-400`.
- Light and dark modes are the same semantic names pointing at different primitives; every fill uses a token, or the mode switch misses it.
- Name by intent, never appearance: `color-brand-primary`, not `color-green-500`. A model can't tell which green is the brand; it guesses, and guesses differently each time.

**Brand colour ≠ action colour.**
- Check the button label on the brand colour. If it's under 4.5:1 (white on a bright orange is 2.7:1), either darken the brand (lower brightness, raise saturation: 5.2:1) or pick a complementary hue for actions (5.4:1). Real products do this: Mailchimp uses a yellow brand with dark teal buttons, Headspace an orange brand with blue buttons, Airbnb a coral brand with deeper raspberry buttons.
- A red brand mustn't make every button look like "delete". Use dark neutral primary buttons and keep red for small accents (a badge, a focus ring, play buttons).
- Keep `action` and `brand` as separate tokens.

**Fewer colours.** Every colour is a "look here" signal; seven colours send seven signals.
- One accent for the main action and the active indicator. Semantic colours (green gain, red alert or destructive) only where they mean something.
- Categories don't each need a colour; photos bring colour.
- Rainbow category chips, coloured tab bars and per-field pastel tints are tells.
- So is a ladder of opacity variants of one colour (text at 80/60/40%, fills at 10/20%): use a few named tokens instead.

**Palettes:** build a colour's scale in OKLCH with the hue fixed and lightness in even steps: lighter tints get lower chroma; keep chroma up as lightness drops, so dark shades stay rich instead of muddy. Greys are chroma 0.

**Gradients:** keep the hue constant and move only chroma and lightness across 3–4 stops (for example `oklch(90% 0.05 285)` at 0%, `oklch(75% 0.12 285)` at 40%, `oklch(40% 0.18 285)` at 100%). Pick a light direction and keep the light end there. A two-stop light→dark gradient goes muddy in the middle; a hue jump (purple→pink) is the slop tell. In CSS, interpolate `in oklch` too (see web.md).

## Components and names

- Name components in whole words by what they are, then by purpose, size and state, in a fixed order: `Button / Primary / Large / Default`. Never "BTN1", never "Red button".
- Use the name most design systems use (Switch, not "toggle thingy"; agree once on Modal vs Dialog) so designers, developers and AI agents mean the same component.
- Build every component from one base with auto layout (text + padding that hugs content), never a rectangle with text placed on top: the label can change without breaking it.
- Variants are independent axes that match code props (`variant`, `tone`, `size`, `state`); keep the same names in the design file and in code. Optional parts (a banner's buttons) are boolean properties, not separate components.
- Make a breakpoint variant only when the component really changes; otherwise one component that resizes (Fill / Hug / Fixed).
- In design files: name the file `Product - Feature - Version`. Order pages by importance (cover, overview → screens, components, prototype → iterations, research → playground, archive). Keep exploration away from the source of truth. No "Frame 4832" or "Page 1": an AI reading the file builds from whatever it finds.
- When building with an AI agent, give it the real component and token names (a design-system MCP server, a docs page, or a rules file). Without them it hallucinates components that don't exist. Mature public systems to model: IBM Carbon, Atlassian, GitHub Primer, Shopify Polaris, Wise, Kiwi Orbit.

## Type

- At most two families. Either a serif display with a clean sans body, or two sans faces with contrasting character. Headings bold, body regular.
- For UI text choose faces with a generous x-height, open counters and even spacing. Condensed, ultra-bold and decorative faces are for display only.

## Icons

- **One established library per product** (Lucide, Heroicons, Phosphor, Untitled UI), one style (outline or solid) per context. Don't hand-draw icons or mix sets: mixed strokes, corners and grids are why a screen feels "off".
- **The icon box equals the text's line height:** 14 px text on a 20 px line → a 20 px icon frame. Every icon in a list is the same size, in one shared column, with labels on one left edge. Not a hard-coded 24 px next to 14 px text.
- Icons work like road signs (instantly readable), not illustrations. 3D icon sets are for illustration moments (empty states), not UI chrome.

## The consistency pass (run on any generated screen)

1. Every spacing and size is a multiple of 4.
2. One radius set, nested correctly.
3. One subtle shadow style (layered is fine).
4. One icon library and style, sized to the line height.
5. Colours come only from semantic tokens; count the accents (one).
6. Every interactive element has all its states (default, hover, focus, pressed, disabled, loading) and a dark variant.
