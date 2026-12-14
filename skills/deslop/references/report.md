# The slop report

When the user asks for an audit, a review or a report, or asks "what's wrong with this UI", write a report. Write one at the end of a deslop pass too (before → after). The report is a file the user can keep and share, not just a chat reply.

**Save it to `.deslop/report.md`** (add the date to the file name if one already exists), link it in your reply, and give a 3-line summary in chat. Don't edit the UI while auditing unless the user asked for fixes too.

## How to gather findings

1. Read `.deslop/brief.md` if it exists. Findings are judged against this product, not against taste.
2. Run the scanner with the markdown output and paste its table into the report:
   `node scripts/slop-scan.mjs <dir> --md`
3. Read each screen against slop-catalog.md, ux-laws.md (the flow audit), design-system.md (the consistency pass) and components.md (the recipe for each component on screen). The scanner can't see hierarchy, copy, imagery or flow; most of the report comes from this read.
4. Open the screens in a browser or simulator when you can, and say whether you did. A finding from code alone is marked "from code".

## The report, in this order

```markdown
# Slop report: <project or screen>, <date>

## Verdict
<One line: reads as designed / a few tells / reads as AI-generated.>
<Count of tells per screen. 3+ on one screen = rework that screen, don't patch it.>
<The single most important fix, in one sentence.>

## Fix first
| # | Where | What's wrong | Why it reads as AI or hurts use | Fix | Ref |
|---|---|---|---|---|---|
| 1 | `src/Home.tsx:42` (Home, action row) | Four identical filled buttons | Nothing is primary (Von Restorff) | Send filled; Add money and Request tonal; Statement behind More | components.md › Buttons |

## Should fix
<same table>

## Could fix (polish)
<same table>

## What's already good
<2–5 bullets. Specific: "Delete confirm names the invoice and the consequence", not "nice colours".>

## Scanner output
<the table from slop-scan --md>

## Not checked
<What you couldn't verify: not rendered, no device, no real data, no dark mode screenshot.>
```

## Ranking

- **Fix first:** blocks or misleads people: a broken primary action, contrast under 4.5:1 on text or buttons, a missing loading, error or focus state, a destructive action without confirmation, made-up stats or testimonials, layout that breaks on a phone. Also any screen with 3+ tells.
- **Should fix:** makes it read as AI or slows people down: default palette or fonts, several equal CTAs, dropdowns for a handful of options, centred card text, ad-hoc values off the system, generic copy.
- **Could fix:** polish: eased gradients, tinted shadows, slashed zeros, balanced headline wraps, motion timing.

## Rules for each finding

- **Point at the exact place:** file and line, plus the screen and the element in words.
- **Say why in one clause,** naming the law or tell where there is one. A finding that only says "looks off" isn't a finding.
- **The fix is concrete enough to do without asking:** values, copy, the component recipe. "Improve hierarchy" is not a fix; "Make 35m 37s the 32 px hero number, the other stats 14 px under muted labels" is.
- **One finding per problem.** Group repeats: "6 buttons, lines 12–80".
- **Keep it honest.** Don't pad the list to look thorough, and don't call something slop because it's popular. If the screen is good, say so and keep the list short.
