# Construction: the numbers

The tables and rules every icon is built from. SKILL.md owns the process; this file owns the values. All values are at a 24 canvas unless a size column says otherwise.

## Default style (when no set exists)

This is the user's chosen house style, modelled on OpenAI's product icons, measured across about 900 shipped glyphs. It is Lucide's skeleton made quieter: the same 24/2px round-terminal base, with larger concentric corners, solid tiny details, softer forms, and evenly distributed ink.

| Property | Value | Why |
| --- | --- | --- |
| Canvas / live area | 24 / 20 (padding 2) | Keeps icons clear of their container edge; it matches Material, Fluent and OpenAI |
| Stroke | 2, centred, one weight everywhere | Internal lines too. Weight is never used for hierarchy inside a glyph |
| Caps / joins | round / round | Soft terminals give the friendly, quiet feel |
| Keylines (outer edge) | circle Ø20 · square 18 · portrait 16×20 (or 18×20) · landscape 20×16 (or 20×18) | Material, Fluent and OpenAI agree exactly. The circle is about 111% of the square, which equalises area |
| Container corners | outer 3 / inner 1 (centre-line radius 2) | Concentric: outer = inner + stroke. Large radii are what make the set quiet |
| Small shapes (< 8px) | centre-line radius 1 (outer 2) | A radius 2 would swallow a short side |
| Junctions (3+ lines meeting) | sharp | Rounded multi-line junctions render inconsistently across sizes |
| Minimum gap | 2 (equal to the stroke) | A gap smaller than the stroke closes up at 16px |
| Dots and tiny details | solid. Standalone dots (more, bullets, eyes) 1.5–2× stroke (Ø3–4 at 24; Phosphor, Remix, OpenAI, Bootstrap); punctuation dots inside a glyph (! ? i) 1–1.35× stroke (Lucide 1, test set 1.15, Polaris 1.33) | Outlined tiny details clog. A punctuation dot much heavier than its stem looks like a separate object. Lucide, Feather and Tabler make every dot = stroke; match them when extending those sets |
| Arrowheads | 90° chevron, arms 5.3–7 per axis (Lucide 7, OpenAI 5.3), joined to the shaft at its end; at 24 the apex's inner corner gets a 1.5 fillet | Long enough to read at 16; the fillet keeps the apex from clogging |
| Angles | 45° first, then 15° steps (30°, 60°, 75°); never arbitrary | Diagonals at 45° render evenly; 15° steps keep the rest of the family consistent (Carbon, GitLab, Phosphor) |
| Forms | flat, front-facing, soft (a gear is a rounded lobed flower, star tips rounded). Organic objects (food, body, nature, clouds) use continuous curves that pinch in between parts, never stepped rectangles | No perspective; no mechanical teeth. Correct corners on a stepped outline still look blocky on an organic object |
| Detail | 1–3 parts typical; 4–6 only for complex metaphors (repeats count once) | The user's bar: simple at one glance |

**Optional corner smoothing.** OpenAI smooths the dominant container corners (iOS-style continuous curvature). Apply Figma's corner smoothing at about 60% to containers of 14px or more when drawing in Figma, then check the exported SVG: Figma approximates smoothing on export. For sets that make smooth corners part of their look (Untitled UI, Hugeicons), every rounded rectangle must use the same construction. In hand-written SVG, use plain arcs; the difference is invisible at 24px.

## Per-size table (default style)

Each size starts from the 24 master's skeleton and is checked and fixed as its own icon. In the default table, weight steps by 0.25 and grows more slowly than the canvas, so small sizes are relatively heavier and don't look faint.

**Calibrate the stroke against the text.** The table is a starting point. Render the icon at the size used beside body text (usually 20) next to a real label. With no product yet, use a stand-in label in system-ui at 14px regular. Two calibrations so far (a 54-icon set and an end-to-end test) both landed at 0.075 of the canvas against regular-weight text, lighter than the table; the table's 2 at 24 suits medium-weight UI text. The stroke should match the label's stem weight. If it reads bold, step down by 0.25 and scale the other sizes by the same ratio of stroke to canvas (for example 1.5 at 20 → 0.075 → 1.8 at 24, 1.2 at 16). The set's own strokes then override the table. Re-run the checker afterwards: a thinner stroke only widens gaps.

