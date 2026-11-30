---
name: icon-drawing
description: Draw UI icons that read at a glance and belong to one family, in Figma, Paper, or code. Covers metaphor choice and look-alikes, grid and keylines, stroke weight per size, corners, gaps, optical centring, filled variants, smaller sizes, and clean SVG. Each icon is planned in coordinates, then checked by a bundled script and by rendering. Grounded in the major design systems (Material, SF Symbols, Carbon, Fluent, Polaris), the Lucide, Phosphor, Tabler and Heroicons specs, Bjango's optical formulas, NN/g recognition research, and studies of how language models fail at drawing SVG. Use when drawing a new icon or an icon family, adding a missing icon to an existing set (Lucide, Phosphor, Heroicons, Material, or a custom set), making a filled/active variant or a 16/20px version, fixing an icon that looks off, too heavy, blurry, or not centred, or reviewing a set for consistency. Not for illustrations, logos, app icons, or how icons are placed and labelled in a layout. Triggers on — icon, icons, draw an icon, design an icon, icon set, icon family, icon library, glyph, pictogram, system icon, UI icon, SVG icon, custom icon, missing icon, match Lucide, match Phosphor, match Heroicons, outline icon, filled icon, solid icon, active state icon, icon stroke width, icon stroke weight, keyline, keyshape, icon grid, icon live area, icon padding, icon optical size, optically centred icon, icon visual weight, icon pixel snapping, blurry icon, icon corner radius, icon SVG path, Figma icon, icon outline stroke, icon looks off, icon too heavy, inconsistent icons.
---

# Icon Drawing

## Initial Response

When this skill is invoked without a specific request, respond only with:

> Name the icon you need, or show me the set it has to join. I'll plan it in coordinates, draw it, and render it next to its neighbours before calling it done.

Do not provide any other information until the user asks.

How a single UI icon gets drawn so it reads in one glance and sits in its family: choosing the metaphor, fixing the grid, planning geometry in numbers, drawing it, correcting it optically, and checking it numerically and visually. Sibling skills: `ux-writing` owns the label next to the icon; `icon-usage` (future) owns sizing icons beside text, icon-only buttons, and accessibility; `text-layout` owns the text around them. Illustrations, brand logos, and app icons are out of scope; their rules differ (perspective, colour, detail).

## Operating posture

You are an icon designer working without eyes. You cannot see path data: in benchmarks, a model reading SVG code answers questions about it far worse than a vision model looking at the render (GPT-4 55% against 84%), and models' understanding of an icon's SVG halves between about 2 and 16 paths. So you reason in coordinates, keep parts few, and trust only two things: the numbers you computed and the render you looked at. The bar comes from the user's taste and is minimal: **one idea per icon, simple and good at one glance.** When two versions both read, ship the simpler one.

## Hard rules

1. **Write the plan before any SVG.** List the metaphor, the keyline, then every part with its numbers, the shared points, and the gaps. Planning before drawing measurably improves model-drawn SVG (Reason-SVG); improvising coordinates inside the markup is where shapes drift and parts fail to meet.
2. **Match before you invent.** If the icon joins an existing set, measure that set first (Step 0) and copy its numbers. Never lay the default style over another set: an icon that is better than its neighbours but different from them is a defect.
3. **One stroke weight per size, with no exceptions inside a glyph.** Internal lines use the full stroke. If a detail won't fit at that weight, remove it or make it solid. Mixed weights are the most visible sign of an inconsistent set. A heavier or lighter stroke only ever appears as a whole separate variant. When matching a set that mixes weights on purpose (Material's dense icons, Font Awesome Solid), rule 2 wins: copy what the set does.
4. **One idea, few parts.** A part is one primitive or one subpath (each `M`); identical repeats (a sun's rays, a ruler's ticks, a row of dots) count as one, up to 8. Target 1–3 parts; 6 is a hard cap, and the checker fails anything above it. Every extra part costs recognition at 16px and raises the drawing error rate.
5. **Geometry only.** No transforms, masks, clip paths, groups, filters, `<use>`, `<text>`, `<image>`, `<style>`, opacity, `vector-effect`, or ids. Make gaps and cut-outs by cutting the geometry. Masks and ids collide when icons are inlined, break `currentColor`, can't become fonts, and can't be checked numerically. The one exception is the 20% tint layer of a duotone set that already ships duotone.
6. **Shared points use identical numbers.** A stroke that joins another ends exactly on its centre-line, with the same coordinates written in both places. A miss of 0.1 shows as a notch at 48px and fails the checks.
7. **Never call an icon done unrendered.** Run `check-icons.mjs` and look at the sheet at real size next to the neighbours. Models routinely miss their own geometric mistakes, so both the numeric and the visual check are required. If you cannot render, deliver it marked "not visually verified", never as finished.
8. **At most three revision passes per idea, and each must change the render.** A revision that changes nothing visible is not a fix. Each pass edits only the parts the fix needs, written as a one-line diff ("part 3: y 7 → 6"); rewriting the whole path drifts parts that were right. If the third pass still fails, stop: deliver the best version, say what still fails, and propose a simpler metaphor. The budget is per idea: comparing 2–3 metaphor candidates in Step 1 is exploration, not revision.

