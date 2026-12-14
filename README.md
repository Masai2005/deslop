<p align="center"><img src="assets/banner.svg" alt="deslop: a purple, sparkly AI landing page gets swept into a clean, designed one" width="100%"></p>

# deslop

A skill for coding agents (Claude Code, Codex, Copilot CLI, Gemini CLI) that finds the patterns that make interfaces look AI-generated, removes them, and builds web and mobile UI to a clear standard instead.

It covers:

- **Intake interview:** before the first build or review, it asks about your product, users, platform, brand and constraints, one question at a time. On a new project it also asks about the stack (framework, styling, components, mobile, icons, motion, fonts). Every option comes with a plain explanation, and the recommended one comes first with its reason. Answers are saved to `.deslop/brief.md`, so it never asks twice.
- **Slop report:** on request, and after every pass, it writes `.deslop/report.md`. The report has a verdict, then fixes ranked Fix first / Should / Could, each with file and line, why it reads as AI, and the exact fix. It also lists what's already good and what wasn't checked. `slop-scan --md` adds the scanner table.
- **Slop catalogue:** 50+ tells (purple gradients, a cream background with Instrument Serif, pills above headlines, three icon cards, sparkles, pulsing dots, made-up stats, "seamless", scroll fade-ins…), each paired with what to do instead.
- **Web:** landing-page structure, layout, type, OKLCH colour, forms, errors, accessibility.
- **Mobile:** thumb-zone CTAs, native sheets, haptics, springs, OTP autofill and auto-submit, password fields, skeletons, a 0→10 paywall ladder, App Store screenshots.
- **Motion:** easing, durations, origin-aware popovers, staggering, odometer numbers, reduced motion.
- **Type and colour:** fonts that don't read as AI defaults, and the 60/30/10 accent method.
- **Laws of UX:** all 30 laws (Hick, Fitts, Jakob, Tesler, Von Restorff, proximity, peak-end…) applied to web and mobile, a 10-question flow audit to run on every screen, and 20 before/after examples. This is what makes a design feel obvious, not just look designed.
- **Design system first:** a 4 px spacing and line-height scale, a button height ladder (48/40/32/28/24), hero type sizes, breakpoints, nested radius, three-layer colour tokens named by job, the brand-vs-action colour split, icon sizing, and a consistency pass. Without these, an AI invents a new grey and a new radius on every screen.
- **Component recipes:** buttons (emphasis ladder, six states, labels), cards (browse, pricing, product, stat, profile), lists, forms (control by option count, email-first login, password, date picker), dialogs and bottom sheets, tab bars, sidebars, carousels, empty states and dark mode, each as a before → after order of fixes.
- **Psychology:** conversion and interaction techniques, each with an honest use. Dark patterns are excluded.
- **Polish pass:** 17 checks to run before you publish (alignment edges, eased gradients, tinted shadows, `svh`, focus rings, OG tags…).
- **Before → after examples:** login, OTP, like button, landing page, portfolio, paywall.
- **`slop-scan`:** a zero-dependency Node scanner that flags the mechanical tells in HTML, CSS, JSX/TSX, Vue, Svelte, Astro, Dart, Swift and Kotlin.

<p align="center"><img src="assets/before-after.svg" alt="Before and after of a phone verification screen: a lavender gradient with a 'Verify Code →' button becomes a plain 'Enter the code' screen that fills from SMS and submits on its own" width="100%"></p>

## Install

Run this and follow the prompt to install it into your coding agents (Claude Code, Codex, Cursor, Copilot, Gemini CLI and more):

```bash
npx skills add Masai2005/deslop
```

Needs Node 18.17+. Update later with `npx skills update`.

### Or with this repo's own installer

```bash
npx github:Masai2005/deslop
```

That copies the skill to `~/.claude/skills/deslop` with no prompts. Options:

| Flag | Effect |
|---|---|
| `--agents` | Also install to `~/.agents/skills` (Codex, Copilot CLI, Gemini CLI) |
| `--project DIR` | Install into `DIR/.claude/skills` for one project only |
| `--uninstall` | Remove it (pass the same `--agents` / `--project` flags) |

Run it again any time to update.

### Or as a Claude Code plugin

```bash
claude plugin marketplace add Masai2005/deslop
```

```bash
claude plugin install deslop@deslop
```

Pick one method; installing more than one gives Claude duplicate copies of the skill.

## Use

The skill loads by itself when you ask an agent to build, restyle or review UI, or say "this looks AI-made", "unslop this" or "de-slop". You can also name it: *"use the deslop skill on src/app"*.

On the first run in a project it interviews you, unless you say "skip the questions". Ask *"audit this UI and give me a report"* to get `.deslop/report.md`.

