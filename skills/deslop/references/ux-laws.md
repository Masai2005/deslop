# Laws of UX: what makes a design feel obvious

People don't read interfaces. They predict them. A design feels intuitive when the next step is where people expect it, looks like what it does, and asks for as little memory and effort as possible. The laws below explain why. Use them as a **checklist on every flow**, not as decoration for a summary.

Sources: [lawsofux.com](https://lawsofux.com/) (Jon Yablonski), and Charles Liu's "20 design laws" before/after series (see `docs/research-notes.md`).

## The flow audit (do this for every screen you build or review)

Write the answers down in your summary to the user. Each answer names the law and what you changed.

1. **Primary action.** What is the one thing this screen is for? Is it the biggest, most distinct thing, and is it in the thumb zone or where the eye lands last? *(Von Restorff, Fitts, serial position)*
2. **Choices.** Count the options shown at once: plans, buttons, menu items, fields. Can any be cut, merged, defaulted or moved behind "More"? Is one marked as recommended? *(Hick, choice overload, Pareto, progressive disclosure)*
3. **What the app could know.** List every field and choice the user must fill. Cross out each one the system can infer, default, autofill or ask for later (country from locale, time zone, currency, OTP from SMS, today's date, the last value used). *(Tesler, Parkinson, default effect, Postel)*
4. **Memory.** Does any step make people remember something from an earlier screen or type something they could pick? Show recents, suggestions and the values carried over. *(recognition over recall, working memory, Miller)*
5. **Grouping.** Can you tell which things belong together without reading? Use spacing first; a shared background or line only where spacing can't do it. *(proximity, common region, uniform connectedness, similarity)*
6. **Conventions.** Does every control look like and sit where it does on the sites and apps people already use? Is anything novel there for a reason? *(Jakob, mental model, similarity)*
7. **Waiting and feedback.** Does every action respond within 400 ms, even if only with a pressed state or a skeleton? Is progress visible on anything longer? *(Doherty, goal-gradient, labor illusion)*
8. **Progress and unfinished work.** In multi-step flows: is the user's progress shown, and is it already started? *(goal-gradient, Zeigarnik, endowed progress)*
9. **The peak and the end.** What is the best moment in this flow, and what is the last screen? Both get real design: a success state in the product's world, not a system alert or a toast that vanishes. *(peak-end)*
10. **Help.** If someone skips every tooltip, can they still finish? Put hints inline, at the point of need, not in a tour up front. *(paradox of the active user, Tesler)*

## The laws, applied

| Law | What it means | Web | Mobile | Slop it catches |
|---|---|---|---|---|
| **Aesthetic-usability effect** | Good-looking things are trusted to work better, and their small flaws are forgiven | Polish the first screen people see; it buys patience for the rest | Same; a crafted first run lowers early churn | Shipping the generic template look and expecting trust. Also: don't let polish hide broken flows in testing |
| **Jakob's law** | Users expect your product to work like the others they use | Logo top-left goes home; nav top or left; search with a magnifier; cart top-right; links look like links | Tab bar at the bottom (iOS) / nav bar (Android); back where the OS puts it; sheets, not centred modals | Novel nav, custom scrollbars, "creative" controls with no reason |
| **Mental model** | People act on their picture of how the system works | Use their words in labels ("Order", not "Fulfilment request"); product cards and checkout as people know them | Same, plus platform metaphors (swipe to delete, pull to refresh) | Internal jargon in UI; flows that mirror the database instead of the task |
| **Fitts's law** | Time to hit a target depends on its size and distance | ≥ 44 px targets; primary button near where the eye/cursor already is; whole rows clickable; space destructive actions away from frequent ones | ≥ 44 pt / 48 dp; primary actions in the bottom third (thumb zone); full-width bottom buttons; `hitSlop` on small icons | Tiny icon buttons, "Save" top-right on a long mobile form, Delete next to Edit |
| **Hick's law** | Decision time grows with the number and complexity of choices | One primary CTA; ≤ 5–7 top nav items; recommended plan highlighted | One primary action per screen; secondary actions in a menu or sheet | Two or three equal CTAs, 8-item navbars, five plans with equal weight |
| **Choice overload** | Too many options stall people or make them pick nothing | Show 3 plans, link "Compare all plans" for the rest (Team / Enterprise → "Contact sales" line); filters and search for big catalogues | Same; chips for the 3–4 most common, "More" for the rest | Feature grids with 20 checkmarks; a pricing row of 5 identical cards |
| **Von Restorff (isolation) effect** | The one thing that differs gets noticed and remembered | Only the primary CTA and the recommended plan get the accent; everything else is neutral | Same; one filled button, the rest plain | Accent on everything (badges, icons, headings), so nothing stands out; colour-only emphasis |
| **Serial position effect** | First and last items are remembered best | Most important nav items first and last; key action (e.g. Upgrade, Sign up) at the end of the nav or menu | Most-used tabs at the ends of the tab bar; key menu item last | Burying the important link in the middle of a list |
| **Miller's law / working memory** | People hold about 4–7 chunks for 20–30 s | Chunk long numbers (card, phone, codes) in groups; carry key details forward (order summary on every checkout step) | Same; show the phone number the code went to; keep the plan visible on the payment step | 16-digit unbroken inputs; "remember your choice from step 1" |
| **Chunking** | Grouping items into meaningful units makes them scannable | Sections with clear headings; forms split into "Contact" / "Address" groups | Grouped list sections with headers | Walls of fields; one long undivided settings list |
| **Recognition over recall** | Picking from what's shown is easier than remembering | Recent searches under the search box; suggestion chips in an empty chat; visited-link colour; breadcrumbs | Recent spots/contacts as chips; autocomplete; last-used values pre-filled | Empty search box, free-text where a picker would do |
| **Tesler's law** | Some complexity can't be removed, only moved; the system should carry it | Detect country, time zone, language and currency; autofill address from postcode; accept pasted codes | OTP autofill (`textContentType="oneTimeCode"`, `autoComplete="sms-otp"`); location-based defaults; camera for card scan | Required "Select your time zone" dropdowns; forms that ask what the device knows |
| **Postel's law** | Accept messy input, send clean output | Phone, card and date fields accept spaces, dashes and pasted text and normalise them; trim emails; never reject on format alone | Same; numeric keypads; tolerant parsing | "Invalid format" for `+1 415-555-0132`; separate inputs that refuse paste |
| **Parkinson's law** | A task fills the time it's given, so make it quicker than expected | Autofill (`autocomplete` attributes), one-tap social sign-in, fewer fields, defaults | OTP autofill with auto-submit on the last digit; passkeys | 8-field signups; confirm-password fields; submit buttons the user didn't need |
| **Default effect** | Most people keep what's pre-selected | Pre-select the option that's best for the user (Standard shipping, the recommended plan); primary button enabled once the default is valid | Same | Nothing selected and a disabled Continue; pre-ticked marketing or add-ons (dark pattern) |
| **Progressive disclosure** | Show essentials first; reveal advanced options on request | "More options" under the 2–3 fields most people need; ask profile questions after signup, in context | Same; sheets for advanced settings | Every option on screen at once; signup that asks skill level, phone and newsletter before showing value |
| **Cognitive load** | Mental effort a screen demands | Label chart lines directly instead of a legend; remove decoration that carries no information | Same; one task per screen | Legends to decode, icon-only buttons with no label, redundant labels and badges |
| **Occam's razor** | With equal results, fewer parts wins | A hero is headline, one line, one CTA, the product. Done when nothing else can be removed | Same | "New · AI-powered" pill + gradient + checkmarks + second CTA + avatar row on one hero |
| **Pareto principle** | ~80% of use comes from ~20% of features | Make the 2 most-used tools big; the rest smaller in a row or menu | Same; most-used action in the bottom bar | Every tool the same size in a grid |
| **Law of proximity** | Things close together read as a group | More space between groups than inside them (e.g. 8 px within a field group, 32 px between groups) | Same | Even spacing everywhere, so nothing groups |
| **Law of common region** | Things inside one boundary or background read as a group | A subtle shared background for a toolbar group or a form section; only where spacing can't do it | Grouped table sections (iOS inset grouped lists) | Card around everything; cards in cards |
| **Uniform connectedness** | Things joined by a line or frame read as related | Order trackers as a connected line of steps; label chart lines at their ends | Steppers and timelines | Disconnected step icons; legends far from the data |
| **Law of similarity** | Things that look alike are read as alike and expected to work alike | All buttons of one rank share one style; links look different from text | Same | Four buttons in four styles (filled, outline, link, grey) for equal actions |
| **Law of Prägnanz** | People read complex shapes as the simplest one possible | Flat, simple charts (donut, bar) over 3D; simple icon shapes | Same | 3D pie charts, ornate icons, decorative flowcharts |
| **Selective attention / banner blindness** | People filter out what looks like an ad | Important content never styled as a banner or promo box; no flashing | Same | Key info in a colourful promo card that looks like an ad |
| **Doherty threshold** | Responses under ~400 ms keep people in flow | Instant pressed state; optimistic updates; skeletons for loads; progress for > 1 s | Same; haptic on press | Spinners with no layout; buttons that do nothing visible for a second |
| **Goal-gradient effect** | People speed up as the goal gets closer | Progress bars and step counts; "1 more for a free coffee" | Stamp cards, streaks, step dots | Long flows with no sense of how far is left |
| **Zeigarnik effect** | Unfinished tasks stick in memory | Setup checklist with the first item already ticked ("Create account ✓") | Same; profile completion | Blank checklists; hiding what's left |
| **Paradox of the active user** | Nobody reads the manual; they start using it | Inline hints at the point of need ("Tap + to add a task" in the empty state) | Same; no 5-step tour on first launch | Coach-mark tours, "Quick tour · Step 1 of 5" overlays |
| **Peak-end rule** | Experiences are judged by their best moment and their end | Design the success state: a check animation, the result in the product's world (boarding pass, receipt, the saved item) | Success screen with haptic; not a system `Alert` | "Success!" toasts, browser `alert()`, ending on a blank form |
| **Flow** | Absorbed focus when challenge matches skill | Remove interruptions mid-task; keep feedback continuous | Same; no rating prompts mid-flow | Modals, upsells and cookie walls in the middle of a task |
| **Cognitive bias** | Mental shortcuts skew judgment | Use them honestly (anchoring, defaults, social proof); see psychology.md | Same | Dark patterns: fake scarcity, confirm-shaming, pre-ticked add-ons |

## Before → after (from the 20-laws video)

| Law | Before | After |
|---|---|---|
| Aesthetic-usability | "Your order shipped" card with a tiny grey "Track package" button | Same card, clear type hierarchy, full-width primary "Track package" |
| Proximity | Six address fields evenly spaced | Contact fields grouped, gap, then address fields grouped |
| Von Restorff | Basic / Pro / Team cards identical | Pro card filled with the accent, the others plain |
| Zeigarnik | Shop-setup checklist all unchecked | "Create account" already ticked |
| Tesler | "Time zone: Select…" dropdown | Time zone, language and currency detected and confirmed with a tick |
| Prägnanz | 3D exploded pie chart | Flat donut chart |
| Serial position | "Upgrade" in the middle of the menu | "Upgrade" moved to the end, highlighted |
| Progressive disclosure | New-event form with 9 fields | Date and time, then "More options" |
| Common region | Flat row of 7 toolbar icons | Text-style and alignment groups on shared backgrounds |
| Goal-gradient | "Buy 10, get 1 free" text | 9 of 10 stamps filled, "1 more for a free coffee" |
| Similarity | Edit / Share / Copy / Archive in four styles | Four identical buttons |
| Recognition over recall | Empty search: "Type to search" | Search shows recent searches |
| Pareto | 10 equal tool tiles with usage 44%, 36%, 4%… | Crop and Filter large, the other 8 as a small icon row |
| Occam's razor | Hero with pill, gradient text, ticks, 2 CTAs, avatars | Headline, one line, one CTA |
| Uniform connectedness | Order steps as separate icons | Steps joined by a line that fills as it progresses |
| Paradox of the active user | "Quick tour · Step 1 of 5" overlay | Empty state with "Tap + to add a task" next to the + |
| Cognitive load | Line chart with a legend below | Each line labelled at its end |
| Parkinson | OTP boxes typed by hand | Code autofilled from Messages |
| Default effect | No shipping option selected, Continue disabled | Standard (free) pre-selected, Continue active |
| Peak-end | "Payment complete. $240 to Sam Lee. Done" text | Animated check as the payment completes |

## When laws pull against each other

- **Hick vs Pareto:** cut choices, but not the ones the 20% of power users need: move them behind "More", don't delete them.
- **Aesthetic-usability vs testing:** a beautiful prototype makes testers forgive real problems. Test the flow with plain screens too.
- **Jakob vs distinctiveness:** be distinctive in colour, type, imagery and copy (see the rest of this skill), conventional in controls and placement.
- **Common region vs slop:** boxes are the strongest grouping cue and the most overused. Reach for spacing first, a shared background second, a bordered card last.
- **Default effect vs ethics:** default to what's best for the user. A default that benefits only the business (pre-ticked newsletter, the priciest plan, add-ons) is a dark pattern.
