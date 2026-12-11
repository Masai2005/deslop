# Worked examples: before → after

Use these as the bar. If your screen looks like a "before", rework it.

## 1. Login screen (flight tracker)

**Before:** purple→pink blurred blobs, a centred white card, "Welcome Back! 👋", email + password, three equal buttons (Log in / Google / Apple), a spinner.

**After:**
- Background from the product's world: the sky seen through a plane window.
- Title says the product: "Log in to Window Seat".
- One primary "Log in" button; "Or log in with" Microsoft / Apple as small secondary buttons below.
- Fields with correct autofill types.
- Motion: the window frame transitions into the form with a short blur, not a fade.
- Success is in context: the screen becomes a boarding pass (SFO → JFK, seat 23A) instead of "Success!".

## 2. Phone verification (OTP)

**Before:** lavender gradient card, Title Case "Verify Your Phone Number", an emoji badge, two lines of explanation, six empty boxes, a gradient "Verify Code →" button, "Code expires in 04:59".

**After:**
- Neutral surface, sentence case "Enter the code", "Sent to +1 (415) 555‑0132".
- Big tabular digits; secondary text quieter but readable.
- The code autofills from SMS (iOS `oneTimeCode`, Android `sms-otp`, web `one-time-code`).
- **No button:** it submits when the sixth digit lands. An iridescent ring animates while it checks, then a check mark and "Verified".
- Wrong code: shake + haptic + red, digits clear, focus returns to the first box.

## 3. Post action row (like / comment / share)

**Before:** static icons; tapping like waits for the server, then swaps the count.

**After:** hierarchy in the row (like is the primary action); tap → heart fills red immediately with a small particle burst; the count rolls 128 → 129 on the changed digit only; unlike reverses cleanly; sync in the background, roll back on failure.

## 4. Landing page

**Before:** cream background, Instrument Serif headline with one italic word, a pill above the headline, a glow behind it, three icon cards, a made-up stat row, every section fading in.

**After:** two base colours from the subject (dusk blue + navy), a real photo (the city skyline at dawn), a short specific headline ("Done by morning."), one CTA, one sunset-orange accent on what you're selling, the product shown instead of described. Nothing animates on scroll.

## 5. Athlete / portfolio page

**Before:** the biggest thing on the page was the number 29; two buttons and four links; blue used everywhere.

**After:** the person and his name are the biggest thing (visual hierarchy); one button and three links (Hick's law); blue only on his suit and one button (Von Restorff); a loading sequence of five start lights filling up instead of a spinner (goal-gradient); the cursor reveals only part of the helmet, so people keep exploring (Zeigarnik); the scroll ends inside the helmet (peak-end).

## 6. Paywall

See the 0 → 10 ladder in mobile.md: outcome headline with a projected date, yearly pre-selected with savings, cost comparison, real reviews, FAQ about refunds and forgetting to cancel, trial timeline, CTA repeated after each section.

## 7. Animation details (A/B "taste test")

- "Added to cart" toast: ease-out ✓, ease-in ✗.
- Menu button on a dashboard: menu grows from the button ✓; a whole sidebar sliding over the page ✗.
- Card hover: scale 1.02 over 150 ms ✓; 1.05 over 300 ms ✗.