| Canvas | Stroke | Padding | Circle Ø | Square | Container radius (outer) | Gap min | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 12 | 1 | 1 | 10 | 8 | 1.5 | 1 | Status only, never interactive |
| 16 | 1.5 | 1 (round) / 2 (square) | 14 | 12 | 2.25 | 1.5 | Dense UI, beside 13–14px text |
| 20 | 1.75 | 2 | 16 | 14 | 2.5 | 1.75 | Default desktop UI, beside 14–16px text |
| **24** | **2** | **2** | **20** | **18** | **3** | **2** | **Master; touch UI, toolbars** |
| 32 | 2.5 | 3 | 26 | 24 | 3.5 | 2.5 | Large controls, empty states |

- **Odd stroke on an even canvas.** A 1px stroke on 12 or 16 straddles two pixels when centred on the canvas centre. Put its centre-lines on .5, give enclosing circles an odd diameter (11 at 12, 15 at 16), or tilt the detail (Bjango, Radix, Icons8).
- **Snapping at fractional strokes.** At 1.5 and 1.75, put the outer edge on a whole pixel. The centre-line then lands on .75 or .875, and that is correct (Polaris, Fluent, OpenAI).
- **When to redraw a small size.** Scaling the 24 by the canvas ratio works as a start when the stroke ratio is constant, because every gap scales with it. Small shapes next to each other still tangle (two hills become an "M"), so check each one. At 16, drop any detail whose counter would fall under 1.5, and merge or remove repeats (three lines become two). Ask before shipping 12px versions of anything except status marks.
- **When fixed sizes are impossible.** If the stack can only scale one file, ship the 24 master and say so; it is the one sanctioned exception to checking each size.

## Library cards (when matching a known set)

Confirm these against three real icons before drawing. Libraries change.

| Set | Canvas / stroke | Padding | Keylines (outer) | Corners | Caps / joins | Dots | Delivery and notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Lucide | 24 / 2 | 1 (circle reaches 1..23) | outer: circle Ø22 · square 20 (rect 3..21 centre-line) | radius 2 (≥8px), 1 (<8px), 2.41 where diagonals meet at 90° | round / round | = stroke (`h.01`) | live strokes; primitives allowed; 3 decimals; gap 2 |
| Feather | 24 / 2 | 1 | outer: circle Ø22 · square 20 | radius 2 | round / round | = stroke | Lucide's ancestor; sharper corners |
| Tabler | 24 / 2 | 1 (square outer 2..22) | keylines are centre-line guides | radius 2 | round / round | = stroke (`l.01 0`) | paths only, no `z` in outlines; filled = outline's outer edge |
| Heroicons outline | 24 / 1.5 | 2.25 | circle r9 → Ø19.5 | radius ≈ 1.5× stroke | round / round | small ellipses | 0.75 coordinate grid; separate 20 (mini) and 16 (micro) solid sets |
| Phosphor | 16 master (256 units) / Regular 1 at 16 → 1.5 at 24 | ≈ 1.5–2 at 16 | circle 1px larger than square at 16 | centre-line r0.5 at 16; inner corners go sharp | round / round | 1.5× stroke | outlined fills; six weights share one skeleton; fill = Regular's outer edge |
| Material Symbols | 24 / 2 (weight axis) | 2 | circle 20 · square 18 · rect 20×16 | exterior 2, interior square (Outlined); Rounded theme differs | square terminals (Outlined/Sharp) | — | variable font; optical sizes 20/24/40/48 |
| Fluent 2 | 24 / 1.5 (20/16: 1, 32: 2) | 2 | circle 20 · square 18 | rounded | round / round | — | every size drawn separately; Regular + Filled (filled = selected) |
| Polaris | 20 / 1.5 | 2 (16 safe, nothing outside) | circle 14 · square 13 · rect 14×12 | 1–3 by object roundness | round | solid | one stroke edge on the pixel grid; 0.25 nudges; knock-outs 1.25 |
| SF Symbols | font glyph, 9 weights × 3 scales | margins, not padding | centred on cap height | — | — | — | not extendable as SVG: build custom symbols with Apple's template, outlined, 3 masters with matching paths |

## Keylines and optical size

