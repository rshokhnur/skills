# Skills — Project Doc

> A personal collection of agent skills about design and beyond — written for myself first, published for everyone second.
>
> This is the living document for the project. Every working session that creates or changes a skill should also update this file: the inventory and the decisions, plus the learnings log in `LEARNINGS.md`. It gets smarter as the collection grows.

**Status:** 5 skills **shipped** (`ux-writing`, `text-layout` — 2026-09-09; `icon-drawing` — 2026-10-23; `ai-visibility`, `agent-readiness` — 2026-11-30), ~200 sources archived in the private research repo, 15 test reports in tests/ plus the checker suite in tests/checker/. Installed locally via symlinks into all 5 agents; installable anywhere via `npx skills@latest add rshokhnur/skills`. Public repo: https://github.com/rshokhnur/skills (public since 2026-10-05). (Updated 2026-12-22)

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
| 2026-11-30 | First skills outside design: `ai-visibility` and `agent-readiness` (split, not one skill) | The "and beyond" in the project's scope. Built through the full pipeline from research, not adapted from the source checklist (one tweet, no reasons, "don't invent tactics" locked it to one source). Split because measuring AI answers and testing agent installs have different users, tools and tests |
| 2026-09-08 | License: MIT | Standard for skills repos; permissive copying is the point of publishing |

## Planned repo structure

```
Skills/
├── PROJECT.md          # this file — the living doc
├── LEARNINGS.md        # what we learned about writing skills, newest first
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
- Body follows the `emil-writing-skills` principles:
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
4. **Draft** the SKILL.md (load the `emil-writing-skills` skill first).
5. **Test by running** — two real projects of different kinds (reports in `tests/`), then a trigger test: fresh subagents, natural tasks, no skill named, at least one negative control. A skill that doesn't change the output, or doesn't fire when it should, gets rewritten or killed.
6. **Ship** — mark it `shipped` in the inventory.
7. **Log** — add what we learned to `LEARNINGS.md`.

## Skill inventory

| Skill | Pillar | Status | Notes |
|---|---|---|---|
| `ux-writing` | Product & UX | **shipped** (2026-09-09) | Interface copy only (marketing copy = later skill). Default voice: Apple-calm (minimal, plain, no exclamation) + tone-adaptation procedure by user emotional state. SKILL.md + references/. Research: NN/g, Baymard, IxDF, UX Collective, Material, HIG, Microsoft, Mailchimp, Polaris, GOV.UK, Podmajersky, Yifrah, Saito. 71 source extractions in research/. **Tests:** #1 medical-team prototype (12 findings, 3 refinements) · #2 portfolio site (6 findings, 3 refinements; scope discipline + brand-voice override confirmed) — see tests/ |
| `text-layout` | Design engineering | **shipped** (2026-09-09) | Skill #2, born from the orphans question. How text physically sits in UI: wrapping, breaking, orphans (`text-wrap: balance/pretty`), glue pairs, truncation/`line-clamp`, overflow, line length, alignment/rag, i18n text behavior (CJK/RTL/expansion). Sibling of `ux-writing` (words) and future `typography` (typefaces/scale). Research: MDN/web.dev/CSSWG, Comeau, Shadeed, Butterick, Rutter, NN/g, Baymard, WCAG, W3C i18n — 41 source extractions in research/. **Tests:** #1 medical-team prototype (4 findings incl. an orphan-producing layout bug, 2 refinements) · #2 portfolio site (4 findings: cut chip strip, dock covering footer, truncated command; 3 refinements) — see tests/ |
| `icon-drawing` | Visual craft | **shipped** (2026-10-23) | Skill #3, the user's idea: agents drawing UI icons in Figma, Paper, or code. Drawing only (placement/labels/a11y → future `icon-usage`). Taste spine: minimal, "simple and good at one glance"; refs SF Symbols + OpenAI's product icons. Default style = OpenAI-like (24/2, round terminals, concentric outer 3/inner 1 corners, solid tiny details), measured from ~900 shipped glyphs. Process: style card → metaphor tree → plan in coordinates → draw → optical pass → verify (numbers + render). Ships `check-icons.mjs` (first non-markdown file: lint + contact sheet). Research: Material, SF Symbols, Carbon, Fluent, Polaris, Spectrum, Atlassian, GitLab, Salesforce, Ant; Lucide, Phosphor, Tabler, Heroicons and 10 more libraries; Bjango, Zhang, NN/g; 12 LLM-SVG papers — 90 source extractions in the private research repo. **Tests:** #1 a parenting app's home screen, in Figma (8 icons at 24 + 3 at 20; checker 2 errors → 0, blind naming 8/8; 9 refinements, mostly checker false alarms and a confusables check; part 2, filled variants: 0 errors, 7/7 blind, 7 more refinements incl. a `--pair` mode) · #2 a full 54-icon production set (24+20, line+filled, Figma components; the blind test caught 8 metaphor failures geometry never would; 20+ refinements and a real `--pair` bug fixed) — see tests/. #3 review mode on the portfolio site's code icon set (13 skill fixes) · trigger test 5/5 (incl. padding and logo negatives). Checker regression suite: `tests/checker/run.mjs` |
| `ai-visibility` | Beyond design (growth) | **shipped** (2026-11-30) | Measure and improve how a product shows up in AI answers (ChatGPT, Claude, Gemini, Perplexity, AI Overviews). From a user-supplied checklist, rebuilt through the full pipeline. Interview: public skill that adapts to available tools (web search only → API keys → Search Console/logs); always estimates and asks before any paid call; every tactic evidence-labelled (proven / likely / unproven); deliverable = ranked report, top 5 fixes first, raw run data attached; off-site = drafts and fact corrections only, no seeding; rerun monthly + after model releases, big site changes, competitor launches. Research: 147 sources (platform docs, academic GEO/variance papers, industry citation studies, measurement method, technical/off-site). Draft: SKILL.md + METHOD/TECHNICAL/FIXES + `visibility.mjs` (estimate / run with --yes and a cap / manual / score with Wilson intervals); test suite `tests/visibility/run.mjs` 10/10. **Tests:** this repo (install 3/3, choice 0/3, found the strict-YAML bug); sonner (3/3 correct code, docs' code samples lost in fetch); trigger 6/6; research audit |
| `agent-readiness` | Beyond design (devtools) | **shipped** (2026-11-30) | Sibling of `ai-visibility`: can coding agents find, install and use a devtool from its docs alone, and how to fix the docs. Split out because users, tools and tests differ. Research: 40 sources. Draft: SKILL.md + TESTING/FIXES + `docs-check.mjs` (registry names, Markdown twins, llms.txt link, README install line). **Tests:** 2 done, see `tests/` |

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

Moved to [`LEARNINGS.md`](LEARNINGS.md): what we learned about writing skills, newest first.
