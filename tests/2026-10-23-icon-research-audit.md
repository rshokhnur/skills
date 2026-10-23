# Research coverage audit for icon-drawing

- **Date:** 2026-10-23
- **Why:** after three rounds of test-driven fixes, most new rules came from test reports rather than the research. The blur test, a core check in the sources, had been underused. This audit re-read every source against the current skill.
- **Method:** five Haiku subagents, each reading about 18 of the 90 source extractions in the private research repo against SKILL.md, CONSTRUCTION.md and SVG.md. Each reported three kinds of finding: rules the skill is missing, places where it contradicts a source, and evidence for the seven numbers that came from one test set. Before changing anything, the claims that would change the skill most were verified by hand against the source files.

## Verified errors in the skill

- **Posture statistic.** "55% against 84%" was presented as one comparison. The source compares GPT-4 reading SVG code (54.9%) with a vision model, LLaVA, looking at the render (84.1%). Reworded.
- **Path-count statistic.** "Accuracy halves between 2 and 16 paths" came from SVGenius, but it measures understanding of SVG (perceptual QA, 82.7% → 42.2%), not drawing. Reworded.
- **Lucide and Feather library cards.** They mixed frames: the square was listed at 18, which is its centre-line size; the outer size is 20. Corrected.
- **SVGO config.** It copied Lucide's `removeAttrs: (fill|stroke.*)`, which deletes `fill="currentColor"` from children, so every solid dot the skill tells agents to draw would vanish. Replaced with a stroke-styling-only pattern, plus a warning.
- **Revision rule.** "A fourth pass rarely converges" was unsupported; IntroSVG stopped at three without showing diminishing returns. The rule is now a per-idea budget, with minimal-diff edits (SVGEditBench).

## Single-set numbers, now with the sources' range

| Number | Test set | Sources | Now |
| --- | --- | --- | --- |
| Slash clear space | 0.65× stroke each side | ≈1× (Lucide, Octicons, Font Awesome one-sided) | Start at 1×, narrow only if the base stops reading |
| Punctuation dot | 1.15× | 1.0 (Lucide), 1.33 (Polaris), 2 for "?" (Phosphor) | Range 1–1.35× |
| Standalone dot | 1.5–2× | confirmed (Phosphor, Remix, OpenAI, Bootstrap, Untitled UI); Lucide/Feather/Tabler = stroke | Kept, with the "match those sets" note |
| Knock-out | stroke − 0.25 | confirmed by Polaris; full stroke in Heroicons, Phosphor, Iconoir, Bootstrap | Default kept, marked as contested, judged in the blur row |
| Gap minimum | = stroke | 1px at 1.5 strokes (Polaris, Octicons, GitLab); fixed 1.5 (Font Awesome) | Default kept, floor 1px when matching dense sets |
| Container symbol ≥ 7px, two-object 80–90%, 25% solid | from the test set | no source tests them | Stay as calibrate-per-set defaults |

## Missing rules added

- **Variants:** mirroring for right-to-left languages (Apple, Fluent), and a dark-theme variant with a lighter stroke (Material's grade axis).
- **Construction:** 15° angle steps after 45° (Carbon, GitLab, Phosphor); odd-stroke-on-even-canvas parity at 12 and 16 (Bjango, Radix, Icons8); an arrowhead apex fillet (OpenAI); small modifiers drawn solid (Fluent).
- **Filled variants:** an exception allowing a detached band when filling merges features (Heroicons, Bootstrap).
- **Metaphors:** platform-specific conventions (iOS vs Android share), never inventing new arbitrary symbols (NN/g), comparing 2–3 candidate metaphors as plans (Chat2SVG), and trend symbols that drift (the sparkle now reads as AI).
- **Blind test:** no priming wording, and a "which looks least like the others?" question for the whole row (NN/g).
- **SVG and checker:** curve continuity (Lucide); nonzero fills for font pipelines (MDN); round at export; `<text>`, `<image>`, `<style>` and `vector-effect` added to the forbidden list (RLRF, MDN). The checker now errors on `vector-effect`, with a new regression case (26/26 pass).

## Considered and not adopted

Other sets' house styles were reported as "contradictions": square caps (Material, Carbon), sharp inner corners (Atlassian, Phosphor), a 1.5 stroke at 24 (Fluent, Heroicons), a circle equal to the square (Tabler, Bootstrap), and no pixel snapping (Spectrum 2). These are style choices, not errors. The skill's default is the user's chosen style, and the library cards and the match-the-set rule handle every other set.