- **Circles are drawn larger than squares.** A circle of the same width has 78.5% of a square's area, so it looks smaller. Area matching gives Ø ≈ 112.8% of the square's side. Grids land at 108–114%: Material, Fluent and OpenAI 20/18 = 111%, Font Awesome 16/14, Polaris 14/13.
- **Rectangles.** The long side matches the circle (20); the short side drops to 16. The more elongated the shape, the more of the live area it may use.
- **Pointed and radiating shapes overshoot.** Stars, warning triangles, suns and sparkles extend 0.5–2 past the circle keyline: star about 21, warning about 21.5, sun about 22. Points carry little area.
- **Long thin shapes** (pencil, wrench, diagonal arrow) may run corner to corner inside the live area, and may enter the padding.
- **Squarish shapes with large flat areas** (image, document) take extra padding. They look heavier than a circle of the same box.
- **Open arcs and spinners** use the circle keyline by the full circle their arc belongs to.
- **Keylines are guides, not cages.** Break one when recognition or balance requires it, and say which and why.

## Optical rules

- **Centroid centring.** Align compact triangles (play, warning) by centroid, not bounding box; long corner-to-corner shapes stay box-centred. A right-pointing play triangle of width w moves w/6 toward its tip; one 9px wide moves 1.5px. Stars and warning triangles move up about 0.8–0.9 at 24.
- **Asymmetric icons** (a magnifier, a bell with clapper) are centred by visual mass. Nudge in 0.25 or 0.5 steps, and compare stacked against the reference circle.
- **Odd versus even.** Sometimes a shape can't be both centred and on whole pixels, as with an odd-height body on an even canvas. Keep it snapped and let it sit half a pixel high. Never go half a pixel low: bottom-heavy reads as sinking.
- **Visual weight** comes from the number and spacing of strokes, not the stroke width. Three parallel lines 4 apart read heavier than an empty square. Fix weight by removing elements, never by changing the stroke.
- **Counters.** Any enclosed space smaller than one gap either becomes solid or is removed. A ring inside a ring needs at least stroke + gap + stroke between the outer edges.
- **Knock-outs** (light lines cut into a solid) read wider than drawn lines, because of irradiation. The default is stroke − 0.25 (Polaris; held across the 54-icon test set). Many sets cut at the full stroke instead (Heroicons, Phosphor, Iconoir, Bootstrap). If the set already has filled icons, match its width; otherwise judge the two in the blur row.

## Gaps, junctions, overlaps

- **Lines running into an acute tip** clump there. Start or stop the line where it is stroke + gap from both tip edges: at a distance of (stroke + gap) / sin(half the tip angle) from the tip.
- **Gap minimum is the stroke width** (2 at 24). Test it: a circle of gap diameter fits between the inks without touching. Dense sets with 1.5 strokes go down to 1px at 16–20 (Polaris, Octicons, GitLab); Font Awesome uses a fixed 1.5px at every weight. Match the set; never below 1px.
- **Where one object passes behind another,** cut the back object so a gap sits around the front one. Two separate objects never cross; the visible gap is the same minimum. (Strokes of one object may cross, as in × or a globe: see SVG.md.)
- **T-junction:** the stem ends exactly on the other stroke's centre-line, and the round cap hides inside it.
- **Corner:** both segments belong to one subpath, so the join is real.
- **Arrowhead:** either one polyline (`M a L tip L b`) with the shaft ending exactly at the tip, or two paths that share the identical tip coordinate.

- **A symbol inside a container** (a speech bubble, a shield, a badge) needs at least 7px at 24 and 6px at 20, with at least one gap to the container's inner edge. Below that, drop the symbol at that size, or drop the container. This applies to line and filled versions alike.

## Modifiers, badges, slashes

- **Slot.** A modifier (plus, minus, check, x, clock, alert) sits bottom-right, about Ø10 at 24 with its outer edge at 22,22. Cut the base glyph with a gap around it. The size and slot are identical across the whole family.
- **Small modifiers are solid** (Fluent draws them in the filled style even on a line icon), so they hold their own beside the base at 16.
- **The base doesn't move.** A `-plus` or `-off` variant keeps the base glyph's coordinates exactly as in the plain icon. Swapping states must not jump.
- **Slash ("off").** Its ink spans the live area corner to corner: centre-line (3,3) → (21,21) at padding 2, or (2,2) → (22,22) in a padding-1 set like Lucide. That length wins; the 0.75 overrun below is the minimum past the base when the base is small. Cut the base beside the slash so the slash reads in front. Clear space is 0.65–1× stroke: about 1× in Lucide, Octicons and Font Awesome (Font Awesome cuts one side only); 0.65× held in the test set, where a full gap ate too much of a small base. Start at 1× and narrow only if the blind namer no longer names the base. Measure perpendicular, centre-line to centre-line: cut the base where it comes within stroke + clear space of the slash's centre-line. Drop leftover fragments shorter than 2× stroke; they read as specks. If the cut would hook a small detail (a clapper), shorten that detail instead, in the plain icon too, so the base stays identical. The slash is not a "small modifier": it stays a line. Let the slash run about 0.75 past the base at both ends, and enlarge small inner details (a pupil) so the base survives the cut. A slashed icon has no filled form: a solid shape with a slash through it stops reading. Its filled sibling is an exact copy.
- **Modifiers are reused,** never redrawn. Copy the coordinates from the first icon that defined them.

