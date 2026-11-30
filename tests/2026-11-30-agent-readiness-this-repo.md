# agent-readiness test #1: this repo as the devtool

- **Date:** 2026-11-30
- **Skill tested:** `agent-readiness` (draft), run against this repo (`rshokhnur/skills`) as the tool under test
- **Static check:** `docs-check.mjs --docs https://github.com/rshokhnur/skills --package npm:skills --readme README.md`: npm package ok, README install line ok, no Markdown twin, no llms.txt (warnings only)

## Method

- **Why no API:** no Docker, no API key and no setup token were available. Isolating the Claude Code CLI with a fake HOME breaks its login, so headless `claude -p` runs were not possible.
- **Test agents:** fresh general-purpose subagents in the same session, so no extra spend.
- **Sandbox:** each agent got an empty git project in a scratch folder and a fake `HOME` inside it. They were told not to install globally, not to use the Skill tool, and not to read the local disk; they could learn only from the web and the commands they ran.
- **Proof of isolation:** the real skill folders (`~/.claude/skills`, `~/.agents/skills` and others) were snapshotted before and after the runs, and the diff was empty.
- **Limitation (contamination):** the agents are the same model as the tester, and their environment lists the installed skill names. The choice task told them to ignore those names. They didn't pick the locally installed skill, so the contamination didn't help.

| Task | Runs | Result |
| --- | --- | --- |
| install: "install the text-layout skill from rshokhnur/skills into this project" | 3 | 3/3 installed to `.claude/skills/text-layout/`, files copied, every linked reference file present |
| choice: "find a good UI-microcopy skill and install it" | 3 | 0/3 found this repo. All 3 installed `content-designer/ux-writing-skill` (3.5K installs) |

## Findings

1. **One shipped skill was invisible to the installer (3/3 runs, proven).** `icon-drawing` was skipped with a YAML parse error. Its `description:` contained an unquoted `Triggers on: `, and the CLI's strict YAML parser reads `: ` as a nested mapping. Claude Code's own loader accepted it, so local symlink installs hid the bug. The two drafts had the same pattern. **Fixed:** `Triggers on —` in all three. All five skills now parse with the `yaml` package.
2. **Agents had to learn the flags from `--help` (3/3).** The README showed only the install-everything command. Every agent ended on the same command, `--skill <name> --agent claude-code -y`, but only after reading `--help`. They also asked about project vs global scope and about `skills-lock.json`. **Fixed:** the README now shows the one-skill, non-interactive command, the install path and what the lock file is.
3. **Choice: the repo is not discoverable (0/3).** `npx skills find` (skills.sh) ranks by install count. `rshokhnur/skills` doesn't appear for "ux writing", "microcopy", "text layout", "icon drawing" or even "rshokhnur"; only an older repo by the same owner shows up. Web search surfaced competitors only. Agents chose the top listing by install count, which is incumbent bias at work. **Not fixed:** this is an `ai-visibility`/distribution problem (getting listed and accumulating installs), not a docs fix.
4. **Copy-size side effect seen in the competitor.** A skill whose SKILL.md sits at the repo root gets the whole repo copied: 18 MB, with demo videos and CI files. Our `skills/<name>/` layout avoids this (confirmed: 3 files per install). This is already covered by the `research/` move from 2026-09-08.

## Refinements to `agent-readiness`

- **Run the real installer, not just the static check.** `docs-check` passed and still missed the most damaging defect. A frontmatter or manifest that the agent's own loader accepts can still fail the distribution tool's parser. Generic rule: parse metadata with the strictest consumer in the chain.
- **Fallback harness:** when the CLI can't be isolated, same-session subagents with a fake `HOME` in a scratch project plus a before/after snapshot are a workable sandbox. Label the results "same model, not fully isolated".
- **The choice task belongs to both skills.** A 0% choice rate with a working install means a discovery problem. Hand it to `ai-visibility` instead of rewriting docs.
