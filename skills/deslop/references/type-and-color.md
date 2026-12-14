# Type and colour

## Fonts

The default fonts AI reaches for are a tell on their own. Avoid as the main typeface unless the brand already uses them:
**Inter, Roboto, Arial, Geist, Space Grotesk, Bricolage Grotesque, Instrument Sans, Instrument Serif, Fraunces, Playfair Display, JetBrains Mono, Space Mono.**

Pick by the feeling the product needs (many are commercial; check licences, and fall back to a free face in the same family where noted):

| Feeling | Options |
|---|---|
| Clean Swiss | ABC Diatype, TWK Lausanne, Switzer*, Saans, Areal, Strichpunkt Sans |
| Friendly | Studio Feixen Sans, PP Mori, Aeonik, Degular, GT Walsheim, Circular |
| Some personality | Apfel Grotezk*, Aktiv Grotesk, ABC Favorit, Familjen Grotesk*, ABC Monument Grotesk, ABC Oracle |
| Techy / mono | ABC Diatype Mono, Söhne Mono, GT America Mono, IBM Plex Mono*, Commit Mono*, Departure Mono* |
| Vintage | Editorial New, ABC Arizona, ABC Marist, Concrette, GT Super, Blazeface |
| Modern serif | Tiempos Fine, Reckless, Signifier, Canela, Luperca, Domaine Display |
| Soft serif | EB Garamond*, Exposure, GT Alpina, Mioya, Tiempos Text, Lyon Text |
| Fun | Gautreaux, Hobeaux, Obviously, Absans, GT Maru, 5by7 |

\* free or open licence.

On mobile, the system font (SF Pro / Roboto) is the right default for UI text; spend the brand typeface on headlines.

Rules: one family (or one display + one text face) per product. Mono only for code, IDs and numbers. Emphasis by size and weight, not random italics.

## Colour: the accent method

1. **Base colours from the product's world.** Two or three swatches from one family: a background (≈60%), a secondary surface or text colour (≈30%).
2. **One accent (≈10%)**, contrasting in temperature: warm page → cool accent, cool page → warm accent. Use the colour wheel; the complement or a split-complement works. A darker or duller shade of the base's own hue fails: oxblood on a blush base reads boring, jade on it reads expensive. The one same-hue exception: on a one-hue page, a much brighter, more saturated version of that hue, on the product only (pale gold page → glowing gold).
3. **The accent is often already in the product.** Pull it from the hero photo or the object (glacier blue from the ice; velvet green from the chair). Or let it show what the headline promises: FIZZY → lime fizz; "The sky indoors" → glowing galaxy cyan.
4. **The accent goes on whatever you're selling**: the primary CTA, the product, the price. Nowhere decorative. It may also colour **one headline word**: the word that names the subject or product (GLACIER, MIDNIGHT, LAYERS). That's colour on the word that carries the meaning; the italic-word tell is style on a random one.
5. **Scale it to the brand's tone.** Luxury gets a small touch of glow on the product (a watch dial). A loud brand on a loud base (lime + black) can take a second loud colour (hot pink) as its accent.
6. **Less is more.** If the accent appears in more than two or three places on a screen, it stops working (Von Restorff: the one thing that's different is the one people remember).
7. **Don't pick an accent just because you like it.** It must fit the base colours and the subject.

**The recipe in one line:** two tinted neutrals (one light, one dark, both leaning toward the subject's hue) + one saturated accent taken from the subject, used on one or two elements only (usually the primary button and the thing being sold). The two neutrals alone look grey and unfinished; the accent is what makes the palette.
- Greek hotel: whitewash + olive → bougainvillea pink on the flowers and the booking button.
- Matcha shop: rice white + deep plum → matcha green.
- Bakery: butter yellow + chocolate → cobalt.
- If a third neutral, a second accent or a "success green" is fighting the accent for attention, remove it.

Examples that work:
- Crepe paper (bg) + deep teal + hibiscus pink accent → a jazz night poster.
- Bone + iron brown + clay → ceramics studio "Fired twice".
- Prussian blue + ivory + saffron accent → a gymnastics final.
- Dusk blue + midnight navy + sunset orange splash → "Done by morning."
- Chalk white + jet black + electric lime on the product → a golf training device.

## Palette mechanics

- Build in OKLCH. Keep lightness steps even.
- Tint neutrals toward the brand hue.
- Alpha borders and dividers.
- Check contrast for every text/background pair (4.5:1 body).
- Dark mode is a separate palette, not an inversion: lighter surfaces for elevation, slightly desaturated accent.

## Styles worth doing on purpose (not by default)

- **Neo-Swiss:** big sans title, strict grid, one B&W photo, one loud colour; add grain, a huge title, foreign script used as shape.
- **Editorial:** a real serif, generous margins, real photography. Wrap text around images and shapes (`shape-outside`; Pretext for moving shapes) instead of rectangular blocks.
- **Name a print genre, not "modern/clean":** Mexico '68 optical art, NASA graphics standards manual, Braun/Dieter Rams, VHS covers, jet-age airline posters, Koichi Sato gradients, one-colour perfume ads, '50s Fortune covers, Googie signs, Dark Deco.
- **Background treatments:** a flat colour field is still a valid default. When the subject suggests a texture, pick one from it: felt, fluted glass, thermal gradient, water ripples, speckled graphite, single-hue landscape, blueprint grid (engineering), halftone, grainy gradient, grass (outdoors), paper, contour lines, cloud sky, lens distortion, stippled gradient, square-dot grid, blurred photo, iridescent shapes, impressionist painting. Keep it to one hue with low internal contrast so text stays readable (see web.md).
- Retro/technical (dithering, dithered images, pixel type, pixel mosaic, ASCII): only when the brand is about it, and then fully committed. Otherwise they're tells.