Run the scanner directly:

```bash
npx github:Masai2005/deslop scan ./src
```

`--md` prints a markdown table for a report, `--json` gives machine-readable output, and `--strict` exits 1 when any file stacks 3+ tells, which is useful in CI.

The scanner only catches mechanical tells. Hierarchy, copy and imagery still need the skill's judgment pass.

## Spot the slop

If your landing page has collected all nine, this skill is for you.

<p align="center"><img src="assets/meme-starter-pack.svg" alt="The AI Landing Page Starter Pack: a gradient nobody asked for, a pill above the headline, one random italic word, three icon cards, a pulsing green dot, stats from nowhere, arrows on every button, a cream background, and 'Welcome back!' with a wave" width="80%"></p>

## Tested

The skill was checked the TDD way: an agent built the same landing page and React Native login/OTP screens without the skill, then again with it. Without the skill, the scanner flagged 9 tells on the landing page and 4 on the login screen: Inter, an indigo→violet gradient, emoji icons, "Welcome back!", made-up stats and fade-up animations.

With the skill, the same agent named the product's world ("a kayaker in the car park at dawn") and used one free grotesk, a sea-teal base and a single buoy-orange accent on the CTA. The headline read "Know before you load the boat." It invented no stats, used no scroll animations, and built the OTP with SMS autofill, auto-submit, haptics and a shake on a wrong code. Scanner result: 0 tells. The gaps it reported (no photos, no real proof yet) are now covered in the skill.

A second test targeted the Laws of UX: a surf-forecast sign-up page with five plans and eight fields, plus a React Native "log a session" screen. Without the skill, and even with the earlier version, the agent showed all five plans with equal weight and asked for every field before creating the account. Without the skill, it also confirmed the saved session in a system alert and offered no recent spots. With the Laws of UX added, it:
- showed three plans with one marked recommended, and put Team and Enterprise on one line;
- asked only for name, email and password up front, inferred the country from the locale, and moved the profile questions to after sign-up;
- prefilled the spot and board from the last session, with recent spots as chips;
- ended on a success screen showing the saved session instead of an alert.

A third test targeted the design system: an invoicing app with a bright yellow brand colour, as a web invoices screen and a React Native home screen. With the earlier version, the agent named its tokens by appearance (`--ink-900`) in one flat layer and sized icons by eye. With the design-system and component references added, it:
- built three layers of tokens, from primitives to names by job (`--color-bg-fill-primary-default`), on a 4 px scale;
- kept the yellow as a fill with dark text (about 11:1) and split the brand and action tokens;
- gave the mobile home one filled action and two tonal ones, with five equal labelled tabs and no raised "+".

A fourth test covered the interview and the report.
- **New project:** for a habit-tracker app, the earlier version asked three questions in one message and lumped the stack into one line ("React, Next.js, plain HTML?"). With the intake added, it:
  - asked one question at a time, giving every option a plain explanation and the recommended one with a reason tied to earlier answers ("Expo, because you know React and want a web dashboard later");
  - asked each stack choice on its own;
  - saved the answers to `.deslop/brief.md`.
- **Audit:** with the report added, every finding has a file and line, and they're ranked Fix first / Should / Could. The report is saved in the project and lists what it couldn't check.

## Credit

The patterns are distilled from Charles Liu's ([@charles.unemployed](https://www.instagram.com/charles.unemployed/)) design posts, among them "20 AI Design Slop Indicators", "20 Ways to Unslop AI Designs", "20 AI Design Trends", the "Removing AI Slop" days, the accent-colour series, the animation, typography and design-rule lists, and the fonts lists. Newer posts add the "20 Design Laws", "17 Design Polish Tips" and "20 High Craft Transitions" videos, read frame by frame. All 68 of his design reels have now been watched frame by frame, and every rule in them was checked against the skill (notes in [docs/charles-reels-notes.md](docs/charles-reels-notes.md)). They also draw on the sources he credits: Emil Kowalski, Dan Liu, Jakub Antalik, and [Laws of UX](https://lawsofux.com/) by Jon Yablonski. The design-system and component recipes come from Memorisely's ([@memorisely](https://www.instagram.com/memorisely/)) before/after UI lessons: every caption on the account was read, and the 140+ reels that teach UI were watched frame by frame. The skill rewrites everything in its own words. Post-by-post notes are in [docs/research-notes.md](docs/research-notes.md).

This project is not affiliated with Charles Liu or Instagram.

README images use emoji from [Twemoji](https://github.com/jdecked/twemoji) (graphics © Twitter and contributors, [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/)) and icons from [Lucide](https://lucide.dev) ([ISC](https://github.com/lucide-icons/lucide/blob/main/LICENSE)).

## License

MIT
