# Great mobile design (iOS, Android, React Native, Flutter)

Mobile slop is usually web slop pasted into a phone: a gradient background, a centred card floating in the middle, "Welcome Back! 👋", three buttons of equal weight, and a spinner. Native apps feel good because they use the platform and give **physical feedback** for every touch.

## Screen structure

- **One job per screen, one primary action.** Put it at the bottom, in the thumb zone, full width, above the safe area. Secondary options sit below it as quieter text ("or continue with Apple / Google").
- **Theme from context, not from a gradient.** A flight app's login shows the sky through a plane window; a running app shows the evening route. Ask "what does the user see when they use this?"
- **Use native containers:** bottom sheets for choices and details, full-screen push for new tasks, alerts only for destructive confirmation. Not centred web modals.
- **Respect safe areas, the notch and the home indicator.** Never put tap targets under the home indicator.
- **Keyboard:** the screen moves so the focused field and the primary button stay visible. Return key moves to the next field, and on the last field it submits.

## Touch and feedback

- Targets ≥ 44 × 44 pt (iOS) / 48 × 48 dp (Android), even when the icon is smaller.
- Every tap answers within 100 ms: press state (scale 0.97 or highlight), plus haptics for meaningful moments (selection tick on pickers, success on completion, error buzz on a wrong code). Don't buzz on everything.
- Pair sound and haptics with something visible (redundancy gain); never sound alone.
- Gestures: flicks hand off to a spring that keeps the release velocity; scrolling past either end rubber-bands with resistance that grows the further you pull, then springs back.
- Pickers and dials: the whole width drags (Fitts's law), values snap to whole steps, numbers slide rather than swap, and only the changed digit moves.

## Forms, auth and verification

- **Login:** a single clear CTA; passkeys / Sign in with Apple / Google as secondary; correct content types so the OS fills them (`textContentType="emailAddress"`, `"password"`, `"newPassword"`; Android `autoComplete="email"`, `"password"`).
- **OTP / verification codes:** say where the code went ("Sent to +1 (415) 555‑0132"); large tabular digits in six separate tiles with enough contrast to see, the active tile highlighted with a caret; **autofill from SMS** (`textContentType="oneTimeCode"` on iOS, `autoComplete="sms-otp"` on Android; `autocomplete="one-time-code"` on web); **auto-submit when the last digit lands**, so there is no "Verify" button; a wrong code shakes the field (translateX 0, −10, 10, −6, 6, −3, 0 over ~360 ms) plus haptic and a red state; success shows a check mark, then moves on.
- **Passwords:** one hint line ("8+ characters with a capital, a number and a symbol"); a strength outline that closes into a full shape when strong (no "weak/strong" label needed); a monospace reveal so each dot morphs into its letter; catch common passwords inline; suggested passwords chunked into small groups.
- **Defaults from what the phone knows** (Tesler's law, recognition over recall): now for date/time, the last spot or item used, recents as chips above a search field, location for "nearby". The user confirms instead of typing.
- **Ask for the minimum at sign-up**; profile questions later, when they unlock something.
- Validation: reward early (progress appears as soon as you type), punish late (errors wait until you've finished the field).

## Lists, loading and state

- Skeletons that match the real layout, not spinners.
- Optimistic updates: the heart fills immediately and the count rolls (128 → 129) with a small burst; sync in the background, roll back on failure.
- Pull to refresh with a spring; never block the whole screen to refresh.
- Empty states say what will appear and give the action that fills them.
- Errors: what happened + retry, inline where it happened.
- **Success is a screen, not an `Alert`** (peak-end rule): show the thing that was made (the saved session with its numbers and photos, the booking, the receipt) with a success haptic and the next action. System alerts are for destructive confirmations only.
- First run: no coach-mark tour. Teach in the empty state, next to the control ("Tap + to log your first session").

## Motion on mobile

- Springs, not durations, for anything the finger moves. No bounce on everyday UI (bounce: 0); a little overshoot only for delight moments.
- Shared-element transitions: the tapped item becomes the next screen's header (reuse the same `layoutId` / hero tag).
- Steppers and onboarding: slide in the direction of travel.
- Respect Reduce Motion (iOS) / Remove animations (Android): replace movement with fades.

## Visual details

- Dark mode: lighter surfaces for elevation; shadows barely show.
- Dynamic Type / font scaling: layouts must reflow at the largest sizes; never fixed heights on text.
- Use the platform's system font unless the brand has a real typeface; then use it with care at small sizes.
- Icons: one set (SF Symbols on iOS, Material Symbols on Android) matched to the text weight.
- Materials with a reason: privacy glass over a password field, not glass everywhere.

## Paywalls (score 0/10 → 10/10)

Each step adds conversion; do them in this order:

1. Bare plan list + feature bullets + CTA = 0/10.
2. Pre-select the yearly plan and show what's included.
3. **Outcome headline in the user's goal** ("More muscle by April") with a projected date from their onboarding answers, and a photo of the outcome.
4. Yearly vs monthly with the saving shown (price anchoring); per-week or per-day framing.
5. **"What it costs" comparison** against the alternative (a personal trainer, a course).
6. **Social proof:** real reviews with names; ratings with the count ("4.7 ★ from 5.6M ratings").
7. **FAQ** answering the fears: "Can I get a refund?", "What if I forget to cancel?"
8. Trial timeline: today → reminder before charge → charge date; "Cancel anytime before X, no charge".
9. **Repeat the CTA after every section** (sticky bottom button).
10. Restore purchases, terms and privacy links, visible and tappable.

## App Store / Play screenshots

- The first three screenshots carry the hook, the proof and the best feature; most people never see the rest.
- One short headline per screenshot (they show up tiny in search). A big hook can split across two neighbouring screenshots so it forces the swipe ("IF IT'S NOT ON STRAVA, / IT DIDN'T HAPPEN.").
- Build them from things the brand already owns (its colours, font, mascot, UI pieces) so they're recognisable without the logo.
- One visual thread across all of them (one route line, one sunset, one light source) so swiping feels like progress. Let it cross the panel seams, so the set reads as one continuous scene.
- Let the mascot or subject break out of the panel edge and overlap the seam.
- The slop version: a purple or generic gradient behind a phone centred in every panel, with a long generic headline ("Master Any Language Effortlessly"). Fill the panels with the brand's own colour instead, with a short headline and one continuous scene.
- Use the words your users already say; put real authority (awards, rating counts) near the top.
