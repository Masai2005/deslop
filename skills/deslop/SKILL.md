---
name: deslop
description: Use when building, restyling, reviewing or polishing any web page, landing page, dashboard, form, pricing page, or mobile app screen (iOS, Android, React Native, Flutter, SwiftUI), and whenever a UI looks generic, templated, "vibe-coded" or AI-generated, feels confusing or unintuitive, or the user says slop, unslop, de-slop, "make it look designed", "make it intuitive", laws of UX, or asks for a login, sign-up, onboarding, OTP, paywall or App Store screenshots.
---

# Deslop

AI-built interfaces look alike because models reach for the same defaults. Any one of those defaults is fine. **Slop is when several stack up on one screen**, and the screen stops looking like it belongs to this product.

The fix is never "add more polish". It is: remove the defaults, then make choices that only make sense for *this* product.

Looking designed is half of it. The other half is feeling obvious: people predict interfaces instead of reading them, so the next step must be where they expect it and ask for as little memory and effort as possible. That half comes from the Laws of UX.

## Workflow

1. **Name the product's world before touching pixels.** Write one line: who uses it, where they are, and what they hold or see (e.g. a flight tracker → the sky through a plane window). Every colour, image and headline should come from this line.
2. **Scan for slop.** Run `node scripts/slop-scan.mjs <dir>` (path relative to this skill's folder) for the mechanical tells. A clean scan is not a pass: it can't judge hierarchy, imagery or most copy. Then read the screen against the catalogue in [references/slop-catalog.md](references/slop-catalog.md). Count the hits. Three or more on one screen means rework it; don't patch it.
3. **Strip.** Delete filler badges, eyebrows, sparkles, decorative cards, invented stats, extra CTAs and redundant labels before you add anything.
4. **Choose the system yourself.** Pick the fonts and palette deliberately ([references/type-and-color.md](references/type-and-color.md)). If the user gives a reference site or screenshot, match it rather than inventing a style.
5. **Run the flow audit from [references/ux-laws.md](references/ux-laws.md) on every screen** before you build it: primary action, number of choices, what the app could infer instead of asking, memory, grouping, conventions, feedback under 400 ms, progress, the peak and the end, inline help. Your summary to the user lists what each law changed.
6. **Build to the platform rules:** web → [references/web.md](references/web.md); mobile → [references/mobile.md](references/mobile.md). Motion for both → [references/motion.md](references/motion.md).
7. **Apply the psychology on purpose.** Each technique needs a reason on this screen ([references/psychology.md](references/psychology.md)). Paywalls and store screenshots have recipes there.
8. **Check against the worked examples** in [references/before-after.md](references/before-after.md) (login, OTP, like button, landing page, paywall), run the polish pass at the end of [references/web.md](references/web.md), then re-run the scan.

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

The full catalogue (50+ tells, each with its fix) is in [references/slop-catalog.md](references/slop-catalog.md).

## Quick rules (web and mobile)

- **One accent colour**, about 10% of the screen, on the thing you are selling or the primary action. Warm page → cool accent; cool page → warm accent. Pull it from the product or its photo.
- **Hierarchy:** the most important thing is the biggest thing. One primary CTA per screen.
- **Nested radius:** inner radius = outer radius − padding.
- **Numbers:** tabular figures; animate only the digits that change.
- **Every async action** gets a loading state, an error with a retry, and a success state that fits the product.
- **Motion:** ease-out for entering, ease-in-out for moving, never ease-in for UI; 150–250 ms; press = scale 0.97; enter from scale 0.95–0.97, never 0; exits ~20% shorter than entrances; respect reduced motion.
- **Touch targets** ≥ 44 pt (iOS) / 48 dp (Android) / 44 px (web), even when the icon is smaller (Fitts's law).
- **Ask less, infer more:** every field the app could fill (country, time zone, date, OTP, last value) is filled; the user confirms.
- **Full-height sections:** `100svh`, never `100vh`.

## When the real thing doesn't exist yet

- **No photos:** use a product mock built from the real UI (a phone or browser frame showing the actual data the product shows), or a single flat colour field with strong type. Label illustrative data as illustrative. Never use stock "people smiling at laptops", AI-generated filler scenes or abstract gradients.
- **No customers or stats yet:** don't invent them. Turn the proof section into something true: where the data comes from, who built it, what it's tested against, or a plain "in beta" note. Drop the section if nothing true fits.
- **No brand fonts:** pick one free face from the type-and-color.md table marked *; on mobile use the system font for UI.

## Common mistakes

- Treating the catalogue as a ban list and then reaching for the *next* trend (liquid glass, ASCII, dithering). The test is "does this come from the product?", not "is it on the list?".
- Removing slop but leaving the screen empty. Replace generic decoration with the real product: screenshots, data, photos, the actual flow.
- Adding psychology tricks without a reason. Each one should answer "why here?"
- Naming a law in the summary without changing anything for it. Each law cited must point to a concrete change on the screen.
- Polishing the web build and shipping the mobile build with web habits (hover effects, tiny targets, centred modals instead of sheets).

## Credit

Patterns distilled from Charles Liu's ([@charles.unemployed](https://www.instagram.com/charles.unemployed/)) design series, plus the sources he credits (Emil Kowalski, Dan Liu, Jakub Antalik, Laws of UX by Jon Yablonski). The post-by-post research notes are in `docs/research-notes.md` in the source repo.
