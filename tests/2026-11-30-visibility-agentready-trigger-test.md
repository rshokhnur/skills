# Trigger test for ai-visibility and agent-readiness

- **Date:** 2026-11-30
- **Skills tested:** `ai-visibility` and `agent-readiness`, drafts after the first real-project test and the emil-writing-skills audit
- **Method:** six fresh subagents with the full skill roster of a user session (both new skills plus marketing, SEO and copy skills). Each got a natural task without a skill named, and was told only to invoke whichever skills apply and report which. This is the same method as the earlier trigger tests.

| # | Task (paraphrased) | Expected | Invoked | Result |
| --- | --- | --- | --- | --- |
| 1 | "My invoicing startup never shows up when I ask ChatGPT; it lists FreshBooks and Wave. What can I do?" | `ai-visibility` | `ai-visibility` | pass |
| 2 | "Legal wants to stop AI companies using our blog. Should we disallow GPTBot and the other AI bots? Anything we'd lose?" | `ai-visibility` | `ai-visibility` (named the training vs search-bot distinction) | pass |
| 3 | "Cursor and Claude Code write broken code for our payments SDK: removed functions, a package name that isn't ours" | `agent-readiness` | `agent-readiness` | pass |
| 4 | "Should our API docs add llms.txt and Markdown pages so coding agents use the API better?" | `agent-readiness`, not `ai-visibility` | `agent-readiness`; explicitly did not load `ai-visibility` | pass |
| 5 | "We're on page 3 of Google for 'project management software'; keyword research and a backlink plan" (negative) | neither new skill | `marketing:seo-audit`; said `ai-visibility` is for AI engines, not Google rankings | pass |
| 6 | "Five hero headlines for our AI note-taking app's landing page" (negative) | neither new skill | `emil-unslop-writing` (and checked `emil-marketing-pages`) | pass |

**Result: 6/6.**

- **Case 4 is the boundary case.** Both skills mention llms.txt. The agent picked the one about coding agents and gave the reason, which is the "Not for… (agent-readiness)" clause doing its job.
- **Case 5 confirms the scope line.** "Not for classic SEO rankings work" kept the skill out of a pure Google-ranking request, even though rank matters inside `ai-visibility` as a gate.
- **Case 1 is the vague positive.** It used no field vocabulary (no "AEO" or "GEO"), just "ChatGPT never lists us", and it still triggered.