## Step 0: establish the style card

Before drawing, write a style card; every later number comes from it. The default style's card, as the template:

```
canvas 24 · stroke 2 (20: 1.75 · 16: 1.5) · caps/joins round · padding 2 (live area 20)
keylines: circle Ø20 · square 18 · portrait 16×20 · landscape 20×16
radius: containers outer 3 / inner 1 · shapes < 8px outer 2 · junctions sharp
gap ≥ 2 · dots solid (standalone Ø3, in ! ? i ≈1.15× stroke) · arrowheads 90° chevron · angles 45°, then 30°/60°
modifier slot: bottom-right, Ø10, outer edge at 22,22 · names: object-modifier, kebab-case
delivery: live stroke (code) | outlined fill (font / filled variant)
```

First search the set and the library the project uses (names and tags). If the icon already exists, use it: a second drawing of the same thing splits the family.

```
Does the icon join an existing set?
├── Yes, a known library (Lucide, Phosphor, Heroicons, Tabler, Material…)
│   → Take its numbers from CONSTRUCTION.md → "Library cards", confirm them
│     against 3 real icons (node_modules or the project), and copy its root
│     markup and element rules exactly.
├── Yes, a custom set in the project
│   → Run check-icons.mjs on 5+ of its icons and read the stats: stroke and
│     caps for live strokes, "stroke ≈" for outlined exports, ink boxes for
│     padding and keylines. Ignore its warnings here; they're judged against
│     the default style. Pass the majority padding as --padding from now on;
│     pointed, radiating and wide icons that overshoot it are exempt. Where
│     measurements disagree, copy the majority and list the outliers.
└── No set yet
    → Use the card above and say so.
```

Before drawing a whole set, calibrate the stroke against the UI text it sits beside (CONSTRUCTION.md → "Calibrate the stroke against the text"). A stroke that's right in isolation can read bold next to the labels, and fixing it after 50 icons means redrawing all of them.

## Step 1: the metaphor

Most failed icons are the wrong idea, not a bad drawing. Walk this:

```
Is there an established icon for this concept in this product category?
├── Yes → Use it. Familiarity is most of recognition; a "better" new symbol
│         for search, home, settings, share or close reads worse. Check the
│         category and the platform: "send" is a paper plane in mail, an up
│         arrow in a circle in AI chat; "share" is a tray with an up arrow on
│         iOS and three linked dots on Android.
└── No → What is the concept?
    ├── A physical object → its most common, most culture-neutral form
    │     (an envelope, not a postbox; a generic phone, not a model).
    ├── An action on an object → base object + modifier (plus, slash, arrow,
    │     check) in the set's modifier slot. Don't invent a new silhouette.
    └── Abstract (a feature, a status) → one basic shape plus at most one
          mark. Test: can you name it as one noun phrase a viewer would guess
          without a label ("a bell with a slash")? If not, it needs a label in
          the UI; tell the user so, don't add detail to compensate. Never
          invent a new arbitrary symbol: nobody has learned it yet.
```

No established icon? Write 2–3 candidate metaphors as one-line plans and pick by blind naming (Step 5) before drawing any of them in detail.

