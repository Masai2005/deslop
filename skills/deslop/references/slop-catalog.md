# Slop catalogue

Each entry: **the tell** → why it reads as AI → **what to do instead**.
One tell on its own is fine. Three or more on one screen and the screen reads as generated.

## Layout and structure

| Tell | Why it's slop | Do instead |
|---|---|---|
| Everything in a card | Cards are the model's default container; the page becomes a grid of boxes with no hierarchy | Group with spacing and alignment. Use a card only for an object you can act on as a unit |
| Cards nested in cards | Doubles the borders and padding, and the inner radius rarely matches | Flatten. If you must nest, inner radius = outer radius − padding |
| Three icon cards in a row ("Fast · Secure · Simple") | The most common AI features section | Show the product doing the thing: a screenshot, a live demo, a single sentence with proof |
| Numbered sections (01 / 02 / 03) | Decorative order on content that has no sequence | Number only real steps in a process |
| Decorative flowcharts and node diagrams | Look technical but explain nothing | A diagram only when it shows the real mechanism |
| Infinite canvas / "drag to explore" heroes | A trend reused without a reason | Use it only when browsing a space *is* the product |
| Endless marquees (logos, testimonials) | Motion filler; nobody reads moving text | A static row of real logos, or one strong quote |
| Sections that fade or slide in on scroll | Delays content and makes the page feel slow | Content is there when you arrive; animate only on interaction |
| Redundant labels ("Email" label + "Enter your email" placeholder + helper text saying the same) | Noise | Say it once |
| Filler badges ("New", "Beta", "AI-powered", "✓ Free forever") | Badge spam dilutes the one badge that matters | Delete them unless they change a decision |
| Several equal-weight CTAs | Hick's law: more choices, slower decisions | One primary button; demote the rest to links or a secondary style |
| Pricing row of 4–5 identical plan cards | Choice overload; nothing says which to pick | Three plans at most, one marked recommended with the accent; the rest as a line or "Compare all plans" (ux-laws.md) |
| Sign-up that asks everything up front (country, phone, skill level, newsletter) | The model fills every field the brief mentions; Tesler's law says the app should carry that | Account first (email + password or one tap); infer country/time zone; ask profile questions later, in context |
| Coach-mark tour on first launch ("Step 1 of 5") | Nobody reads it (paradox of the active user) | An empty state with an inline hint at the point of need |
| Legend under a chart | Forces back-and-forth (cognitive load) | Label each line or bar directly |
| 3D or exploded pie charts | Hard to read (Prägnanz) | Flat donut or bar chart |
| Buttons of equal rank in different styles | Breaks the law of similarity: they look like they do different things | One style per rank |
| Stray alignment edges | One element indented differently from everything else looks off | Few shared edges; hang quote marks and bullets |
| Every text line centred in a card or sidebar | Each centred line adds two ragged edges (anchor points) | Left-align to one edge; centre one short line at most (components.md) |
| A row of identical filled buttons; list icons drawn like buttons | Nothing is primary | One filled; the rest tinted, outlined, ghost or behind "More"; logos or avatars in list rows |
| A dropdown for a handful of options, or for multi-select | "AI design's calling card" (Memorisely) | Radios, radio cards, segmented control or chips; a dropdown only for long or unknown lists |
| A grid of 8–12 equal category icons on a home screen | Hick's law | 3–4 most-used plus "More"; search at the top |
| "Are you sure?" dialog with Yes / No | Doesn't say what will happen | "Delete folder?", a one-line consequence, then "Cancel" / "Delete" |
| A raised circular "+" in the middle of the tab bar | Covers content, has no label, means different things per screen | Destinations only; Create as an ordinary labelled tab; actions in the screens |
| A centred desktop modal on a phone | Tiny targets out of thumb reach | Bottom sheet with full-width fields and a pinned full-width button |
| Price card with features first, the price and a full-width CTA at the bottom, big filled check circles | Hides the decision | Name, one-liner, price, CTA, then "Everything in X, plus" with small ticks; one filled CTA across the row |
| Browse card with a three-line blurb and a "Book now" button | Prose where facts should be | Title + rating, one grey line, price; the whole card is the target |
| Every stat the same size | No hero, so no hierarchy | One primary number, units smaller, the rest small with muted labels |
| Mobile screen designed to exactly one phone height | Content crammed to fit, CTA floating mid-screen | Design the full scroll; pin the CTA to the bottom |
| Store screenshots: a purple or generic gradient, a phone centred in every panel, a long generic headline | The template every app store set starts from | The brand's own colour fills the panel, a short headline, one continuous scene (mobile.md) |
| Labelled Like / Comment / Share pill buttons under a post | The stock action row | Icon + count only (heart 128, comment 14) |
| Dividers everywhere | Lines doing the job spacing should do | Separate with spacing; a divider only where spacing can't do it |
| The default `<input type="range">` slider to pick a number (an age) | The unstyled browser default | A dial: huge number, tick ruler, one accent needle (components.md) |
| Leftover framework `<title>` ("Create Next App", "Vite + React") and no OG image | Shows up in search results and every shared link | Real title, description, OG image, favicon |

