# Skills — Project Doc

> A personal collection of agent skills about design and beyond — written for myself first, published for everyone second.
>
> This is the living document for the project. Every working session that creates or changes a skill should also update this file: the inventory, the decisions, and the learnings log. It gets smarter as the collection grows.

**Status:** 3 skills **shipped** (`ux-writing`, `text-layout` — 2026-09-09; `icon-drawing` — 2026-10-23), ~200 sources archived in the private research repo, 9 test reports in tests/ plus the checker suite in tests/checker/. Installed locally via symlinks into all 5 agents; installable anywhere via `npx skills@latest add rshokhnur/skills`. Public repo: https://github.com/rshokhnur/skills (public since 2026-10-05). (Updated 2026-10-23)

---

## Goals

1. **Encode taste.** Turn design judgment — mine, and the best published thinking — into skills that actually change how an agent works, not vague "make it nice" advice.
2. **Use them daily.** Every skill must earn its place by being useful in my own real work before it ships.
3. **Publish.** A public GitHub repo, then an `npx` installer that puts the skills into every major coding agent in one command.

## Scope — four pillars

| Pillar | Territory |
|---|---|
| **Visual design craft** | Hierarchy, spacing, typography, color, layout — the judgment that makes UI look right |
| **Design engineering** | Implementing design in code: CSS, React components, motion, polish details |
| **Product & UX thinking** | User flows, information architecture, UX writing/copy, product decisions |
| **Personal workflows** | My own process: review checklists, project setup, conventions, how I work |

"Beyond design" = anything from these pillars that I genuinely have opinions about. Depth over coverage: one sharp skill beats three shallow ones.

## Decisions

