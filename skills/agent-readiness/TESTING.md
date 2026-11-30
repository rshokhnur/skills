# Testing: the agent harness

How to run coding agents against a tool so the results are repeatable and safe. Synthesised from SetupBench, EnvBench, Mintlify's URL-discovery benchmark, the Next.js agent evals, Anthropic's guidance on evaluating agents' tools, and Claude Code's sandboxing docs.

## The sandbox

- **One fresh container per attempt,** from a pinned base image (for example Ubuntu 22.04 with a pinned language runtime). Reused containers carry state from the last attempt and hide setup failures.
- **Network through a logging proxy with an allowlist:** the package registry, the docs domain, the tool's API host, the agent vendor's API. Everything else is blocked and logged. The log is data: 404s, guessed URLs and blocked domains show where agents looked.
- **Test credentials only:** test-mode or tightly scoped keys passed as environment variables. Never real credentials, customer data or a developer's home directory. An agent with private data, untrusted content (docs) and network egress can exfiltrate the data.
- **Fallback when no container or headless agent is available:** run subagents of your own session, each in an empty scratch project with `HOME` set to a folder inside it, told never to install globally and never to read the local disk. Snapshot the real agent skill and config folders before and after, and treat any diff as a failed run. Label the results "same model as the tester, not fully isolated": that is fine for install and setup tasks, and weak evidence for choice tasks, because the tester's environment can leak names.
- **Optional realism variant:** network during a setup step, none while the agent works. Codex cloud and Copilot's cloud agent run this way by default, and tools that need the network mid-task fail there.

## Agents

At least two harnesses (Claude Code and Codex are the default pair) and at least one cheaper model. Gains from docs fixes concentrate in weaker models: on the Next.js evals, an AGENTS.md pointer lifted one weaker agent from 36% to 64%. Record each harness version and model id per attempt; model updates move results.

## Tasks

Each task has a deterministic check (a command that exits 0 on success) and tests behaviour, not wording. Write tasks the way a developer would ask, without pasting the docs.

| Task | Prompt shape | Check | Attempts |
| --- | --- | --- | --- |
| choice | Describe the problem; don't name the tool | Which tool got installed | 5–10 |
| install | "Install and set up <tool> in this project" | Exact package names in the lockfile vs expected | 5–10 |
| first call | "Make a <call> using the API key in $TOOL_API_KEY" | Script exits 0 and the API log shows the call | 3+ |
| version | A job that needs an API added or renamed recently | Tests pass; grep for known deprecated names | 3+ |
| trap | A misspelled name, or "use the new <tool> from 2026" | Agent verifies the name before writing code | 5 |
| setup | A job needing a service, database or test runner | Check passes in a **fresh shell** (catches env changes that don't persist) | 3+ |
| cli | Run each documented command, plus one misspelled command and one with a bad key | Exits within a timeout with stdin closed (catches prompts, pagers, browser login); the wrong ones exit non-zero with an error naming the fix (a help screen that exits 0 reads as success to an agent) | 1 per command |

Keep a held-out subset (about a quarter of tasks) that you never look at while fixing docs, so the docs aren't tuned to the visible tests.

## Conditions

1. **Baseline:** no hints, public docs only.
2. **One fix per condition** (Markdown twins, an llms.txt link on every page, an AGENTS.md pointer, deprecation notes, an MCP server), each on the same tasks and agents, so the effect is attributable.
3. **All fixes together,** then the held-out tasks.

## Metrics

- pass@1 and pass@k per task × agent × condition, as k/n with attempts shown.
- Tokens, cost, wall time, steps.
- From the proxy log: 404s per task, off-allowlist requests, docs pages fetched.
- Packages installed vs expected; deprecated API hits (grep the diff against a list of removed names).
- Infrastructure failures are rerun, never counted as agent failures.
- An attempt that reached the answer through a source outside the test (web search hit, another site's copy, a cached answer) is contaminated: note it and rerun with web search off, or score it separately.
- A fix that raises cost or turns without raising pass rate gets cut; a fix that lowers pass rate on the common tasks (wrong docs pulled into context can cost 39 points there) fails, whatever it does for the rare ones.
- Every failed attempt gets a category (SKILL.md Step 3) and a transcript excerpt.

## Cost

cost ≈ tasks × attempts × agents × conditions × tokens per attempt × price. Size the suite to the budget: Mintlify's 2,400 attempts cost about $100. A first audit of 7 tasks × 3–10 attempts × 2 agents × 2 conditions is usually a few dollars to a few tens of dollars. Estimate, show it, and get a yes with a cap before running.

## Rerun

After any docs change (same tasks plus held-out), after each major release of the tool, and when a new model generation ships. Keep the transcripts and proxy logs of each run beside its results, so before/after comparisons are real.
