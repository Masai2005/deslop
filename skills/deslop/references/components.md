# Components: the recipes

AI knows what a component looks like. It doesn't know when it's the right one, or how its parts should be ranked. Each recipe below lists the order to fix things in. Sources: Memorisely's before/after series (see `docs/research-notes.md`).

## Buttons

**Size ladder by scope, not by feel** (heights; width comes from padding):

| Size | Height | Use |
|---|---|---|
| XL | 48 px | The primary CTA of a marketing page (hero "Get started") |
| L | 40 px | Actions in website sections, pricing cards, navbars |
| M | 32 px | Primary action inside a product screen ("Edit profile") |
| S | 28 px | Page-level actions in a product ("+ Add" in a page header) |
| XS | 24 px | Small actions inside a component ("Set goal" in a card) |

Marketing surfaces get bigger buttons than app surfaces. On touch, keep a 44 pt / 48 dp hit area even when the visible button is smaller.

**Padding:** side padding is about twice the vertical padding, so the label fills about half the button's height. A cramped `8px 8px` looks like a tag, and a tall `16px 16px` looks like a tile. On the 4 px grid: `8px 16px` (32), `12px 24px` (40 to 48 with a 16–24 px line height), or fix the height from the ladder and set side padding to half of it (40 → 20). Labels never wrap (`white-space: nowrap`). If a label won't fit on one line, shorten it, because a two-line button stops reading as a button. The same goes for toasts, chips and pills: more padding on the sides than on top and bottom (a toast at `12px` all round looks like a box).

**Emphasis ladder:** primary (filled), secondary/tonal (tinted fill), tertiary (outline or neutral fill), ghost/text. **One filled button per view or cluster.** Everything else steps down.
- Header pair: "Sign in" ghost + "Sign up" filled. Returning users know where to go; new users need the nudge.
- Quick-action rows (Send, Add money, Request…): at most 4. The most important is filled, the frequent ones tonal, the rest behind "More".
- Don't reuse the primary-button look as decoration (filled circles on every list row).

**Labels:** start with a verb, one or two words, naming the outcome ("Add card", "Show flights"), never "Submit", "OK", "Yes".
- Echo the item being acted on: verb + noun ("Reserve Cabin", "Reserve UberX", taking the name of the selected option). Avoid verbs that also read as nouns ("Book").
- For marketing CTAs, use verb + product + value ("Get Claude free", not "Sign up").
- Use sentence case, not ALL CAPS.

**States:** design all six: default, hover, focus (visible ring), pressed, disabled, loading. A button with only a default state isn't finished.
- Hover, pressed and disabled are tonal steps of the same fill (a little darker, darker still, flat and muted), not new hues.
- Loading swaps the label for a spinner and keeps the button's width, so nothing jumps.
- Pressed should feel physical: a smaller shadow plus a light inner shadow, the bottom border shrinking 8 → 2 px with a 3 px move down, or (for a hard offset-shadow "3D" button) the face moving onto its shadow with a springy ease.
- Hover only on pointer devices.

**As a component:** model it as independent axes that map 1:1 to code props: `variant` (primary / secondary / tertiary), `tone` (neutral / critical), `size` (sm / md / lg), `state`. Not "Red button" or "Delete button". `<Button variant="secondary" tone="critical" size="md">`.

**Flat buttons hide what's clickable.** A little depth makes the primary action read as pressable: a tight outer edge (≈1 px blur, 2 px spread, the fill's dark shade at ~20%) plus a soft inner shadow in a lighter tint of the fill. Keep it subtle, and keep it in dark mode too.

## Cards

**Count the anchor points.** Every centred line adds two ragged edges. Left-align card content so there's one left edge; centre only a single short line (an empty-state title).

**Cut the padding.** Generated cards are over-padded. Tighten it until the content reads before the box.

**Browse/product card** (a listing, rental or product), in order:
1. The image is the hero; it carries carousel dots for more images instead of more text.
2. Title on one line, in plain words ("Cabin in Dorset", not "The Cabin, Dorset"). Rating on the same row, right-aligned: one star + "4.65" + a muted count. People scan an F-shape: name first, then a glance right for the score.
3. One short grey caption line instead of a three-line description.
4. Price as decision info ("£81 night · £460 week"): it builds trust.
5. No "Book now" button: the whole card is the tap target.
6. Tight spacing inside the text group; a bigger gap between image and text. The image's radius is nested correctly.
7. **No card background when the image already gives the item its shape** (Netflix, Airbnb, Nike grids): text sits on the page under the image, and the grid gap does the grouping.

**Pricing card:**
- Plan name left-aligned with a one-line "for whom" under it.
- Then the price: a big number, a small grey "per user / month, billed annually", and a smaller "or $32 billed monthly". The number and its unit share a baseline (`.price { display: flex; align-items: baseline }`).
- The **CTA comes right under the price, above the feature list.** It's filled on the recommended plan and outlined on the others (one filled button across the row).
- Price + CTA can sit on a faint tinted band.
- Features are introduced with "Everything in Basic, plus:" and small outlined checks, not filled blue circles.
- A small "Most popular" tag on one plan only.
- Every plan uses the identical structure.

