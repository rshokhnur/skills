# ai-visibility test #2: a product with no own domain (this repo)

- **Date:** 2026-11-30
- **Skill tested:** `ai-visibility` (draft), on this repo (`rshokhnur/skills`) as the product
- **Why this subject:** it is the opposite of test #1 (a person with their own domain). Here a product lives only on shared hosts (GitHub, the skills.sh marketplace), and agents choose between competing listings. The agent-readiness choice test had just found 0/3 agents picking it.
- **Tier:** A (own web search and fetch). No paid calls. The portfolio test already measured DeepSeek (ungrounded) on 14 skills-collection prompts: 0/240 mentions. An ungrounded model doesn't change until a release, so a same-day rerun would have bought the same number.

## Part 1: Top 5 fixes

| # | Fix | Where | Evidence | Rerun check |
| --- | --- | --- | --- | --- |
| 1 | Repo metadata: a description naming all three skills, a homepage link, and topics such as `agent-skills` and `claude-code` | GitHub repo settings (proposed command, not run) | likely: topics feed GitHub's crawlable topic pages, where the competitors sit | does the exact name find the repo, and is it on `github.com/topics/agent-skills`? |
| 2 | The owned site's skills page lists all three skills and links to the repo (from test #1) | personal site | likely: entity consistency across owned profiles | does a name search return the site and the repo together? |
| 3 | Directory listings where competitors appear and this repo 404s | claudemarketplaces, tessl, claudeskills.info (UNSENT) | likely: these directories were the domains cited in all 6 searches | does the same slug return 200? |
| 4 | Pitches to the authors of "best design skills" roundups | 3 roundups (UNSENT) | likely: third-party lists are the main cited source for "best X" prompts | mention in the next unbranded run |
| 5 | Let the fixed icon-drawing reach the marketplace page (it lists 2 skills) | skills.sh refreshes on install | proven for this repo: the CLI skipped the skill until commit 3f01eec | does the skills.sh page list 3 skills? |

Not recommended: anything that inflates installs or stars (manipulation; hard rule 5).

## Part 2: Findings

**Technical gate (passes, with one shared-host caveat)**
- GitHub's robots.txt names the AI search bots (OAI-SearchBot, Claude-SearchBot, Claude-User, PerplexityBot) and allows repo pages. It disallows `/raw/` and `/blame/`, so facts must be in the rendered README, not only in raw files.
- `github.com/rshokhnur/skills` returns 200 to every bot user agent tested.
- `skills.sh` sends a 308 redirect to `www.skills.sh`, which returns 200. Its robots.txt allows everything except `/search` and `/api/`.

**Entity and retrieval (fails)**
- 0/6 searches found the repo (anecdotal: one backend, one run each), even for the exact name `rshokhnur/skills`. Unconfirmed for Google and Bing, since this search tool is neither.
- **skills.sh:** the listing pages exist (ux-writing shows 1 install), but the repo is missing from the sitemap (20K skill URLs) and from `npx skills find` for every topic query and for the owner's name. The competitor has 3.5K installs. The marketplace ranks by installs, so a new listing is invisible to the agents that use its search.
- **GitHub metadata:** 0 stars, no topics, no homepage. The description says "Personal collection" and names 2 of the 3 skills.
- **Directories:** with the same slug pattern, the competitor returns 200 and this repo 404s on claudemarketplaces, tessl and claudeskills.info.
- **Cited domains, all 6 searches:** directories and marketplaces (tessl, skills.sh, smithery, claudemarketplaces, mintlify, skillsdirectory, open-design, typingmind, claudeskills.info, playbooks, skillsmp, mcpmarket) and roundup posts (uxplanet, composio, firecrawl, superdesign).
- **Diagnosis:** an entity problem first (the exact name finds nothing), then an off-site gap (absent from every domain the answers cite). Content is not the problem: the agent-readiness test showed agents install and use the skills fine once named.

## Part 3: Decisions for the owner

- Run the proposed `gh repo edit` (recommended: yes).
- Approve each UNSENT draft one at a time.
- Rerun after fixes 1–3 land, plus 2 weeks.

## Part 4: Method box

Tier A. 6 web searches (1 run each, same backend, US, 2026-11-30). Curl checks with OAI-SearchBot, Claude-User, PerplexityBot and browser user agents. skills.sh sitemaps and `npx skills find`. GitHub API metadata. Cost: $0. Drafts and the proposed command are kept outside the repo.

## Refinements to `ai-visibility`

1. **Products without their own domain** (repos, packages, marketplace listings) now follow the shared-host path that only people had. Step 1 checks the host's robots for the exact owned paths. The marketplace's own index (listing, sitemap, ranking signal) counts as a retrieval backend.
2. **The retrieval branch** now says to check directories and marketplaces by the same slug (competitor 200 vs yours 404). This was the fastest, most concrete evidence in the test.
3. **Don't pay to rerun an ungrounded engine** on a topic it was measured on since the last model release.
4. **Confirmed from test #1:** the diagnosis tree's entity branch fired first again, and the fixes are boring (metadata, listings, honest coverage). No content tactic made the top 5.
