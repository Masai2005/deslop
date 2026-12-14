# Intake: interview the user before the first build or review

Good design comes from the product, and you can't guess the product. Before the first build, redesign or review in a project, interview the user. Then save what they said so you never ask twice.

**Run it when** the project has no `.deslop/brief.md`.
**Skip it when** the brief exists (read it instead), the user says "skip the questions" or "just do it", or the request is a one-line fix. If you skip it, use the recommended defaults below and list them in your reply, so the user can correct them.

## How to ask

- **One question at a time.** Each question waits for its answer, because later questions depend on earlier ones (no stack questions for a project that already has code).
- **If you have a question tool** (`AskUserQuestion` in Claude Code), use it. Give 2–4 options, put the recommended one first with "(Recommended)" after its label, and give every option a one-line description of what it means and what it costs. The tool adds "Other" itself.
- **Without a question tool,** write the question, then a numbered list. Each option gets a bold name, a plain one-line explanation, and the recommended one is marked **(recommended)** with the reason in a few words. End with "Reply with a number, or tell me something else."
- **Explain in plain words.** The user may not know what Tailwind or a design token is. Say what the option does for them, not what it's called internally.
- **Read before asking.** If the answer is in the repo (`package.json`, the framework config, an existing theme or tokens file, a `DESIGN.md`), state what you found and ask only "Is that right?" Never ask something the code already answers.
- **Every recommendation has a reason tied to their answers so far**: "Expo, because you want iOS and Android from one codebase and you already know React."
- **Keep it short:** 5–8 questions for an existing project, up to 12 for a new one. Stop early when the answers are enough.

## Part 1: the product (every project)

Ask these in order. Free-text answers are fine here; offer examples instead of options when the answer can't be a list.

1. **What is it, and who is it for?** One sentence each. ("A habit tracker for people starting their first running plan.")
2. **Where are they when they use it, and what are they doing?** (On a commute, one-handed; at a desk, comparing numbers.) This decides the product's world in step 1 of the workflow, and thumb zone versus dense layout.
3. **What's the one thing a person must be able to do?** (Log today's habit in under 3 seconds.) It becomes the primary action on the main screen.
4. **Platform:** web, mobile, or both.
   - *Web app*: works in any browser, quickest to ship and update.
   - *Mobile app*: on the home screen, with notifications, haptics and offline use; store review slows updates.
   - *Both*: biggest reach and the most work. Recommend starting with whichever matches question 2.
5. **Brand:** do they have a logo, colours, fonts or a reference site they like? Ask for the link or file. If they have none, offer to choose them from the product's world (type-and-color.md), and recommend that over picking a trendy palette.
6. **Tone:** calm and trustworthy, playful, premium, technical, bold. Give one real product as an example of each.
7. **Constraints:** accessibility target (recommend WCAG 2.2 AA), languages (long translations break short buttons), dark mode (recommend yes for apps used at night), launch deadline.
8. **For a review or redesign only:** what bothers them most about the current UI, and which screen matters most. Start the work there.

## Part 2: the tech stack (new projects only)

Ask only when the project folder is empty or has no UI code yet. For each question, read the options below to the user with their explanations, and recommend based on Part 1. These are the defaults; switch the recommendation when an earlier answer points elsewhere, and say why.

**Every stack choice is its own question:** framework, styling, components, icons, motion, fonts, dark mode. Don't settle the rest silently after the framework answer, and don't announce a list of picks the user never saw options for. They should know what each choice means before it's made. If the user asks what the difference is, answer that first, in two or three plain sentences comparing the options for *their* project, even when they also say "you pick". Only when the user says "you pick" (for one question or for the whole stack) do you choose. Then give the choice and its one-line reason, and record it under "Decisions taken by default" in the brief.

**Web framework** (if web)