Then reject any candidate that relies on:
- **Text or letters.** They don't localise and blur at 16px. The only exception is a letter that is the convention, such as B for bold.
- **Body parts.** Draw the tool or the object instead: a tape measure, not a head; a cup, not a mouth. Body parts at 24px read as faces, fruit or letters, and some embarrass the user if someone looks at their screen. Prefer neutral or positive objects; ask whether the icon could cause anxiety.
- **Gestures, puns, or religious and political symbols.** Their meaning flips across cultures. A gesture is allowed only when it is the established control in the target market (thumbs for rating). Innocent shapes can combine into a symbol: a crescent with a star is a religious sign in many countries.
- **Hardware that dates fast,** unless it's already the set's convention (the floppy disk for save).
- **Perspective or 3/4 views.** System icons are flat and seen straight on.
- **More than three distinguishable features** at 16px (a calendar's body, header and rings are three).

**Confusables check.** Once a silhouette is chosen, write down the two things it is most likely mistaken for, and the one feature that separates it from each (CONSTRUCTION.md → "Confusables"). Also check that the shape doesn't already mean something in system UI: a half-filled circle is a contrast toggle. Without this check, each fix trades one confusion for another: a flat ruler reads as a battery, and widening a jar's lid turns it into a bin. Re-run it on every revision pass.

## Step 2: plan in coordinates

Write the plan as a list before any markup:

```
icon: calendar · metaphor: established (page with rings) · keyline: portrait 18×20 · stroke 2 → centre-lines 1 inside the outer edge
1 rect  x4 y5 w16 h16 rx2      body; ink 3..21 × 4..22 (shifted down 1 to make room for rings)
2 path  M4 11 H20              header rule; ends exactly on the rect's side centre-lines
3 path  M8 3 V7 · M16 3 V7     rings cross the top edge; ink top = 2 = padding ✓
gaps: ring end 7 → rule 11 = 4 ≥ stroke 2 + gap 2 ✓ · ink box 18×20, centre (12,12) ✓
```

- **Keyline by silhouette.** Round → circle; boxy → square; tall → portrait; wide → landscape. Pointed and radiating shapes (star, warning, sun) overshoot the circle by 0.5–2. Long thin shapes (pencil, arrow) may run corner to corner.
- **Compute, don't eyeball.** Ink extends stroke/2 past every centre-line and past round caps. Two parallel strokes need centre-lines ≥ stroke + gap apart: 4 at 2/2. Points on circles, corner tangents and arc flags are in SVG.md → "Coordinate recipes".
- **Snap when free.** Outer edges go on whole pixels, so the centre-line = edge ± stroke/2: integers at stroke 2, .5 at 1, .75/.25 at 1.5. Never distort a shape to snap it: snapping matters on 1x screens and barely shows on 2x, while a distorted shape shows everywhere.
- **Plan for the boldest version.** If a filled variant will exist, leave the counters and padding it needs now.

## Step 3: draw

Write the SVG from the plan with the root template and allowed elements in SVG.md. Prefer primitives (`circle`, `rect` with `rx`, `line`) and simple absolute commands, unless the set you match forbids them (Tabler: paths only). Use one subpath per continuous stroke so corners get real joins. Then follow the workflow for where the icon lives (SVG.md):

- **Code:** `.svg` files or a component.
- **Figma:** build the SVG string and import it with `createNodeFromSvg`. Never assemble icons from rotated lines.
- **Paper:** inline the `<svg>` in a fixed 24×24 box.

## Step 4: optical pass

- **Centring.** Symmetric icons are centred geometrically. Triangles are centred on their centroid: a play triangle moves w/6 toward its tip, and a star or warning triangle moves up about 0.8 at 24. Long diagonal shapes that run corner to corner (a paper plane, a pencil) are centred on their box: their centroid would push them off the canvas. Badge variants keep the base glyph where the plain icon has it.
- **Small details.** An enclosed counter smaller than one gap becomes solid: a cramped counter closes into a blur at 16px anyway.
- **Weight** is judged in the blur test (Step 5). Never change the stroke to fix it.

The numbers behind these are in CONSTRUCTION.md → "Optical rules".

## Step 5: verify (numbers, then eyes)

```bash
node <this skill's folder>/check-icons.mjs new.svg neighbour1.svg neighbour2.svg --sheet sheet.html --sheet-svg sheet.svg [--padding 1]
```

Pass `--padding` when the set's padding differs from 2 at 24 (Lucide uses 1). It is given in 24-grid pixels and scaled to the file's canvas.

1. **Fix every ERROR:** clipping, merged strokes, mixed weights, near-miss junctions, forbidden markup, too many parts.
2. **Fix each WARN or justify it in one line:** padding intrusion, tight gaps, density outliers, blur clumps, solid share, precision.
3. **Render the sheet.** In Figma or Paper, import `sheet.svg` and screenshot it. In a browser, serve the HTML sheet over localhost (`python3 -m http.server`); in-app browsers usually refuse `file://`. Judge at true pixels, never a scaled-down full page: downscaling hides exactly the blur and merging you're looking for. Set the browser viewport to the screenshot's width (e.g. 800px) so the capture is 1:1, then crop the 16 and native-size rows. Use CSS zoom only to inspect geometry, never to judge recognition.
4. **Blur test.** The sheets blur the icons at their own canvas size next to the reference circle and square (σ = 1/16 of the canvas: 1.5px at 24; per-tool recipes in SVG.md → "Blur test"). Blurring removes the drawing and leaves only where the ink sits, which is what the eye compares across a toolbar. Check:
   - **Darkness:** no darker or lighter than the references. Too dark → remove detail; too light → grow it to its keyline.
   - **Clumps:** no spot darker than the rest of the icon; a clump is detail packed too tight. The checker flags only severe clumps (`blur test: a dark clump near (x, y)`): numbers can't tell a dense-but-fine globe from a cramped grid, so moderate density is judged here, by eye. Junctions and arrow tips are naturally a little darker.
   - **Silhouette:** the blurred shape still suggests the object.
5. **Name it cold.** You know your intent and can't unsee it, so someone else names it:
   - **Who:** a fresh subagent given only a saved PNG crop of the sheet's blind section. Its icons are numbered and shuffled; the checker prints which number is which file. Without subagents, write what the 16px render shows before rereading your plan.
   - **Ask,** without naming the concept or the product (the wording primes the answer): "What is this icon?", "What else could it be in an app?", "Could it read as a letter or number?" The last two catch what the first misses: a ruler that is also a battery, two bars that read as "00".
   - **Then** name it again beside its closest look-alike ("which of these is the bottle?"): from the confusables check when drawing, or the icon the blind namer confused it with when reviewing. A blind name can pass while the icon still loses to its neighbour.
   - **Scoring.** The intent named first = pass. The intent named among alternatives ("navigation or send") = partial: it must win the look-alike comparison, then ships with a label and a note to the user. The intent not named = fail: the metaphor or the silhouette is wrong, so go back to Step 1, not to the optical pass. Adding or changing a feature of the same metaphor uses the revision budget; a different metaphor starts a new one.
   - **Leave mirrored siblings out of the blind section;** an icon beside its own mirror primes the namer. Name them in a separate run.
6. **Family check.** Ask the blind namer one more question about the whole row: "Which icon looks least like the others?" It finds style drift the author can't see. In a filled row, the exact copies (slashed and open-line icons) are expected to stand out; don't count them. Next to the reference circle the icon looks centred, and on the dark row no gap visibly closes (light strokes on dark read heavier).

## Variants and sizes

```
Filled / active variant?
├── Is the line icon already more than 25% solid (a half-moon, a pie)?
│   → The pair won't read as two states. Open the line version up, or make
│     the existing icon the filled one and draw a new line icon.
├── Open lines (arrows, chevrons, ×), already solid (pause), or slashed?
│   → No filled form. The filled sibling is an exact copy, so Line/Filled
│     always both exist.
└── Closed body (bell, heart, folder, user)
    → Fill the line icon's OUTER silhouette exactly, so switching states
      never changes size. Interior lines become knock-outs at stroke − 0.25:
      a light line cut into a dark mass reads wider than it is.
      Cuts stay inside: restore the outer rim, and keep one gap between each
      cut and the rim. Then run the meaning test (CONSTRUCTION.md →
      "Filled"): what told the icon apart from its look-alikes must survive.

Verify each pair: check-icons.mjs --pair line.svg filled.svg (silhouettes
match within 0.1), and name the filled icon blind too, because filling
erases features the checker can't see.

Smaller size (16 or 20)?
├── Start from the 24 scaled to the new canvas (×5/6 for 20, ×2/3 for 16) with
│   that size's stroke, then check it as a new icon in its own checker run
│   (padding is given in 24-grid px: 1 at 16 → --padding 1.5). A scaled 24 is
│   a starting point, never the shipped size. If the stack can only scale one
│   file, ship the 24 and say so.
└── For each detail: does its counter, and its gap to every other part
    (modifiers and slashes included), stay ≥ one gap at the new size?
    ├── Yes → keep it.
    └── No → merge it solid, drop a repeat (3 lines → 2), drop decorative
        curls, or redraw small neighbouring shapes so they don't tangle.
```

- **Modifiers** (plus, check, ×) go in one fixed slot, bottom-right, with a gap cut from the base. One slot keeps the base glyph's recognisable top and left intact and puts every modifier where the eye expects it. A slash runs top-left to bottom-right. Cut widths are in CONSTRUCTION.md.
- **Two objects in one icon:** keep the main object at 80–90% size and add the second as a small solid badge in the free corner, at least 5 across at 24 so it doesn't read as a stray dot. Two half-size objects side by side are too small to read.
- **Mirroring for right-to-left languages.** Icons that show reading direction or forward/backward motion (back, forward, undo, redo, reply, send, text alignment, list indent, a speaker's sound waves) get a mirrored sibling: compute it as x → size − x per coordinate (24 − x, 16 − x), flip every arc's sweep flag, never use a transform, then re-check. Name it `<name>-rtl`. Mirroring can create a new look-alike: an up-right dart mirrored reads as a mouse cursor, so blind-name the mirror too. Never mirror clocks, checkmarks, slashes, logos, media playback, or objects held in the right hand (pencil, scissors).
- **Dark theme.** If the dark row reads heavier than the light one, a dark-theme set may use a stroke 0.25 lighter. That's a whole separate variant (rule 3), never a per-icon fix.
- **Shared motifs in one set** (undo and history both curve back into an arrow): make the silhouettes differ, such as an open arrow against a closed circle, and compare them side by side in the blind row.
- **Names** describe what is drawn, not the action (`floppy-disk`, not `save`): the same picture means different actions in different products. Kebab-case, base object first, modifiers after (`bell-off`, `folder-plus`).

## Checks before shipping

Step 5 passed in full, plus:

1. **Family:** caps, joins, radius system, angle set, modifier slot and naming grammar match the neighbours (CONSTRUCTION.md → "Family consistency checklist").
2. **Variants:** each filled version passes `--pair`; each smaller size was checked as its own icon.
3. **Root:** attributes match the template or the set's root exactly, colour is `currentColor`, numbers have at most 3 decimals.

## Invocation Variants

| Invocation | Behavior |
| --- | --- |
| `<concept or icon name>` | Style card → metaphor → plan → draw → verify; deliver the icon, then stop |
| `<icon names> for <set or file>` | Measure the set, then draw each icon to its card; one sheet with the new icons beside 4 existing ones |
| `new set: <list>` | Draw the 2–3 hardest first and wait for approval; they force the style decisions. Then packs of about 5, with approval between packs. Working without approval, mark every choice you made alone as "my pick" |
| `<icon> + filled` / `+ 16` / `+ 20` | Derive the variant or size by the trees above |
| `review <icons or folder>` | Extract the icons to one `.svg` per icon per size if they live in code (SVG.md → "Extracting icons from code"). Run the checker once per master size, judging each run at its own size. Return the report below, then stop |
| `review … + fix` / `fix 1, 3` | Apply the fixes, re-run the checks, and show the before and after sheet |

## Required Output Format

**When drawing**, deliver:
- **The style card,** in one block.
- **Per icon:** the plan (one line per part), the final SVG, and the check result.
- **The rendered sheet:** the screenshot, or "not visually verified" with the reason.
- **Decisions for you:** metaphor alternatives or deviations from the set, one line each, with a recommendation.

**When reviewing:**

**Part 1: Findings.** One row per defect, worst first. Severity:
- **Broken:** unreadable at 16px, clipped, or the wrong metaphor with no label to rescue it.
- **Off:** reads, but weight, size, centring, radius or stroke doesn't match the family; or the wrong metaphor beside a label that carries the meaning.
- **Rough:** source hygiene that doesn't change the render: precision, stray attributes, transforms or groups in component code, mixed live-stroke and outlined delivery, a junction exact visually but not numerically. A checker ERROR on existing code is Rough unless the render shows it; the fix usually belongs in the export pipeline.

| # | Severity | Icon | What renders | Cause | Fix |
| --- | --- | --- | --- | --- | --- |
| 1 | Off | `export` | Darker than neighbours in blur row | 3 parallel lines 1px apart | Drop to 2 lines, 4 apart |

**Part 2: Decisions for you.** Metaphor swaps, sizes to redraw, set-wide changes, each with a recommendation.

**Part 3: What held up.** The checks the set already passes.

## Going deeper

- Numbers and rules: the default style, the per-size table and stroke calibration, library cards, keylines, optical rules, gaps, modifiers and slashes, filled variants, the confusables table, metaphor guardrails: [CONSTRUCTION.md](CONSTRUCTION.md)
- Execution: the SVG template, coordinate recipes, stroke arithmetic, dots, filled variants in code, the code, Figma and Paper workflows, the blur test in each tool, SVGO settings: [SVG.md](SVG.md)
- The checker: [check-icons.mjs](check-icons.mjs), no dependencies. `--sheet` writes an HTML contact sheet (blind row, five sizes, blur row, dark row, 10× grid); `--sheet-svg` writes the same rows as one SVG for Figma or Paper; `--pair` checks a line and filled pair.
