# End-to-end test of icon-drawing: drawing in code

- **Date:** 2026-10-23
- **Skill tested:** `icon-drawing`, after the research audit, which added rules that no test had yet exercised
- **Run by:** a fresh agent with the skill loaded, drawing from scratch in SVG code. The checker, contact sheets, in-app browser rendering and a blind subagent were all used.
- **Task:** `new set: bell, bell-off, send` in the default style. Each icon needed a 24px line version, its filled sibling and a 16px version, plus right-to-left mirrors where the skill calls for them.

## Result

- **Bell and bell-off:** pass at every size and in every variant. The checker is clean, `--pair` matches, and the blind names are "notification bell" and "bell with a slash, mute". At 16 the 1× slash clear space created a gap problem near the clapper; one revision pass, written as a one-line diff, fixed it.
- **Send (paper plane): partial pass.** Following the confusables row ("no inner fold") produced a dart that the blind namer read as a "location/navigation arrow", which is Feather's navigation icon. Adding a fold line fixed most of that (65% pick in the look-alike test). A fold running into the tip clumped at 1.53× in the blur test; starting it one gap back fixed that. It still reads "navigation or send" at 24, so it ships with a label.
- **The RTL mirror** passes the checks but reads as a mouse cursor.

## Skill fixes from the run's feedback (14 items)

| # | Finding | Fix |
| --- | --- | --- |
| 1 | The paper-plane confusables row was backwards; it came from test #2, where a floating fold read as a minus | The row now says: a fold from the notch that stops one gap short of the tip; still label it |
| 2 | Mirroring broke arcs; no 16px formula, no name, a new look-alike (cursor), and the mirror primed the blind namer | size − x, flip arc sweep flags, name `-rtl`, blind-name mirrors in a separate run |
| 3–4 | Slash length vs overrun conflicted; the cut measurement and leftover fragments were undefined; "stops reading" had no test | Corner-to-corner length wins; measure perpendicular centre-line to centre-line; drop fragments under 2× stroke; "stops reading" = the blind namer can't name the base; shorten a hooked detail in the plain icon too |
| 5 | Slashed copies stood out in filled rows | The family check ignores exact copies |
| 6 | "Rim plus one gap" made cuts impossible on thin shapes | The rim is one line stroke of solid; lines touching the edge become inner slots |
| 7 | A line running into an acute tip clumped | New rule: stop at (stroke + gap) / sin(half the tip angle) from the tip |
| 8 | No 16px factor; padding units confusing; the 16 masters needed their own run; the tree only tested counters | ×2/3 for 16; padding is in 24-grid px (1 at 16 → 1.5); own checker run per size; the tree tests gaps to modifiers and slashes |
| 9 | Two stroke defaults; nothing to calibrate against in a new set | Stand-in label (system-ui 14 regular). Both calibrations so far landed at 0.075; the table's 2 suits medium-weight text |
| 10 | The centroid rule pushed a corner-to-corner dart off the canvas | Long diagonal shapes are centred on their box |
| 11 | Blind naming was pass/fail only; unclear whether a new feature counts as a new idea | Scoring: first = pass, among alternatives = partial (must win the look-alike test, then label), absent = fail. Same metaphor = revision budget; new metaphor = new budget |
| 12 | `--pair` compared bounding boxes only | The checker now compares the whole silhouette (counters filled) and errors above 3% difference, with a regression case for "same box, different outline". Mixed stroke and fill files in a set are now info, not a warning |
| 13 | No recipe for offsetting cubics into a filled silhouette | Build closed bodies from arcs and lines when a filled variant is planned, or derive it in Figma |
| 14 | Unclear whether the slash is a small modifier | It isn't; it stays a line |

**Not exercised:** dot sizes and a slot modifier (none of the three icons has one), and Paper.
