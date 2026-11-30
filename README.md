# Skills

Agent skills for design, and for the work around shipping it: the judgment behind good interfaces, and how your product shows up to AI. Written down so an AI can apply it.

Agents know every UI pattern and have no taste. Left alone they'll write "Oops! Something went wrong", center a three-line heading, and truncate the one part of a filename that mattered. These skills carry the judgment — with the reasoning behind each rule — so the agent makes the right call the first time, and can extend the logic to cases the skill never mentions.

Every skill here is small and does one job. Big topics are split into siblings: text alone is three skills — what the words say, how the text sits on the screen, and (coming) the typefaces themselves.

## Install

```bash
npx skills@latest add rshokhnur/skills
```

Works with Claude Code, Cursor, Codex, OpenCode, Gemini CLI, and 20+ other agents.

One skill, one agent, no prompts (what a coding agent should run):

```bash
npx skills@latest add rshokhnur/skills --skill text-layout --agent claude-code -y
```

It installs into the current project (`.claude/skills/<name>/`) and writes `skills-lock.json`, which you can commit. Add `-g` to install for your user instead. `--list` shows the skill names.

## Why use it?

Agents don't have taste. They know every pattern and pick the median one: "Successfully saved!" in a toast, "Are you sure?" with OK and Cancel, `text-overflow: ellipsis` that never draws because the flex item refuses to shrink, a heading that strands its last word on a line of its own.

Each of those is small. Together they're the difference between an interface that feels made and one that feels generated. These skills list the mistakes, explain why each one is a mistake, and give the agent a procedure to get it right — tested on real products, not just written down.

## Skills

- **[ux-writing](./skills/ux-writing/SKILL.md)** — Write and review interface copy: buttons, errors, empty states, dialogs, notifications, onboarding. A calm, minimal default voice that yields to your brand voice, tone that adapts to what the user is feeling, and a banned list of the words that make products feel cheap.
- **[text-layout](./skills/text-layout/SKILL.md)** — Make text physically behave: wrapping, orphans, glue, truncation, overflow, line length, and surviving translation, RTL, and 200% zoom. Diagnoses the container before touching the text.
- **[icon-drawing](./skills/icon-drawing/SKILL.md)** — Draw UI icons that read at a glance and belong to one family, in Figma, Paper, or code. The agent plans each icon in coordinates, draws it from a few primitives, and checks it twice: a bundled script catches merged strokes, near-miss joins, clipping and mixed weights, and a contact sheet shows it at real size next to its neighbours. Matches an existing set, or defaults to a quiet, minimal style.

Beyond the interface:

- **[ai-visibility](./skills/ai-visibility/SKILL.md)** — Measure and improve how a product, site or person shows up in ChatGPT, Claude, Gemini, Perplexity and Google's AI answers. Sampled runs with confidence intervals instead of one screenshot, a technical gate first (crawlers, CDN, JavaScript, indexing), and fixes labelled proven, likely or unproven. Works with web search alone, and gets sharper with API keys; it estimates and asks before spending anything, and sends nothing on your behalf.
- **[agent-readiness](./skills/agent-readiness/SKILL.md)** — Test whether coding agents can install and correctly use your SDK, CLI or API from the docs alone, by running them in a sandbox, then fix what they trip on: invented package names, deprecated APIs, docs they can't read, setup that only works on your machine.

## How they're built

Each skill is grounded in primary sources — the research (NN/g, Baymard), the style guides (Apple, Material, Microsoft, Mailchimp, Polaris, GOV.UK), the specs, and the books — read in full before a single rule is written, then shaped by my own taste. Rules carry their reasoning so an agent can extend them to cases the skill never mentions. The source notes stay private; the test reports are public in [`tests/`](./tests).

## Status

Five skills, all shipped. Each one passed tests on real products and a trigger test, where fresh agents with no skill named had to pick it up on their own. `icon-drawing`'s checker and `ai-visibility`'s scorer have their own regression suites (`node tests/checker/run.mjs`, `node tests/visibility/run.mjs`). Test reports are in `tests/`. More skills as they earn their place.

## License

MIT