**Product / hero card** (an Apple-style tile):
1. A small coloured eyebrow ("NEW") above the title.
2. A large title, with a lighter grey subtitle under it, left-aligned top-left: the headline comes before the image.
3. The image as the hero in the middle.
4. A bottom row: the price muted and small on the left, a "Buy" pill on the right.
5. More space between these groups than inside them. The same template works on a dark card.

**Stat / activity card:**
0. Before styling, mark the regions: header, Primary (one), Secondary, media. If two stats look equally loud, that's the bug.
1. Pick the one hero number and make it big; units are smaller than the digits ("35m 37s"). A status ("New PB") is a small pill beside it. The gap between the big number and its small label equals the label's text height.
2. Secondary stats are small, with a grey label above each value, in a compact row or column, not label-left/value-right rows.
3. Relative time ("1 day ago"), not a timestamp.
4. An achievement is a small tag attached to the data, not a saturated full-width band.
5. Overflow menu and social actions go to the edges (top-right, bottom): they can wait.

**Profile card:**
- An avatar beside the name, not a half-card hero photo.
- Role under the name, everything left-aligned.
- A specific one-line bio, not generic praise.
- Stats as three compact columns.
- One star + a number instead of five stars.
- Actions side by side: one filled, one tonal.

## Lists

- **Anchor every row** with a fixed-width image or icon slot on the left, so the eye scans the shapes instead of reading every line (Uber's ride options).
- Row 1 bold (name + key fact), row 2 small grey (time, ETA), row 3 an optional one-line description.
- **Prices and numbers right-aligned in a column**, so they can be compared down one edge. An old price goes struck through in grey beside the new one.
- Selected row: a 1–2 px dark outline plus a very faint tint. Unselected rows have no box.
- Transactions: the merchant logo identifies the row; direction (sent/received) is a small badge on the logo; only received amounts are green.
- **Chat / inbox rows:** avatar (an initial-letter fallback when there's no photo), bold name, a grey one-line preview of the last message, the time right-aligned in one column, and an unread dot. Above the list: search, then filter chips with counts ("All · Individual · Group"). One primary action in the header ("New chat").
- **Choice lists** (rides, plans, shipping options): make each option's image big and distinct in shape (car, electric car, pet car), so people recognise options instead of reading them. Only the selected row gets the outline and tint; tinting every row dilutes the selection.
- Bullet lists: an icon marker, a 3–4 word bold lead-in, then the detail; at most 3 lines per item.

## Forms and inputs

**Pick the control by the number of options** (dropdowns are "AI design's calling card"):

| Choice | Use |
|---|---|
| 2–3 options, single choice | Segmented control |
| Up to ~7 options, single choice | Visible radio list or radio cards: all comparable at once, one tap |
| Several options, multi-select, known set | Toggle chips (selected = dark outline) |
| A number in a small range | Stepper |
| A number on a wide scale (age, weight) | A dial, not the default `<input type="range">`: the huge number as the focal point, a tick ruler with one accent needle, the whole card as the drag area. On pointer devices a hover glow shows it can be dragged (motion.md) |
| Long or unknown list (countries, time zones) | Dropdown with search, or autocomplete |

- **Labels are the question being answered** ("How large is your team?", "What tools do you use?"). Labels stay visible: either outside the field, or a floating label that stays visible once typed. Never placeholder-only labels.
- **Group fields that belong together into one control:** From/To in one group with a swap button; dates as one range field ("8–15 May"); passengers as one summary line ("2 adults, 1 infant").
- More space between groups than inside a group. One CTA per form; another path gets its own tab, not a second button.
- Brand colour only on the primary button and the active tab indicator: not on field borders, labels, icons or clear buttons.

**Log in / sign up:**
- One combined entry, "Log in or sign up", that's email-first: the flow decides after the email whether the person is new. Not a card with three equal buttons (Sign in, Sign up, Forgot password).
- The social button goes first ("Continue with Google"), then an "or" divider, then one labelled email field and one full-width "Continue with email".
- Cut confirm-password and username fields. Prefer a code sent to the inbox over a password where the product allows.
- A small terms line under the button. Neutral inputs: colour only on the CTA.

**Password field:**
- Left-aligned heading in sentence case ("Create a secure password").
- A field on a slightly recessed fill, with Show/Hide inside on the right.
- One hint line under the field ("8+ characters with a capital, a number and a symbol"). Strength shows as the field's outline closing into a full shape when the password is strong (mobile.md). No red/green requirements checklist and no strength bar with a word; a text status for screen readers is fine.
- Catch common passwords ("Password1!") while typing, as a neutral hint.
- A full-width, high-contrast "Continue" (not ALL CAPS).
- "Forgot password?" small, below the button, not competing with the field.

**Date picker:**
1. Readable numbers: day numbers ≥ 4.5:1 (dark grey on white, ~11:1 is better). No pale accent colour for weekday or month text.
2. Room to breathe: generous row gaps, so each day is a comfortable target.
3. **Put the decision data in the cell:** the price under each date, coloured green (cheap), neutral, red (expensive).
4. No prev/next arrows: months scroll vertically, with one sticky weekday header (M T W T F S S), left-aligned bold month names, and "Select whole month" on the right.
5. Ranges: two editable chips at the top ("Mon, 16 Nov" / "Fri, 20 Nov") with clear buttons. Start and end are solid squares; days between get a light fill.

## Dialogs and sheets

**Confirmations:**
- The title is a verb + noun question ("Delete file?"), never "Are you sure?".
- The body names the exact object and the consequence ("This will permanently delete "Project brief.pdf".").
- The buttons repeat the action: "Cancel" (secondary, left) and "Delete file" (destructive, right, the only red).
- Close icon top-right; title, body and actions left-aligned; sentence case.

**Dialog and form footers:** keep a destructive action away from Save. Delete goes to the far left (`margin-right: auto`); Cancel and Save sit together on the right.

- Overlays dim what's behind them with a solid scrim (~65% black in the demos; lighter on light UIs). Don't blur the page behind an everyday dialog: that's glassmorphism. Blur belongs only to the brief depth effect in a screen transition (motion.md). Click outside to dismiss. On mobile they slide up from the bottom with an ease-out of ~300 ms.

**On mobile, small centred popups become bottom sheets:**
- Large left-aligned title, with a round, finger-sized close button. Check that a long translated title still fits.
- Full-size fields (with a round swap button between From and To).
- One full-width confirm button pinned in the thumb zone.

## Navigation

**Mobile tab bar:**
- Destinations only, never actions. No raised circular "+" in the middle: it covers content, breaks the baseline, has no label, and its meaning changes per screen.
- At most 5 tabs, equal width; the whole cell is the touch target.
- Every tab has an icon + an always-visible label in sentence case (not tiny ALL CAPS). All icons are the same size, on one baseline.
- Active = filled icon + darker, bolder label; inactive = outline icon + muted label (not colour alone). The Profile tab can use the person's avatar.
- If "Create" matters, it's an ordinary tab with a plus icon, not a floating button.
- Actions live in the screens where they make sense (Cards screen → "Add to Apple Wallet").

**Mobile menu:**
- Boring wins. One left-aligned column, not a two-column grid (the eye zig-zags and rows pair unrelated items).
- Group with small grey section labels ("Latest", "Watch & Listen").
- Larger, bolder text rows; no decorative icon per link.
- The close button sits where the menu button was.

**Choices on a home screen** (Hick's law): show 3–4 most-used options plus "More", not a grid of 8–12 equal icons. Put search at the top as a quiet field, and use the freed space for something contextual ("Upcoming trips").

**Carousels:** the active indicator is longer than the others (and shows progress if it auto-advances). Auto-advancing carousels get a pause control. Prev/next buttons are visible, with disabled and focus states, not swipe only.

**Desktop sidebar** ("the best sidebar is the one you forget exists"):
1. Everything on one left edge; nothing centred. Icons sized to the text's line height (a 20 px icon beside 14/20 text), 8 px from their labels, all on one edge with the avatar.
2. Workspace switcher at the top; the user's profile as a compact row at the bottom, above a divider.
3. Search is a field at the top with a shortcut hint ("/"), not a nav item.
4. Primary destinations at the top; utilities (Settings, Support) at the bottom.
5. Active item: a soft tinted fill across the full row, with tinted icon and text.
6. Count badges in red (they need attention), not brand colour.
7. Collapsing to an icon rail keeps every icon in its exact position, plus tooltips; design hover, active and collapsed states.

## Banners, notices and empty states

- **Notice/banner:** a light tint of the brand or status colour as the fill (a named token, not an ad-hoc opacity), plus a 1 px stroke in the full colour. Title and body 4 px apart, 16 px padding, body capped at 2 lines. Text on the fill is a darker shade of its hue, not black or grey (web.md). Buttons are an optional slot, not a second component.
- **Empty states:** a large on-brand illustration of the subject (not a tiny stock icon), a headline saying what's missing ("You don't have any projects yet"), one helper line, and one primary action that creates the first item. Illustration and a touch of motion are allowed here, and almost nowhere else.
- **Pagination and calendar cells:** equal fixed-size cells. Hover is a light tint; selected is a solid fill with white text.
- **Loading:** spinners rotate linearly (a spinner shouldn't ease); "Loading…" dots cycle so the screen reads as alive. Prefer skeletons for content.

## Dark mode

- Not an inversion. Show elevation with lightness, not borders, shadows or glows: page #000 (or near-black), surface #121212, raised card #1C1C1B. Never one flat pure black everywhere.
- Primary text off-white, secondary in dimmer grey. Desaturate accents; at most one small chromatic accent.
- The primary button inverts (a light fill on dark).
- Ship every component above with a dark variant that keeps the same hierarchy, and check it on a real device.