| Option | What it means | Recommend when |
|---|---|---|
| **Next.js** (React) | The most widely used React framework: pages, routing and server code in one place, with lots of examples and hiring. | **Default** for an app with accounts, data and many screens |
| **Astro** | Builds mostly static pages and adds JavaScript only where needed, so pages load very fast. | A marketing site, blog, docs or portfolio |
| **SvelteKit** | Less code than React for the same screen, and fast; a smaller ecosystem. | The user prefers Svelte, or wants the lightest app |
| **Vite + React** | A plain single-page React app with no server part. | A tool that lives behind a login and has its own API already |
| **Plain HTML/CSS** | No build step at all. | One page that rarely changes |

**Styling**

| Option | What it means | Recommend when |
|---|---|---|
| **Tailwind CSS** | Small utility classes in the markup; with a theme config it enforces the spacing and colour scales. | **Default**: it makes the 4 px scale and tokens hard to break |
| **CSS variables + CSS modules** | Plain CSS scoped per component, tokens as custom properties. | The team prefers plain CSS, or the project is small |
| **Existing design system** (company package) | Use their components and tokens as they are. | They have one: always use it |

**Styling on mobile** (if React Native)

| Option | What it means | Recommend when |
|---|---|---|
| **NativeWind** | Tailwind classes in React Native; shares one theme config with a Tailwind web app. | **Default** when a React + Tailwind web app is planned |
| **StyleSheet + a tokens file** | React Native's built-in styling, with your tokens imported from one file. No extra library. | A mobile-only app, or the team wants no dependencies |
| **Tamagui / Unistyles** | Theme-aware styling libraries with tokens, variants and fast themes built in. | Many themes, or heavy design-system work |

**Components**

| Option | What it means | Recommend when |
|---|---|---|
| **shadcn/ui** (on Radix) | Copies accessible components into your code, so you own and restyle them. | **Default** with React + Tailwind; restyle it so it doesn't look like every shadcn site |
| **Radix / React Aria primitives** | Unstyled accessible building blocks; you write all the styling. | The brand is distinctive and needs a custom look |
| **React Native Reusables** (mobile) | The shadcn/ui idea for React Native, on NativeWind: copied in, yours to restyle. | **Default** for Expo with NativeWind |
| **Build your own** | Full control, full cost; accessibility is on you. | Very small UI only |

**Mobile** (if mobile)

| Option | What it means | Recommend when |
|---|---|---|
| **Expo (React Native)** | One codebase for iOS and Android in JavaScript, native components, easy builds and updates. | **Default**, especially if they know React |
| **Flutter** | One codebase in Dart; draws its own pixel-perfect UI. | Heavily custom visuals, or the team knows Dart |
| **Native (SwiftUI / Jetpack Compose)** | Two codebases, the most platform-correct feel and newest OS features. | One platform only, or deep OS integration |

**Icons:** **Lucide** (recommended: clean outline set, huge, free, easy in React and RN) · Phosphor (six weights, good for a softer brand) · Heroicons (pairs with Tailwind, smaller set) · SF Symbols / Material Symbols (on native apps, use the platform's own). One library only (design-system.md).

**Motion:** **Motion (formerly Framer Motion)** for React web (recommended: springs, layout and shared-element transitions) · CSS transitions only (enough for hovers and simple states) · **Reanimated** for React Native (recommended on mobile).

**Fonts:** a free face chosen for the brand from type-and-color.md (recommended), the brand's own licensed font, or the system font (recommended for mobile app UI text).

**Dark mode:** from day one with semantic tokens (recommended: costs little when tokens are named by job, a lot to add later) · light only.

## Save the brief

Write the answers to `.deslop/brief.md` in the project, then show the user a short summary and ask "Anything wrong?" before building.

```markdown
# Design brief
Product: …            Users: …            Context of use: …
Primary action: …     Platform: …         Tone: …
Brand: … (colours, fonts, references)     Product's world: …
Constraints: WCAG 2.2 AA · languages … · dark mode … · deadline …
Stack: … (framework, styling, components, icons, motion, fonts)
Decisions taken by default (user didn't answer): …
```

Every later step (system, components, review) reads this file first.
