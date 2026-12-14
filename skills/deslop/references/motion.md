# Motion

Motion exists to give feedback, show where something came from, and connect states. Motion that only decorates (scroll fade-ins, marquees, pulsing dots) is slop.

## Defaults

| What | Rule |
|---|---|
| Entering | ease-out; start from scale 0.95–0.97 + opacity 0, **never scale 0** |
| Moving on screen | ease-in-out |
| Ease-in | never for UI (it feels sluggish at the start) |
| Duration | UI under 300 ms; dropdowns and popovers 150–250 ms; a 180 ms select feels faster than a 400 ms one |
| Exits | about 20% shorter than the entrance |
| Press | `scale: 0.97` on `:active`, `transition: scale 150ms ease-out` |
| Hover lift | scale 1.02 over ~150 ms, not 1.05 over 300 ms |
| Curves | custom, e.g. `cubic-bezier(0.645, 0.045, 0.355, 1)` for moves; strong ease-out like `cubic-bezier(0.23, 1, 0.32, 1)` for entrances |
| Bounce | none on everyday UI; overshoot only for celebration moments |

## Rules

- **Origin-aware:** popovers, menus and sheets grow from their trigger (set `transform-origin`; Radix and Base UI expose a CSS variable). Exit back to the trigger.
- **Tooltips:** delay the first; once one is open, show the next instantly with no animation.
- **Stagger instead of animating a group as one block:** ~30 ms between rows of a list (`stagger(0.03)`), ~70 ms between a few large items such as cards, tiles or pricing tiers (`stagger(0.07)`). Many small things need a short gap and a few big things need a longer one. Either way, cap the total at ~300 ms, and when a long list would go over that, stagger only the first 6–8 items.
- **Swaps:** overlap the old and new states; `AnimatePresence mode="popLayout"` so the new element takes its place right away. Reuse the same `layoutId` for shared elements.
- **Icon swaps and crossfades:** add 2–4 px of `filter: blur()` to the outgoing element.
- **Steppers:** slide the next step in from the direction of travel.
- **Numbers:** roll digits like an odometer; animate only the digit that changed; tabular figures.
- **Travelling objects** (add-to-cart, drag to folder): move on an arc; at the peak, scale up to ~1.3 and grow the shadow.
- **Toggles and sliders:** stretch the moving knob ~12% in the direction of travel.
- **Success:** a short pulse to confirm, then settle.
- **Reveals:** masks (clip-path) for reveals and colour changes, not opacity fades of whole sections.
- **Drags and flicks:** while held, follow the finger 1:1 (no tween). On release, hand off to a spring that keeps the release velocity (`animate(y, 0, { type: "spring", duration: 0.5, bounce: 0, velocity })`). Past bounds, rubber-band.
- **Accordions:** `:root { interpolate-size: allow-keywords }` so `height: auto` animates.
- **Wrong input:** shake (translateX 0, −10, 10, −6, 6, −3, 0 px over 360 ms) as well as turning red.

## Performance

- Animate `transform` and `opacity` only, never `top`/`left`/`width`.
- `will-change: transform` on elements that stutter.
- Turn transitions off during theme switches (`.theme-switching * { transition: none !important }`).

## Navigation transitions: pick by relationship

Motion tells people where they went and what changed. Without it they miss changes between screens that look alike (change blindness). Using one transition for everything, or an instant swap, is the AI default.

| Relationship | Transition | Use for |
|---|---|---|
| Same level, structure stays (**context**) | Content cross-fades in place; tab bar, header and search never move | Switching tabs, applying a filter, a state update |
| Deeper level (**drill**) | The list pushes out to the left as the detail slides in from the right (~300 ms); Back reverses it | List → item, feed → post, summary → full view |
| Same object, new state (**continuity**) | The element morphs from its slot to its new size and position (shared element); the rest fades | Card → full screen, mini player → full player, grid item → product page |

- **Tabs:** the underline stretches toward the new tab (leading edge first, trailing edge catching up) and ends at the new label's width. The content slides the same way, ~300–400 ms. Search and the tab row stay still.
- **Choreograph, don't just play:** chrome leaves toward its own edge (header up, tab bar down). The hero element morphs first; secondary content fades and rises 100–200 ms later, staggered by importance. The previous layer blurs (~20) and dims for depth. The whole sequence takes ~0.6–0.8 s; closing reverses it exactly.
- **Containers before contents:** a button grows as an empty pill first; its icon and label fade in once it has settled, so text never squashes.
- **Easing:** a custom strong ease-out (a fast start and a long settle, e.g. `cubic-bezier(0, 0.86, 1, 1)`-like curves) instead of the default. Spinners are the exception: they rotate linearly.
- **Write the brief:** which element moves, in which direction, what stays still, the duration and the easing. "Add a nice transition" gets you the default.

## Skip motion entirely

- On things used all day (no hover animation on a list someone scans 200 times a day).
- On anything the arrow keys move.
- When `prefers-reduced-motion: reduce` / Reduce Motion is on: swap movement for fades or nothing.
- On touch screens, put hover effects inside `@media (hover: hover) and (pointer: fine)`.
- To fix hover flicker, move a child on hover, not the hovered element itself.

## Vocabulary (so you can ask for an effect by name)

Zoom through · pop-in · liquid transition · count-up · particles · mask transition · kinetic typography · shape morph · parallax · glitch · burst · shape transition · typewriter · motion trail · flip · liquid motion · line draw · overshoot · light sweep · impact shake.

High-craft transitions models skip unless asked: 3D tilt · number pop-in with staggered digits · text state swaps (Publish → Publishing → Published) · confetti burst · gooey "+" reveal (actions stretch out of the button like liquid) · icon swap with blur · success check that draws itself · avatar group hover (neighbours lift too) · card stack hover with a spring overshoot · input clear with a dissolve · skeleton loader that reveals into content · text reveal with a soft shadow under each word · shimmer text for "thinking" states · dropdown that grows from its button and morphs between menus · toast open/close · like button with scattered particles · edge glow on focus · blurred cross-fade between states.

These belong in brand moments (a hero, a launch page, a success screen), not in everyday controls.