## Type

| Tell | Why | Do instead |
|---|---|---|
| Instrument Serif headlines | The current AI-default display serif | Pick a serif with intent (see type-and-color.md) |
| One random *italic* word in the headline | Fake emphasis; it rarely matches what's important | Emphasise with size or weight, or rewrite the line. Accent colour on the one word that names the subject or product is different: it marks meaning (type-and-color.md) |
| ALL-CAPS eyebrows over every heading | Adds a line of text that says nothing | Remove; keep one only where it carries real info (a date, a category) |
| Pill above the headline ("✨ Now with AI") | The most recognisable hero template | Let the headline open the page |
| Inter / Roboto / Arial / Geist / Space Grotesk / Bricolage / Fraunces / Playfair / JetBrains Mono / Space Mono everywhere | The fonts models default to | Choose from type-and-color.md, or match the user's brand |
| Mono font used for decoration | Mono should mean code, data or tabular values | Mono only where content is code, IDs or numbers in columns |
| Little dots between words ("Fast · Private · Free", interpuncts) | A copy tic | Write a sentence, or use a real list |
| Negative letter-spacing on every headline | Tight tracking applied by default | Leave tracking at the font's default unless a specific face needs it |
| "// code breadcrumb" labels over sections | Comment-style mono labels as decoration | Remove; let the heading say it |
| A full stop on every title, label and button | A tic | Drop them; one on a short declarative headline ("Done by morning.") is a choice |
| Headlines that break badly (a lone word on line two) | Unbalanced wrap | `text-wrap: balance` on headings, `pretty` on paragraphs; rewrite if needed |

## Colour and surface

| Tell | Why | Do instead |
|---|---|---|
| Purple/indigo → pink/violet gradients | The default AI palette | Base colours from the product's world, plus one accent |
| Blurry glow blobs behind the hero | Atmosphere with no meaning | A real image, or a flat, considered background |
| Dark gradient heroes | Default "premium" look | Light or dark chosen for the use case, with real content |
| Cream / off-white background by default | The current "tasteful" default | Fine when it's the brand; otherwise choose a tinted neutral on purpose |
| Monet / Renaissance paintings as backgrounds | A trend reused as filler | Use only when the brand is about it |
| Coloured left-border callouts | A markdown-admonition look used as decoration | Plain text, a heading, or a full tinted block |
| Liquid glass / glassmorphism everywhere | Trend-chasing; often hurts contrast | Solid surfaces; glass only with a reason (privacy glass over a password field has one). When you have one, the recipe is in web.md |
| Dithering, ASCII over video, pixel loaders | 2026's trends, now tells | Use only if the brand is retro/technical, and then commit to it. Names and recipes, for when you have a reason, are in motion.md and web.md |
| Brand colour used as the button fill when the label fails 4.5:1 (white on orange) | Brand ≠ action | Darken the brand for actions, or use a separate action colour (orange brand, blue buttons) |
| Red brand on every primary button | Every action reads as "delete" | A dark neutral primary; red only for small accents and real danger |
| Rainbow category chips, a different colour per nav icon or field group | Seven colours, seven competing signals | Neutral chrome, one accent; let photos and key numbers carry colour |
| Pastel, washed-out primary button | Looks disabled | A saturated fill that passes contrast, or remove the button |
| Many opacity variants of one colour (text at 80/60/40%, fills at 10/20%) | Shades invented per element | A few named tokens (design-system.md) |
| Hex values and appearance-named tokens in components (`#1A1A1A`, `blue-500`) | Drift: each screen invents its own grey | Semantic tokens named by job (design-system.md) |
| Two-hue gradient with a grey middle | Stops picked by eye | Fixed hue; vary saturation and lightness across 3 stops |
| Low-contrast grey text | Looks "clean" but fails WCAG | Body text ≥ 4.5:1; secondary text still readable |
| Solid hex borders | Look heavy on coloured surfaces | Alpha borders: `rgb(0 0 0 / 0.12)` |
| Mixed greys (cool grey borders on a warm surface) | Default Tailwind greys pasted onto a chosen palette | All neutrals tinted to one hue |
| Grey shadows on coloured surfaces | Look dirty | Shadow in a darker shade of the surface hue |
| Straight linear fades over images | Leave a hard line where the fade ends | Eased gradient (many stops along an ease curve) |
| Accent colour on everything (headings, icons, badges, links, CTA) | Nothing stands out (Von Restorff) | Accent only on the primary action and the one thing being sold |
| Urgency or errors shown only in red | Invisible to colour-blind users | Words ("Overdue") or an icon as well as colour |
| Thin (100–300 weight) text at small sizes | Vanishes | Regular weight under ~16 px |

