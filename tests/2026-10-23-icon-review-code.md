# Test #3 for icon-drawing: review mode on a code icon set (portfolio site)

- **Date:** 2026-10-23
- **Skill tested:** `icon-drawing`, after the production polish
- **Run by:** a fresh agent with the skill loaded. It was strictly read-only on the project and worked in a scratch folder.
- **Subject:** the custom UI icon set of the portfolio site: 18 icons in a TSX glyph map. They are outlined Figma exports with a separate master at 16, 20 and 24 (54 files in total), plus two hand-coded live-stroke icons. This is the first test in code, the first in review mode, and the first on a set the skill didn't draw.

## What the review found in the set

- **Broken→Off:** a loading spinner used at rest as the "show more" icon. A blind namer read it as "loading or refresh". Recommendation: the set's own chevron-down.
- **Off:** the printer is the darkest icon in the blur row at every size: three stacked closed shapes, with one-stroke counters that clog at 16.
- **Off (low confidence):** the sun's short rays at 16 read as speckle.
- **Rough:** close and volume use `<g transform="scale()">` and live strokes inside an otherwise outlined set. Also: two volume arcs nearly touch at 16, the speaker toggle grows 0.39px on swap, and every export has 5-decimal coordinates.
- **Held up:** blind naming 18/18, consistent stroke per master, ink boxes that match across masters, and correct optical offsets on play and sun.

## What the run found in the skill (13 items) and the fixes

| # | Finding | Fix |
| --- | --- | --- |
| 1 | Outlined sets: the checker reported no stroke, so Step 0's "read the stats" couldn't be followed | The checker now estimates the stroke of outlined geometry (`stroke ≈ 1.52` against the real 1.5) per file and as a set median; Step 0 says to read it |
| 2 | Fill density lumped open and closed glyphs (check and chevron read "light") | Open/closed split now applies to fill sets too (open = no nested contours and thin) |
| 3 | Transforms and mixed fill/stroke children produced nonsense numbers ("ink covers 0%", ink leaving a 16 canvas) | Geometry checks are skipped when a transform is present, with a note; stroked children of fill-root icons are measured as strokes |
| 4 | Rule 5 had no review severity, so a checker ERROR on component code read as Broken | Severity scale: source hygiene that doesn't change the render, transforms included, is Rough; the fix belongs in the export pipeline |
| 5 | Multi-master sets: blur and dark rows were always 24px | Blur, dark and blind rows use the files' own canvas size; review says to run once per master size |
| 6 | Blur σ was 1.5 in the docs but 1.2 in the HTML sheet | σ = 1/16 of the canvas in both sheets and all docs |
| 7 | Blind row had no numbers; answers couldn't be mapped back; the look-alike step didn't say who picks pairs in a review | Blind rows are numbered and the checker prints the number → file map. In reviews, the look-alike is the icon the blind namer confused it with |
| 8 | "Zoomed crop" impossible: browser zoom crops without magnifying, screenshots are downscaled | Set the viewport to the screenshot width for 1:1 captures; CSS zoom only for inspecting geometry |
| 9 | Severity conflated an unlabelled unreadable glyph with a labelled wrong metaphor | Broken = wrong metaphor with no label; a wrong metaphor beside a label is Off |
| 10 | Which padding to pass for a mixed set | The majority padding; overshooting pointed, radiating and wide icons are exempt |
| 11 | Precision WARN on 54/54 export files | Reported once at set level when most files share it, pointing at SVGO in the export step |
| 12 | No recipe for extracting icons from TSX or glyph maps | SVG.md "Extracting icons from code": render, don't hand-convert; one file per icon per size; keep what ships |
| 13 | Open arcs and keylines unclear | CONSTRUCTION.md: open arcs and spinners use the circle keyline of their full circle |

## Not changed, deliberately

The density numbers can't separate the printer (31% coverage, a real problem) from mail (29%, fine). The reviewer told them apart in the blur row. Numeric density stays a coarse net, and the docs say the visual blur row decides close cases.