| Date | Decision | Why |
|---|---|---|
| 2026-08-28 | Multi-agent from day one (Claude Code, Cursor, Codex, OpenCode, Gemini CLI) | Publishing is a goal, and the SKILL.md format is already portable across these agents — no reason to lock in |
| 2026-08-28 | Canonical source format: Claude `SKILL.md` (frontmatter + markdown body), one folder per skill | It's the richest format; other agents consume the same file or a light transform. Author once, install everywhere |
| 2026-08-28 | Publish via public GitHub repo first, `npx` installer second | Repo is the credible start; installer (like animations.dev's) comes once there are enough skills to be worth installing |
| 2026-08-28 | Content = my taste + curated masters + per-topic research, blended per skill | Interview me for opinions, synthesize published wisdom (HIG, Refactoring UI, Emil Kowalski, …) in my own words, research to fill gaps |
| 2026-08-28 | Raw research reports live in `skills/<name>/research/`, kept in the repo but excluded from installs | Research is reusable when refining a skill later; shipping it would bloat installs and dilute the skill |
| 2026-08-28 | Skills stay small and focused — one per aspect; big topics split into siblings (text → `ux-writing` / `text-layout` / `typography`) | The user's explicit call: "useful small (not too small) skills for each aspect." Matches the animations.dev model; mega-skills dilute attention |
| 2026-08-28 | Research convention v2: full-fidelity per-source extraction files, one file per source, exhaustive, in our own words (quotes <15 words), committed to git, never installed. Path moved 2026-09-08 to top-level `research/<name>/sources/` | Distilled reports lose the detail needed for later refinement. Verbatim full copies would be copyright infringement once the repo goes public — exhaustive extraction keeps the fidelity without republishing anyone's text |
| 2026-09-08 | Local install = symlinks from every agent's skill folder (`~/.claude/skills`, `~/.cursor/skills`, `~/.codex/skills`, `~/.config/opencode/skills`, `~/.gemini/skills`) to `skills/<name>` in this repo | Edits in the repo are live in every agent instantly — the right loop while skills are in testing. The future npx installer copies instead; symlinks are the dev-mode equivalent |
| 2026-09-08 | Installer = the universal skills.sh CLI (`npx skills@latest add rshokhnur/skills`); no custom npx installer | Verified on our repo: discovers `skills/*/SKILL.md`, installs to 20+ agents, lockfile + updates. Building our own would duplicate it |
| 2026-09-08 | Research lives at top-level `research/<skill>/`, never inside `skills/` | The installer copies the entire skill folder — verified: 41 research files landed in a test install |
| 2026-09-08 | Reference files are UPPERCASE siblings of SKILL.md (`COMPONENTS.md`, `CSS-RECIPES.md`); no `references/` subfolder | emilkowalski/skills convention — flat, visually distinct from SKILL.md, what the ecosystem expects |
| 2026-09-08 | Skill body skeleton: scope with sibling delegation → Operating posture → Hard rules → process/decision trees → checks → reference links | Emil's shape. Posture sets the bar and bans option-menus; numbered absolutes at the top are the rules agents obey most reliably |
| 2026-09-08 | Descriptions keep their trigger lists until real-world testing shows over- or under-triggering | The description is the only thing an agent reads to decide invocation — changing it blind is a gamble; testing produces the data |
| 2026-09-09 | Descriptions stay as they are (trigger lists kept). Shipping bar = two real-project tests + a passed trigger test (fresh agents, 3 positive + 1 negative control) | Trigger test #3: 4/4 — fired on vague phrasing, stayed out of persuasion copy. Data beats taste on this one |
| 2026-10-05 | Research moves to a private repo (`rshokhnur/skills-research`, cloned at `./research`, gitignored); test reports stay public in `tests/` with clients anonymised; public history rewritten to remove both | Exhaustive extractions of paid books and paywalled research can substitute for the original — a copyright risk once public. A test report named a client project. Emil publishes skills only |
| 2026-10-05 | Every skill opens with `## Initial Response` (one fixed sentence on bare invocation) and ends with `## Invocation Variants` + `## Required Output Format` (findings / decisions for you / what held up) | Emil's house conventions as of Oct 2026, present in all 14 of his skills. Bare `/skill` calls stop dumping the whole skill; reviews come back in one comparable shape |
| 2026-10-15 | `icon-drawing` ships a script (`check-icons.mjs`, zero-dependency Node) beside its markdown | Agents can't see path data (near-chance at reading SVG code in benchmarks) and self-critique misses geometric errors; a deterministic check catches merged strokes, near-miss junctions, clipping, mixed weights. Markdown alone can't enforce coordinates |
| 2026-10-15 | Default icon style = OpenAI-like; pixel snapping = "snap when free, never distort a shape" | User's choices from the research. OpenAI's set is measured, matches the user's minimal taste; Zhang's 7-device test shows snapping matters mainly on 1x screens |
| 2026-10-23 | Checker changes need a known-good and a known-bad fixture in `tests/checker/` and a green `run.mjs` | The `--pair` check passed silently for two tests while comparing each file with itself; the suite now fails if that bug returns (verified by reintroducing it) |
| 2026-09-08 | License: MIT | Standard for skills repos; permissive copying is the point of publishing |

## Planned repo structure

```
Skills/
├── PROJECT.md          # this file — the living doc
├── CLAUDE.md           # instructions for Claude sessions in this repo
├── README.md           # public-facing
├── LICENSE             # MIT
├── skills/             # installable — exactly what `npx skills add` copies
│   └── <skill-name>/
│       ├── SKILL.md    # scope → posture → hard rules → process → checks
│       └── RECIPES.md  # optional UPPERCASE reference files beside SKILL.md
├── tests/              # public test reports (clients anonymised)
└── research/           # gitignored clone of the PRIVATE repo rshokhnur/skills-research
    └── <skill-name>/
        ├── 0N-*.md     # distilled slices
        └── sources/    # one file per source, URL + access date
```

## Skill format conventions

- Frontmatter: `name` (kebab-case), `description` — the description is the trigger surface: what it does + when to use it + concrete trigger words. An agent decides to load the skill from the description alone.
- Body follows the `writing-skills` principles:
  - Encode **process and decisions**, not example output.
  - Every rule ships with its **why** — rules without reasons get ignored or misapplied.
  - **Strict beats vague**: "never X, always Y" with stated exceptions, not "consider X".
  - Cut every line that doesn't change the agent's behavior.
  - One skill, one job. If a skill covers two jobs, it's two skills.
- Quality bar: the animations.dev skills installed in `~/.claude/skills` — study how they structure descriptions, decision trees, and trigger lists.
- Language: English (it's getting published).

## The pipeline — how we create each skill

1. **Pick** a topic from the backlog; define the one job it does.
2. **Interview** — Claude grills me for my actual opinions, rules, and pet peeves on the topic. My answers are the spine.
3. **Curate & research** — pull in the best published thinking; it supports my taste, never replaces it.
4. **Draft** the SKILL.md (load the `writing-skills` skill first).
5. **Test by running** — two real projects of different kinds (reports in `tests/`), then a trigger test: fresh subagents, natural tasks, no skill named, at least one negative control. A skill that doesn't change the output, or doesn't fire when it should, gets rewritten or killed.
6. **Ship** — mark it `shipped` in the inventory.
7. **Log** — add what we learned to the Learnings log below.

## Skill inventory

| Skill | Pillar | Status | Notes |
|---|---|---|---|
| `ux-writing` | Product & UX | **shipped** (2026-09-09) | Interface copy only (marketing copy = later skill). Default voice: Apple-calm (minimal, plain, no exclamation) + tone-adaptation procedure by user emotional state. SKILL.md + references/. Research: NN/g, Baymard, IxDF, UX Collective, Material, HIG, Microsoft, Mailchimp, Polaris, GOV.UK, Podmajersky, Yifrah, Saito. 71 source extractions in research/. **Tests:** #1 medical-team prototype (12 findings, 3 refinements) · #2 portfolio site (6 findings, 3 refinements; scope discipline + brand-voice override confirmed) — see tests/ |
| `text-layout` | Design engineering | **shipped** (2026-09-09) | Skill #2, born from the orphans question. How text physically sits in UI: wrapping, breaking, orphans (`text-wrap: balance/pretty`), glue pairs, truncation/`line-clamp`, overflow, line length, alignment/rag, i18n text behavior (CJK/RTL/expansion). Sibling of `ux-writing` (words) and future `typography` (typefaces/scale). Research: MDN/web.dev/CSSWG, Comeau, Shadeed, Butterick, Rutter, NN/g, Baymard, WCAG, W3C i18n — 41 source extractions in research/. **Tests:** #1 medical-team prototype (4 findings incl. an orphan-producing layout bug, 2 refinements) · #2 portfolio site (4 findings: cut chip strip, dock covering footer, truncated command; 3 refinements) — see tests/ |
| `icon-drawing` | Visual craft | **shipped** (2026-10-23) | Skill #3, the user's idea: agents drawing UI icons in Figma, Paper, or code. Drawing only (placement/labels/a11y → future `icon-usage`). Taste spine: minimal, "simple and good at one glance"; refs SF Symbols + OpenAI's product icons. Default style = OpenAI-like (24/2, round terminals, concentric outer 3/inner 1 corners, solid tiny details), measured from ~900 shipped glyphs. Process: style card → metaphor tree → plan in coordinates → draw → optical pass → verify (numbers + render). Ships `check-icons.mjs` (first non-markdown file: lint + contact sheet). Research: Material, SF Symbols, Carbon, Fluent, Polaris, Spectrum, Atlassian, GitLab, Salesforce, Ant; Lucide, Phosphor, Tabler, Heroicons and 10 more libraries; Bjango, Zhang, NN/g; 12 LLM-SVG papers — 90 source extractions in the private research repo. **Tests:** #1 a parenting app's home screen, in Figma (8 icons at 24 + 3 at 20; checker 2 errors → 0, blind naming 8/8; 9 refinements, mostly checker false alarms and a confusables check; part 2, filled variants: 0 errors, 7/7 blind, 7 more refinements incl. a `--pair` mode) · #2 a full 54-icon production set (24+20, line+filled, Figma components; the blind test caught 8 metaphor failures geometry never would; 20+ refinements and a real `--pair` bug fixed) — see tests/. #3 review mode on the portfolio site's code icon set (13 skill fixes) · trigger test 5/5 (incl. padding and logo negatives). Checker regression suite: `tests/checker/run.mjs` |

Statuses: `idea → drafting → testing → shipped`

## Backlog (proposals — react, reorder, kill freely)

- **Text family:** `typography` (typefaces, scale, weight, leading; note from test #1: px-only font sizes block user text scaling — a rule for this skill) — completes the trio with `ux-writing` (words) and `text-layout` (wrapping/breaking); `marketing-copy` (persuasion surfaces, explicitly excluded from ux-writing)
- **`icon-usage`** (sibling of `icon-drawing`): icon size beside text, icon-only buttons and labels, accessibility, and when to show filled vs line (test #1 found filled icons too heavy in 20px chips beside line ones).
- **Visual craft:** a spacing-system skill (when 4/8/12/16, when to break the grid); a "make this UI look expensive" audit skill
- **Design engineering:** a component polish checklist skill; a CSS layout decision skill (flex vs grid vs flow, with the why)
- **Product & UX:** a flow-mapping skill (UX copy → done as `ux-writing`)
- **Workflows:** a project-kickoff skill (how I start any design project); a design-review skill encoding what I look for

## Publishing plan

- **Phase 1 — build (now):** write skills, use them locally; private repo at github.com/rshokhnur/skills (created 2026-09-08).
- **Phase 2 — GitHub:** once ~5 skills are `shipped`: flip github.com/rshokhnur/skills to public, add the skills.sh badge. README and MIT license already in place (2026-09-08).
- **Phase 3 — installer: solved for free.** `npx skills@latest add rshokhnur/skills` (the skills.sh CLI: 20+ agents, symlink or copy, lockfile, updates) — verified 2026-09-08. No custom installer. Optional someday: an extended/paid tier via our own installer, the way animations.dev layers over its public repo.

## Open questions

- [x] Project name → `skills` (2026-09-08); GitHub: rshokhnur/skills (private until ~5 skills shipped); npm scope TBD at Phase 3
- [ ] Author byline for published skills
- [x] License → MIT (2026-09-08); LICENSE names the GitHub handle — swap in a legal name before going public if preferred
- [x] Which skill do we write first? → `ux-writing` (2026-08-28)
- [x] `git init` → done 2026-09-08; first commit + push to GitHub same day

## Learnings log

Newest first. What we learned about writing skills, from writing skills.

- **2026-10-23 — End-to-end test in code after the audit.** A fresh agent drew bell, bell-off and send from scratch, with filled, 16px and RTL variants. The bells passed cleanly. Send exposed a rule I'd written from one observation in test #2 ("paper plane: no inner fold"): followed literally, it produced Feather's navigation arrow. The run gave 14 fixes, including a `--pair` blind spot (bounding boxes only) that is now a whole-silhouette comparison with a regression case. Lessons: (1) a confusables row written from one failure can flip the right answer, so record the failing variant and the fix, not just "don't do X"; (2) run an end-to-end test after any batch of unexercised rules, not only after drafts: the research audit's additions had never met a real icon; (3) the most useful output of a test agent is the quoted-line feedback, so keep asking for it. Report: tests/2026-10-23-icon-e2e-code.md

- **2026-10-23 — Research coverage audit (5 Haiku agents, all 90 sources).** Asked by the user: had the research really been used? Honest answer: about 20 of the 90 sources were read directly, and later fixes came from tests, not sources. The audit found five verified errors: two misquoted statistics in the posture, a wrong library card, an SVGO setting that would delete every solid dot, and an unsupported "rarely converges" claim. It also gave source ranges for the single-set numbers (slash clearance and punctuation dots both moved) and 15 missing rules (RTL mirroring, 15° angles, dark-theme variant, parity at 12/16). Lessons: (1) re-audit the skill against its research after test-driven rounds, because tests pull the skill toward one project; (2) Haiku is fine for a coverage audit if every claim that changes the skill is verified against the source by hand, since about a third of its "contradictions" were other sets' style choices; (3) every statistic in a skill needs its exact source and what it measured, because both posture numbers were true but described the wrong thing. Report: tests/2026-10-23-icon-research-audit.md

- **2026-10-23 — icon-drawing shipped after a production polish.** An Emil-style pass removed three contradictions the refinement rounds had left (dot recipe, thumbs, crossing lines), rebuilt a malformed metaphor tree, cut SKILL.md from 253 to 237 lines with neutral examples, and marked the single-set numbers as defaults to calibrate. The checker got a regression suite (25 cases, every check with a good and a bad fixture). The trigger test passed 5/5, and a review-mode run on a code icon set (the first test outside Figma) produced 13 concrete skill fixes: outlined sets had no stroke reading, transforms produced nonsense numbers, the blind row couldn't be mapped back, and "zoomed crop" was impossible in the in-app browser. Lessons: (1) each new kind of test (code, review, someone else's set) finds a new class of problems, so vary the test type, not just the subject; (2) ask the test agent for "skill feedback, quoting the line": it produced better fixes than a human report, because it hit every instruction literally; (3) refinement rounds accumulate contradictions, so after every 2–3 rounds do a whole-skill audit, not just a diff review.

- **2026-10-16 — The blur test was in the research but never ran.** The user asked why. It was in the skill only as half a sentence ("compare in the blur row"), and the row existed only in the HTML sheet, which their Figma workflow couldn't open. Meanwhile the blind test had its own numbered step and exact questions, and it ran every time. Fix: blur is now Step 5.4 with three named checks and a recipe for each tool (Figma layer blur, Paper CSS blur, SVG `feGaussianBlur`), and the checker does it in numbers (blurred ink map, darkest point against a reference square, calibrated so crossings stay under the 1.5× threshold and packed detail goes over it). Lesson: a check the research calls core needs its own numbered step and a route in every tool the user works in, or it quietly disappears.

- **2026-10-16 — icon-drawing test #2: a full 54-icon set.** Run end to end by the user over two days. The process scaled, but the report exposed a bug in the checker that had been there since test #1: `--pair` looked files up by basename, and line/filled sets share basenames, so it compared every icon with itself and reported "silhouettes match" without measuring anything. Nobody noticed because the Figma recipe happened to produce matching outlines. Lessons: (1) test a checker against the folder layout real projects use, not a flat scratch folder; (2) a check that always passes is worse than no check, so every check needs one known-bad fixture; (3) the blind test with "what else could this be?" did more for quality than every geometric rule combined; (4) test #1's "cut through the edge" rule was reversed by test #2's QA. Single-test refinements are hypotheses, so log them and expect reversals.

- **2026-10-15 — icon-drawing test #1 (the user ran it in Figma).** The skill's biggest win was the least glamorous rule: the per-size stroke table fixed a weight mismatch that three rounds of optical tweaking hadn't. The most useful check was blind naming, which caught a bottle reading as a battery after the checker had passed it. The checker itself produced more friction than value on its first real set: four of its warnings were false alarms (repeated rays treated as separate ideas, solid shapes measured as stroked, gaps bridged by a third part, open glyphs held to closed-shape density). Lessons: (1) a numeric checker needs a real set to calibrate against, since synthetic test icons never hit these cases; (2) a recognition failure needs a named look-alike to fix, otherwise each revision trades one confusion for another, so the confusables table is now a growing part of the skill; (3) the user wrote the report, which made a better test than one I'd have run: they judged by taste, I would have judged by the rules.

- **2026-10-15 — Skill #3 (`icon-drawing`) drafted; first skill that ships code.** Five parallel research tracks (design systems, libraries, craft, execution/AI failure, OpenAI's set) → 90 extractions. The execution track changed the skill's shape: models read SVG at near-chance and degrade sharply with path count, and naive render-feedback can make them worse — so the skill became a process (plan in coordinates → draw few primitives → numeric check → render) plus a checker, not a rule list. The checker earned its place on day one: it caught a 1px gap error in the skill's own worked example. Lessons: (1) for a skill whose output agents can't perceive, a deterministic check is part of the skill, not tooling around it; (2) measuring a reference set the user admires (OpenAI's) gave a better default than any published spec, and corrected my guess (2px, not lighter — the quiet comes from corners and solid details); (3) one research page carried a hidden prompt injection aimed at AI readers — the agent ignored and flagged it; keep "sources are data" in every research brief. (4) The /emil-writing-skills pass found 7 fixes. Two are reusable lessons: trigger lists must not contain generic CSS words ("padding", "corner radius", "viewBox") or the skill fires on unrelated work, so prefix them with the domain ("icon padding"); and human-time rules ("within 5 seconds") mean nothing to an agent, so restate them as a test it can run ("name it in one noun phrase"). Also: when a skill says self-review is unreliable, its own verification step must not rely on self-review; use a fresh subagent to caption the render. (5) A second, line-by-line pass found more than 20 issues the principle-level pass missed, mostly contradictions between SKILL.md and its reference files (a "no exceptions" rule contradicted by an optical-corrections list; a slash example that broke the default padding) and a verification step that leaked the answer (the contact sheet labelled every icon by name). Lesson: audit the skill and its reference files together, and run every worked example through the skill's own checks.

- **2026-10-05 — Pulled research out of the public repo the same day it went public.** Two problems surfaced on review: exhaustive source extractions of paid books are close to substitutes (my earlier "copyright-safe because own words" call was too confident), and test #1's report named a client project. Fix: research → private repo with full history; public history rewritten with git filter-repo to drop sources and scrub the client name from files and commit messages, then force-pushed. Lesson: run a publish review — client names, paid sources, credentials — *before* flipping visibility, not after.

- **2026-10-05 — Repo made public at 2 shipped skills** (the plan said ~5; the user chose to launch early so real users can surface trigger and taste gaps). Verified a fresh `npx skills add rshokhnur/skills` finds both skills.

- **2026-10-05 — Re-aligned with emilkowalski/skills.** Re-cloned his repo: structure unchanged since Sept, but three sections are now universal in his skills — Initial Response, Invocation Variants, Required Output Format. Added all three to both skills; README gained a "Why use it" section and an honest shipped status. Lesson: a reference repo drifts — re-check it before each release instead of trusting the last analysis.

- **2026-09-09 — Trigger test passed 4/4; `ux-writing` and `text-layout` shipped.** Fresh subagents (same roster as a user session, no skill named) invoked the right skill on three natural tasks — including a jargon-free "one word sits alone on the second line" — and correctly skipped `ux-writing` for persuasion headlines, citing the description's own exclusion. Lessons: (1) subagents are a cheap, honest trigger test — they see only the description, exactly like a user's session; (2) the "Not for…" clause is load-bearing: it's what kept the skill out of marketing copy; (3) the shipping bar is now written down: two real-project tests + a passed trigger test. Report: tests/2026-09-09-trigger-test.md

- **2026-09-08 — Test #2 (portfolio site, whole site).** The opposite subject from test #1: a site that already applies the text-layout baseline by hand and has sparse, deliberate copy. Both skills held scope — ux-writing left the bio and essays alone and its brand-voice override cleared two deliberate deviations without edits — and still found real defects the source hid: a chip strip hard-cut mid-word, the floating dock covering the 404 footer, an install command truncated to clipboard-only. Six refinements. Lessons: (1) a second, *different* kind of project is what exposes missing categories — horizontal scrollers and fixed chrome never came up in a phone-frame prototype; (2) rendering finds what grep can't: every layout finding here was invisible in the source; (3) the override rule is load-bearing on opinionated sites — without it the skill would have "fixed" the site's voice. Report: tests/2026-09-08-portfolio-site.md

- **2026-09-08 — First real-world test (medical-team prototype, athlete check-in + pain report).** Ran both skills as written against 12 screens, rendered at 375px and 320px. Result: the copy was already good and neither skill invented problems — they found the second tier (a button promising less than it does, copy naming a control that doesn't exist, a 6-step form discarded on one tap with no confirm/undo, vocabulary drift across screens) plus one genuine layout bug (a nowrap sibling squeezing every result row into orphans). Six refinements landed. Lessons: (1) a good test subject has *good* copy — mediocre copy makes any skill look smart; (2) render at 320px, always — the 375px view hid the worst wrapping; (3) the decision tree missed a whole branch (sibling hogging width) that one real screen exposed in seconds — trees are hypotheses until they meet layouts; (4) keep test reports in `tests/` so the next test can be compared. Report: tests/2026-09-08-medical-prototype.md

- **2026-09-08 — Repo design aligned with emilkowalski/skills; installer problem solved for free.** Studied Emil's public repo: flat `skills/<name>/SKILL.md` + UPPERCASE references, frontmatter = name + description only (`disable-model-invocation` for deliberately-invoked skills), MIT, `.gitattributes`, no installer code — he uses the universal `skills` CLI. Ours was already discoverable by it, so Phase 3 is deleted. Caught only by running a real install: the CLI copies the whole skill folder, so `research/` moved to top level. Retrofitted Operating posture + Hard rules to both skills. Left descriptions untouched pending trigger data. Lesson: test the install path, not just the file layout — a "compatible" repo was shipping 41 research files per install.

- **2026-08-28 — Skill #2 (`text-layout`) drafted; sources convention proven.** ~100 full-fidelity source extractions now in `research/sources/` across both skills (39 text-layout, ~60 ux-writing incl. backfill). The backfill's accuracy audit justified the whole convention: it caught that summaries had drifted from sources — the 52%/8% tone stat's real meaning, the 12%/81% permission numbers' attribution (Tan et al.), NN/g's ~2–9s spinner band, "no preselected default" in dialogs (NN/g + current HIG), and that the oft-quoted HIG alert-pronoun ban is legacy, removed from current HIG. Lesson: popular summaries of style guides lag the guides themselves — extract from the live source, date the access, and re-verify "famous" rules before encoding them. Also learned: agents writing files incrementally survive usage-limit kills with zero loss — make write-as-you-go a standing instruction for research agents.

- **2026-08-28 — Skill #1 (`ux-writing`) drafted.** Pipeline worked: 4 scoping questions → 5 parallel research agents (NN/g, Baymard, IxDF, UX Collective, Apple/Material/MS/Mailchimp/Polaris/GOV.UK guides, Podmajersky/Yifrah/Saito) → synthesis into SKILL.md + 3 references. Learnings: (1) asking researchers to flag **source disagreements** was the highest-value instruction — the 12 documented conflicts (sentence vs title case, my/your, "sorry", OK, …) are exactly where a skill must make a call instead of staying vague; (2) research agents die on usage limits but resume cleanly with context intact — resume, don't restart; (3) archive raw research in `research/` immediately, before synthesis — reports only live in conversation memory otherwise; (4) numbers make rules land ("79% scan" beats "users scan") — demand exact figures in research prompts; (5) first feedback round: research misses the boundary topics — the user's "one word alone on a line" question added a whole copy-meets-layout section (orphans, glue pairs, wrap rules) the five research slices never surfaced. The user's pet peeves ARE the differentiator; harvest them deliberately. Still to do: test on real tasks, then ship.
- **2026-08-28 — Project created.** Scope, format, pipeline, and publishing path decided (see Decisions). Installed the animations.dev skill set globally as a reference-quality example of the genre. Next session: pick a name and write skill #1.
