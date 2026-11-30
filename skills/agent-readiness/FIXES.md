# Fixes: by failure category and evidence

**Proven:** peer-reviewed or reproducible studies agree. **Likely:** vendor-measured, reproducible or consistent across vendors. **Unproven:** recommended but not measured. Verify every applied fix with a rerun of the same tasks.

## By failure category

| Failure (SKILL.md Step 3) | Fix | Evidence |
| --- | --- | --- |
| Invented package | Put the exact install command and exact package name, verbatim, at the top of the README, docs quickstart and llms.txt. Check every documented name resolves on its registry (`docs-check.mjs`). | Likely (inferred from package-hallucination studies and the `huggingface-cli` case, where a fake package got 15k+ downloads after models kept inventing it) |
| Invented member | Current API reference reachable as Markdown; examples that use the real names; errors that name the correct member | Likely (one study): docs in context helped rarely used APIs by about +9 points, but wrong docs retrieved for common APIs cut success by 39 points. Retrieve only for the tool's own APIs, and rerun common tasks to catch the harm |
| Deprecated API | State "X is deprecated, use Y" explicitly in docs, migration guides and error messages; keep every code sample on current APIs | Proven: explicit replacement notes fixed 26–97% of cases depending on the model (Wang, ICSE 2025); old-style samples in context raised deprecated usage to 70–90%. Small models often ignore notes |
| Deprecated API, framework-wide | Ship version-matched docs inside the package, and an always-loaded AGENTS.md block pointing at them | Likely: Vercel measured 100% with an AGENTS.md pointer vs 53% with nothing on Next.js 16 APIs. Docs shipped as a skill also scored 53%, because the agent never invoked it in 56% of runs; it reached 79% only with explicit "use it" instructions. For Claude Code, CLAUDE.md must import the file (`@AGENTS.md`): when both exist it reads only CLAUDE.md |
| Incumbent bias | Comparison and "when to use X instead of Y" pages; concrete, runnable examples for the jobs where the tool is the better pick | Proven that bias exists (Flask chosen 88% vs FastAPI 9%, ACL 2026); likely for the fix. Also an `ai-visibility` question |
| Docs not found | A Markdown twin for every page (`<page>.md` and `Accept: text/markdown`), with the same content as the HTML, code samples included, a visible link to llms.txt on every page, stable URLs with redirects | Likely: 404s per task fell from 2.23 to 0.11 and tokens 26–60% with Markdown plus an llms.txt link (Mintlify's open benchmark); accuracy unchanged |
| Setup / environment | One documented setup command or script; explicit service, env-var and test-runner steps; a path that works when the agent has no network mid-task; checks that pass in a fresh shell | Proven that setup fails for 2024–25 models (34–62% success, SetupBench; 6.7% for non-standard Python setups, EnvBench); retest on current models; likely for the fixes |
| Interactive / auth block | An env-var token that overrides stored credentials (`GH_TOKEN` pattern); a switch that disables every prompt; `--json` output and meaningful exit codes; scoped or test-mode keys; server-side human confirmation for irreversible actions | Likely (GitHub CLI, Auth0, Stripe patterns); flags beat JSON payloads for weaker models (Microsoft's experiment) |
| Context problem | Short, specific instruction files; delete generic overviews | Proven: generic or LLM-written context files gave no gain and cost about 20% more (ETH, peer-reviewed); agents follow them closely, so stale lines spread |
| Silent errors | Errors that say what went wrong, the correct call, and the version | Proven: execution feedback adds 10–20 points (GitChameleon self-debug) |

## AGENTS.md block (likely)

Keep it short and specific. A pointer beats prose:

```md
## <Tool>
This project uses <tool> <version>. Its docs for this exact version are in node_modules/<pkg>/docs/.
Read them before writing <tool> code: APIs changed in <version>, and older patterns from training data are wrong.
```

Claude Code reads AGENTS.md only when there is no CLAUDE.md. When both exist, tell users to add the line `@AGENTS.md` to CLAUDE.md. Test the block with Claude Code in a project that has a CLAUDE.md, or the condition silently does nothing.

## Not worth it, or not yet proven

| Idea | Status |
| --- | --- |
| llms.txt for AI-search visibility | Unproven, contradicted: 97% of files never fetched (Ahrefs, 137k sites). Useful only as a docs map that pages link to |
| llms-full.txt as the main channel | Unproven (weak vendor data) |
| Third-party docs indexes (Context7) | Unproven for task success; one passed planted instructions straight to agents (ContextCrush, fixed before reported exploitation). Claim and check your entry if you list there |
| All-caps "NEVER" rules | Unproven |
| Registering misspellings of the package defensively | Unproven |
| An MCP server | Depends: useful when the API is hard to call correctly from docs; measure it as a condition like any other fix |
| Hidden "AI hints" in pages | No effect in logs (Evil Martians); also indistinguishable from prompt injection |