## Filled and duotone variants

- **Filled = the outline's outer silhouette, exactly.** For a centre-line radius r, the filled radius is r + stroke/2. Swapping outline and filled (inactive and active) never changes size.
- **Interior details become knock-outs** at stroke − 0.25. Build filled variants from 1–3 contiguous solid shapes.
- **Icons with no filled form:** open lines (arrows, chevrons, ×, menu, check, share, search), icons that are already solid (pause, stop, a dot), and slashed icons. Their filled sibling is an exact copy, so a component's Line/Filled variants always both exist. Use the stroke + 0.5 only if a heavier selected state is required.
- **Fills that destroy the object:** a filled lens reads as a ball on a stick, a filled globe as a ball, a filled clock face hides the hands. When the blind name of the filled version changes, use the copy rule above.
- **Line icons that are already solid** (more than 25% of their ink is fill: a half-moon, a pie chart, a toggle) have no distinct filled state. Open the line version up, or promote it to the filled icon and draw a new line one, such as an outline moon with a phase line.
- **The meaning test.** Before filling, list the features that told the line icon apart from its look-alikes (the confusables check). After filling, each one must still show, as a cut-out or as silhouette. If filling swallowed one, redraw that feature as a cut-out with at least one gap from the edge. A filled house keeps its door; a filled user keeps the gap between head and shoulders; a filled bottle keeps its neck and the band narrower than the body.
- **Where cut-outs go: always inside, never through the rim.** After the knock-outs, the solid between any cut and the silhouette edge is at least one line stroke wide (the rim), so the edge stays continuous. Header lines, spines, waistbands, tick marks and fold lines whose ends touch the edge become inner slots that stop one rim short of it. A cut that opens the edge chips the silhouette and breaks the outline match with the line icon.
  - **Exception:** when the meaning test fails because filling merges two features into one blob (a house's roof and body), detach one as its own solid band with a gap (Heroicons, Bootstrap). Say so; the pair check's silhouette may then differ slightly.
  - On a stepped or tiered outline, cuts placed along the steps can remove whole tiers. Test them, and prefer cutting the tier lines from the line icon, or a plain fill when the steps already show in the silhouette.
- **Duotone.** A tint shape at 20% opacity sits under the regular outline. It is drawn to the stroke's centre-line, so its edge hides under the stroke, and covers only the object's body. Duotone is the one place opacity is allowed, and only when the set already ships duotone.
- **Usage, briefly** (the full rules belong to `icon-usage`): filled marks selected or active state and main navigation. It is never for emphasis or decoration.

## Numbers measured on one set

These defaults come from one production set (54 icons) and held there. Treat them as starting points and calibrate per set: render, run the blind and blur tests, adjust, and write the set's value into its style card.

- Slash clear space 0.65× stroke each side (sources use about 1×), slash overrun 0.75.
- Punctuation dots (! ? i) ≈ 1.15× stroke (sources range 1–1.35×).
- Knock-outs at stroke − 0.25 (half the sources cut at the full stroke).
- Solid-share limit for line icons: 25% of the ink.
- Symbol inside a container: ≥ 7px at 24, ≥ 6px at 20.
- Two-object icons: main object at 80–90%, badge ≥ 5 across at 24.
- Stroke calibrated against regular-weight labels: 0.075 of the canvas (1.8 at 24, 1.5 at 20).

## Family consistency checklist

Every icon in a family shares the following. Write any deviation down:

1. Canvas, padding, and the keyline table.
2. Stroke per size.
3. Caps, joins, and the radius system.
4. Gap minimum and the dot style.
5. Angle set.
6. Arrowhead geometry and modifier slot.
7. View: flat and front-facing.
8. Level of detail (similar ink density; the checker's density warning flags outliers).
9. Delivery format (live stroke or outlined fill).
10. Naming grammar: depicted object first, modifiers after, kebab-case.

## Confusables

A silhouette that reads as the wrong object fails even when it's drawn perfectly. For each new icon, name its two closest look-alikes and the feature that separates them. Then make that feature the most visible thing in the drawing. Known pairs:

| Intended | Mistaken for | The separating feature |
| --- | --- | --- |
| bottle | battery, jar, bin | a narrow nipple or neck on top; a band narrower than the body; marks on one side only (a centred mark reads as a battery) |
| bin / trash | bottle, jar, cup | a lid wider than the body, with a handle; vertical slats |
| battery | bottle, phone | a small terminal nub on one end; horizontal orientation; a fill level |
| jar | bottle, cup | a wide mouth and a screw lid as wide as the body |
| cup / mug | jar, bin | a handle on the side; open top |
| bowl | nappy, cup, moon | a flat rim line and a foot; wider than tall |
| nappy / diaper | bowl, underwear | leg openings and a waistband line |
| half-filled circle | contrast or theme toggle | avoid it for anything else; it is taken by system UI |
| crescent | contrast, night mode, "do not disturb" | if it means something else in your product, add the distinguishing context (a container, a modifier) |
| clock | timer, history | timer: a crown button on top; history: a counter-clockwise arrow around the face |
| bell | notification badge | already standard; don't reuse it for "alarm" without an alarm cue (legs or rays) |
| ruler (flat) | battery | turn it 45°: a short, wide rounded bar with marks on one side is a battery |
| kettlebell, lock | shopping bag, each other | lock: a shackle half the body's width and a keyhole with a slot; weight: a ring sitting on a trapezoid |
| circle with "!" | info | for warnings use the triangle; the circle belongs to info |
| "?" | the digit 2 | close the hook into a round bowl before the stem |
| two outlined bars | "00", "OO", a battery | solid or narrow bars; check pause next to play |
| eye with a slash | Ø, @ | a flatter eye (height ≈ 12 at 24), a modest pupil, and the slash cut at ≈2.3× stroke |
| single diagonal line in a frame | a slash, "unavailable" | use two hills, the small one in front |
| card with a bar on top | wallet, briefcase | a page with a bookmark ribbon; avoid two stacked cards, which read as "copy" |
| flag | danger, report | in apps with safety or reporting features, use a map pin for region |
| crescent + star | a religious symbol | never combine them; use a sunset or a screen with a moon for night mode |
| paper plane | location / navigation arrow, cursor (when mirrored) | a short fold line from the notch toward the tip, stopping one gap short of the tip (a fold to the tip clumps; a floating fold reads as a minus). Still a partial read at 24: always label it |
| head or face | fruit, the letters a or q, a smiley | draw the tool, not the body part |
| filled lens or globe | a ball | keep these as copies of the line icon |
| symbol inside a speech bubble | a bare bubble, a badge | the symbol must be large enough to read: see "A symbol inside a container" |

Add pairs to this table as tests find them.

## Metaphor guardrails

- **Universal icons are rare.** Only home, print, search (magnifier) and cart read without labels for most people. Everything else needs a label in the UI. Note that in the delivery; don't over-draw to compensate.
- **Keep the meaning you inherit.** Heart and star compete for favourite and save, and hamburger means menu. Use the meaning the set already gives an icon, never a second one.
- **Depict the actual object in its most common form.** Use an envelope, not a mailbox. Avoid model-specific devices.
- **Avoid icons that won't carry across cultures:** gestures (the OK hand), checkmarks where a check means wrong, puns, religious and political symbols, and shapes that combine into one (crescent + star). A gesture is fine only when it's the established control in the target market, such as thumbs up and down for rating.
- **Body parts and privacy.** For measurements, bodily functions and health states, draw the tool or the object (a tape measure, a cup, a thermometer), never the body part. Body parts at 24px read as faces, fruit or letters. For health, body and parenting icons, apply the over-the-shoulder test: would the user mind someone seeing this on their screen? If yes, pick a neutral object.
- **Trend symbols drift.** The four-point sparkle now reads as "AI" in most products; don't use it for magic, new or favourite.
- **Complexity costs recognition speed,** and practice doesn't remove that cost. Pick the simpler metaphor even when the richer one is more literal.
