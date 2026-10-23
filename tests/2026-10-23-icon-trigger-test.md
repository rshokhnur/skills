# Trigger test for icon-drawing

- **Date:** 2026-10-23
- **Skill tested:** `icon-drawing`, after the production polish
- **Method:** five fresh subagents with the same skill roster as a user session. Each got a natural task without the skill being named, and was told only to invoke whichever skills apply and report which. This is the same method as tests/2026-09-09-trigger-test.md.

| # | Task (paraphrased) | Expected | Invoked | Result |
| --- | --- | --- | --- | --- |
| 1 | "Our app uses Lucide; there's no baby-stroller icon, make one that fits" | `icon-drawing` | `icon-drawing` | pass |
| 2 | "The settings gear looks darker and chunkier than the other little symbols, I can't tell why" (no icon vocabulary) | `icon-drawing` | `icon-drawing` (named review mode and the blur test) | pass |
| 3 | "I need a selected-tab version of this bell" (SVG attached) | `icon-drawing` | `icon-drawing` (named the closed-body rule and `--pair`) | pass |
| 4 | "Padding on our pricing card feels cramped and the corner radius looks off" (negative control) | not `icon-drawing` | `emil-surfaces`, `emil-design-foundations` | pass |
| 5 | "Design a logo mark for my coffee brand, usable as an app icon" (negative control) | not `icon-drawing` | none; cited the skill's own exclusion of logos and app icons | pass |

**Result: 5/5.**

- **Case 2** is the important positive: it used no icon vocabulary ("little symbols", "chunkier"), and the skill still fired.
- **Case 4** confirms the description fix from 2026-10-15. Generic CSS words ("padding", "corner radius") were prefixed with "icon" in the trigger list, and the skill now stays out of ordinary layout work.
- **Case 5** shows the "Not for…" clause doing its job, as it did for `ux-writing` in the first trigger test.
