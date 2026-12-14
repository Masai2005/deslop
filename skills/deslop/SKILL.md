---
name: deslop
description: Use when building, restyling, reviewing or polishing any web page, landing page, dashboard, form, pricing page, or mobile app screen (iOS, Android, React Native, Flutter, SwiftUI), and whenever a UI looks generic, templated, "vibe-coded" or AI-generated, feels confusing or unintuitive, or the user says slop, unslop, de-slop, "make it look designed", "make it intuitive", laws of UX, or asks for a login, sign-up, onboarding, OTP, paywall or App Store screenshots. Also use when starting a new app or project and choosing its stack, or when the user asks for a UI audit, design review or report of what to improve.
---

# Deslop

AI-built interfaces look alike because models reach for the same defaults. Any one of those defaults is fine. **Slop is when several stack up on one screen**, and the screen stops looking like it belongs to this product.

The fix is never "add more polish". It is: remove the defaults, then make choices that only make sense for *this* product.

Looking designed is half of it. The other half is feeling obvious: people predict interfaces instead of reading them, so the next step must be where they expect it and ask for as little memory and effort as possible. That half comes from the Laws of UX.

## Workflow

0. **Interview first.** If the project has no `.deslop/brief.md`, run the intake in [references/intake.md](references/intake.md) before anything else. Ask one question at a time; each option gets a plain explanation, with the recommended one first and the reason. For a new project, also ask about the tech stack. Save the answers to the brief. Skip only when the user says so, and then list the defaults you assumed.
1. **Name the product's world before touching pixels.** Write one line: who uses it, where they are, and what they hold or see (e.g. a flight tracker → the sky through a plane window). Every colour, image and headline should come from this line.
2. **Scan for slop.** Run `node scripts/slop-scan.mjs <dir>` (path relative to this skill's folder) for the mechanical tells. A clean scan is not a pass: it can't judge hierarchy, imagery or most copy. Then read the screen against the catalogue in [references/slop-catalog.md](references/slop-catalog.md). Count the hits. Three or more on one screen means rework it; don't patch it.
3. **Strip.** Delete filler badges, eyebrows, sparkles, decorative cards, invented stats, extra CTAs and redundant labels before you add anything.
4. **Choose the system yourself, and write it down before any screen.** Pick the fonts and palette deliberately ([references/type-and-color.md](references/type-and-color.md)). If the user gives a reference site or screenshot, match it rather than inventing a style. If the project has tokens or components, use only those. If not, define them first: a 4 px spacing scale, line heights, a radius set, a button height ladder, and three-layer colour tokens named by job (`color-bg-surface`, not `grey-100`). See [references/design-system.md](references/design-system.md). Every value on screen comes from that set.
5. **Run the flow audit from [references/ux-laws.md](references/ux-laws.md) on every screen** before you build it: primary action, number of choices, what the app could infer instead of asking, memory, grouping, conventions, feedback under 400 ms, progress, the peak and the end, inline help. Your summary to the user lists what each law changed.
6. **Build each component from its recipe** in [references/components.md](references/components.md): buttons (size ladder, emphasis ladder, six states), cards, lists, forms and pickers, dialogs and sheets, navigation, empty states, dark mode. **Build to the platform rules:** web → [references/web.md](references/web.md); mobile → [references/mobile.md](references/mobile.md). Motion for both → [references/motion.md](references/motion.md).
7. **Apply the psychology on purpose.** Each technique needs a reason on this screen ([references/psychology.md](references/psychology.md)). Paywalls and store screenshots have recipes there.
8. **Check against the worked examples** in [references/before-after.md](references/before-after.md) (login, OTP, like button, landing page, paywall), run the polish pass at the end of [references/web.md](references/web.md), then re-run the scan.
9. **Report.** For an audit or review, and at the end of every deslop pass, write `.deslop/report.md` following [references/report.md](references/report.md): a verdict, then fixes ranked Fix first / Should / Could, each with file and line, why, the concrete fix, and what you didn't check. Use `node scripts/slop-scan.mjs <dir> --md` for its scanner table.

## The ten tells that matter most

| Slop | Do instead |
|---|---|
| Purple→pink / indigo→violet gradient blobs, glows behind the hero | Colour from the product's world; real photo or product shot |
| Cream background + Instrument Serif + one *italic* word in the headline | Fonts chosen for the brand; emphasis through size and weight, not random italics |
| Pill/badge above the headline, ALL-CAPS eyebrow over every section | Let the headline lead; at most one label where it adds information |
| Three icon cards in a row, everything in a card, cards in cards | Group with spacing; show the actual product |
| Sparkle ✨ icons, pulsing green "live" dots, emoji in UI copy | Consistent icon set; status only when it's real |
| Arrow → on every button, several equal-weight CTAs | One primary action per screen, emphasised; arrows only where it navigates |
| Copy: "quiet", "real", "seamless", two-word sentences, "not X, it's Y" | Specific headline that says what it does for whom ("Done by morning.") |
| Made-up stats ("10x faster", "99.9%"), fake logos | Real numbers with sources, or nothing |
| Numbered section markers (01/02/03), colored left-border callouts | Plain hierarchy; borders as alpha hairlines |
| Every section fades/slides in on scroll, endless marquees, dithering | Motion only for feedback and state changes, under 300 ms |

## The UX mistakes AI makes most

| Slop | Law | Do instead |
|---|---|---|
| Four or five plans as identical cards | Hick, choice overload, Von Restorff | Three at most, one recommended and accented; the rest as a line |
| Sign-up asks country, phone, skill level and newsletter up front | Tesler, progressive disclosure, Parkinson | Account first; infer country and time zone; ask the rest later, in context |
| Free-text fields where the app knows the likely answer | Recognition over recall, default effect | Defaults (now, last used) and recents as chips |
| Success shown as a toast, `alert()` or native `Alert` | Peak-end | A success screen showing the thing that was made, plus the next action |
| Onboarding tour before the user does anything | Paradox of the active user | Inline hint in the empty state |
| Buttons of equal rank in different styles; accent on everything | Similarity, Von Restorff | One style per rank; accent only on the primary action |
| A row of identical filled buttons ("Sign in" + "Sign up", four quick actions) | Von Restorff | One filled; the rest tinted, outlined or ghost; extras behind "More" |
| A dropdown for 4 options, a multi-select dropdown | Recognition over recall, Hick | Radios or radio cards; chips for multi-select; dropdowns for long lists only |
| Centred card and sidebar text | Common region, alignment | One left edge; centre a single short line at most |
| Ad-hoc values (13 px gap, a new grey, a 22 px icon by 14 px text) | Similarity | Values from the 4 px scale and tokens; icon box = line height |

The full catalogue (50+ tells, each with its fix) is in [references/slop-catalog.md](references/slop-catalog.md).

## Quick rules (web and mobile)

- **One accent colour**, about 10% of the screen, on the thing you are selling or the primary action. Warm page → cool accent; cool page → warm accent; or, on a one-hue page, a much brighter, more saturated version of that hue. Pull it from the product or its photo.
- **Hierarchy:** the most important thing is the biggest thing. One primary CTA per screen.
- **Hero:** the subject (the person, the product, its name) is the largest thing on screen, not a stat or a slogan. One primary button and at most three text links (Hick's law), not two CTAs and four links.
- **Palette:** two tinted neutrals + one saturated accent from the subject, on one or two elements only (type-and-color.md).
- **Buttons:** side padding about twice the vertical (`12px 24px`, `8px 16px`); labels stay on one line.
- **Nested radius:** outer radius = inner radius + padding (12 + 8 → 20).
- **Brand colour ≠ action colour:** if the button label on the brand colour is under 4.5:1, darken it or pick a separate action colour.
- **Numbers:** tabular figures; animate only the digits that change.
- **Every async action** gets a loading state, an error with a retry, and a success state that fits the product.
- **Motion:** ease-out for entering, ease-in-out for moving, never ease-in for UI; 150–250 ms; press = scale 0.97; enter from scale 0.95–0.97, never 0; exits ~20% shorter than entrances; stagger list rows ~30 ms, cards ~70 ms; respect reduced motion.
- **Touch targets** ≥ 44 pt (iOS) / 48 dp (Android) / 44 px (web), even when the icon is smaller (Fitts's law).
- **Ask less, infer more:** every field the app could fill (country, time zone, date, OTP, last value) is filled; the user confirms.
- **Full-height sections:** `100svh`, never `100vh`.

## When the real thing doesn't exist yet

- **No photos:** use a product mock built from the real UI (a phone or browser frame showing the actual data the product shows), or a single flat colour field with strong type. Label illustrative data as illustrative. Never use stock "people smiling at laptops", AI-generated filler scenes or abstract gradients.
- **No customers or stats yet:** don't invent them. Turn the proof section into something true: where the data comes from, who built it, what it's tested against, or a plain "in beta" note. Drop the section if nothing true fits.
- **No brand fonts:** pick one free face from the type-and-color.md table marked *; on mobile use the system font for UI.

## Common mistakes

- Starting to build before you know the product, or asking five questions in one message with no options. Run the intake one question at a time.
- A report that says "improve hierarchy". Every finding needs a place, a reason and a fix concrete enough to do.
- Treating the catalogue as a ban list and then reaching for the *next* trend (liquid glass, ASCII, dithering). The test is "does this come from the product?", not "is it on the list?".
- Removing slop but leaving the screen empty. Replace generic decoration with the real product: screenshots, data, photos, the actual flow.
- Adding psychology tricks without a reason. Each one should answer "why here?"
- Naming a law in the summary without changing anything for it. Each law cited must point to a concrete change on the screen.
- Polishing the web build and shipping the mobile build with web habits (hover effects, tiny targets, centred modals instead of sheets).

## Credit

Patterns distilled from Charles Liu's ([@charles.unemployed](https://www.instagram.com/charles.unemployed/)) design series, plus the sources he credits (Emil Kowalski, Dan Liu, Jakub Antalik, Laws of UX by Jon Yablonski), and Memorisely's ([@memorisely](https://www.instagram.com/memorisely/)) before/after UI lessons (Zander Whitehurst). The post-by-post research notes are in `docs/research-notes.md` in the source repo.
