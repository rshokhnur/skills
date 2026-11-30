# Research coverage audit: ai-visibility and agent-readiness

- **Date:** 2026-11-30
- **Why:** both skills went through two real-project tests each, and the tests rewrote parts of them. Before shipping, every source was re-read against the current skill files.
- **Method:** five Haiku subagents, four on the 147 ai-visibility source files (about 37 each), one on the 40 agent-readiness files. Each reported contradictions and misquotes, missing rules, and outdated facts, citing the source file and the skill phrase. Every change below was checked by hand against the source text first. Claims with no source in the set were reworded or dropped.

## Verified errors fixed

**ai-visibility**
- **Cloudflare was out of date.** The skill said Cloudflare blocks AI crawlers by default since July 2025. Since 2026-09-15 there are Search / Training / Agent controls instead. New defaults allow Search, but ad-supported sites block assistant fetches on pages with ads. "Block" on Training also blocks Googlebot, Bingbot and Applebot. Perplexity is off the verified-bots list. Rewritten in SKILL.md and TECHNICAL.md.
- **The API-vs-app overlap "6–30%" had no source.** The sources say 12–15% of sources (Uberti) and 15–32% of brands (Surfer).
- **"±72 points" was labelled a standard error.** It is the 95% interval half-width. The 7-run threshold now carries the source's own "optimistic" caveat.
- **Wilson example:** 0/10 has an upper bound of 28%, not 31% (the script was already right).
- **Evidence labels:** Chu 2026 is a preprint, not EMNLP 2025. Chen 2025's 64–95% third-party share is a preprint, so likely, not proven. Rank-first is proven for Bing Copilot only (one study found AI Mode top-10 rank explains about 1 in 8 citations).
- **Unsourced "ChatGPT searched in 42% of runs"** is now the sourced "58% of runs cited nothing".
- **Engine habits** are updated to 2026 data (Similarweb), with Reddit's volatility noted and a rule to read cited domains from your own runs.
- **The conversion claim** is reworded: worse than most channels, not significantly different from organic, later better in Adobe retail data.
- **Wikipedia:** COI editors may make uncontroversial fixes; the skill had banned all direct edits.
- **"Training bots: safe to block"** is now explained: blocking keeps you out of future model knowledge, and Google-Extended also covers Gemini-app and Vertex grounding.
- **The OAI-SearchBot user-agent example** is updated (Chrome-like prefix; match the token).
- **The JSON-LD/tabs/PDF claim** is narrowed to what the test covered.

**agent-readiness**
- **"43% of fake names repeated"** becomes 43% of prompts that produced a fake name returned it on all 10 reruns.
- **ContextCrush** was described as "real attacks". It was a vulnerability, fixed before any reported exploitation.
- **The Evil Martians 94%** was a share of all Markdown fetches, not a header rate. Claude Code's own requests were 88% Markdown.
- **Vercel's numbers:** a skill alone scored 53%, the same as nothing; 79% needed explicit instructions.
- **CloudAPIBench:** "proven +3 to +10" becomes likely, +9 on rare APIs and −39 on common ones with bad retrieval.
- **Wang ICSE:** "93–97%" is now the source's range, 26–97% by model.
- **Setup benchmarks** are dated to 2024–25 models.

## Missing rules added

- **ai-visibility:**
  - Open every owned citation (fabricated paths, copies).
  - AI Overviews and AI Mode are scored as two channels, on one device type.
  - Record whether the manual run searched (logged-out vs logged-in ChatGPT: about 10% vs 50%).
  - One market per language (English sub-searches, up to 60-point language swings).
  - Brave's index for Claude.
  - Bing's `ai-grounding` and the 2027 NOARCHIVE change.
  - noindex vs robots.txt, and the CMS `max-snippet:0` trap.
  - Apple's `nosnippet`.
  - Positioning probes, plus a "conditionally retrievable" branch in the diagnosis tree.
  - Scarcity and exclusivity copy hurts selection.
  - Microsoft's schema position.
  - Split Search Console queries with and without an AI Overview before blaming AI for a traffic drop.
- **agent-readiness:**
  - Claude Code reads AGENTS.md only through `@AGENTS.md` when a CLAUDE.md exists.
  - A package must be the project's own.
  - CLI tests include a wrong command and a bad key, which must exit non-zero.
  - Contamination through outside sources.
  - Cut fixes that cost more without helping; fail fixes that hurt common tasks.
  - Markdown twins must match the HTML.

## Not changed

- **Price expiry for Gemini:** the cost table is dated 2026-11-30 and the script takes `--prices`. Prices are re-checked at each run's estimate step.
- **Disputes the skills already present as disputes:** llms.txt, schema, and GEO rewrites.

Both test suites still pass (visibility 17/17), and all five skills' frontmatter parses with a strict YAML parser.