## Icons and decoration

| Tell | Why | Do instead |
|---|---|---|
| Sparkle icons ✨ for anything "AI" | The universal AI shorthand | Describe what it does; an icon only if it aids scanning |
| Pulsing green "live" dots | Fake activity | Show status only when it's real and changing |
| Arrows on every button (→) | Arrows imply navigation; on every button they mean nothing | Arrow only on links that go somewhere |
| Emoji in UI copy ("Welcome back! 👋") | Casual filler | Plain, specific copy |
| Mixed icon sets / stroke weights | Looks assembled | One set; match stroke width to the adjacent text weight |
| Hand-drawn or AI-drawn SVG icons; icon sizes unrelated to the text (24 px icon beside 14 px text) | Off-grid and inconsistent | One library; the icon box equals the text's line height (14/20 text → 20 px) |
| Same radius on a card and the image inside it | Pinched, uneven corners | Outer = inner + padding |
| Disco or 3D-chrome logos, squircles for everything | Trend decoration | The brand's real mark. A chrome logo is fine only when the brand is metal, audio or automotive and it's the real mark in one intro moment |
| Embellishments (stars, swooshes, underlines drawn under keywords) | Decoration covering for weak copy | Remove; fix the copy |

## Copy

| Tell | Why | Do instead |
|---|---|---|
| The words "quiet", "real", "seamless", "effortless", "elevate", "unlock" | Model favourites | Concrete verbs and nouns from the product |
| Two-word sentences. Like this. For drama. | A rhythm tic | Normal sentences |
| "It's not X, it's Y" reveals; "No X. No Y. No Z." lists | Recognisable AI cadence | Say what it is |
| Vague headlines ("The future of work") | Says nothing | Specific promise: "Done by morning." / "More muscle by April" |
| Made-up stats and testimonials | Erodes trust when spotted | Real numbers with a source, or leave it out |

## Behaviour

| Tell | Do instead |
|---|---|
| Spinner that never ends / blank screen on error | Say what happened and offer a retry |
| Validation on every keystroke from the first character | Validate format on blur or submit; once a field has errored, re-check live. High-value checks (a common password, a username already taken) can show live as a neutral hint |
| Layout jumps while loading | Reserve space: skeletons, `aspect-ratio`, fixed heights |
| Button with only a default state; no focus ring, no loading | Default, hover, focus, pressed, disabled, loading |
| Login card with Sign in, Sign up and Forgot password as three equal buttons | Email-first "Log in or sign up" with one Continue; social first, then "or" |
| Confetti and an emoji thank-you modal | One product artefact (a signed letter, the receipt, the ticket) |
| Generic success ("Success!") | A success state from the product (a boarding pass for a flight app) |
| Bouncy, slow animations everywhere | Fast, purposeful motion (see motion.md) |
