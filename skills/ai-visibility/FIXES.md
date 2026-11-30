# Fixes: what moves AI visibility, by evidence

Every fix carries one label. **Proven:** engine documentation, peer-reviewed or replicated research. **Likely:** one study, correlational data, or engine advice without data. **Unproven:** vendor claims, single vendor studies, failed replications. The top 5 fixes in a report are proven or likely only.

## The short version

What holds up across the research is unglamorous:

1. **Be reachable** (TECHNICAL.md). Proven.
2. **Rank in the engine's search backend for the prompt's underlying queries.** Engines read sources roughly in their search rank order (Bing Copilot: correlation 0.84 with its index, ICLR 2025), and moving a page up in the context gained 2–8× more citation rank than the best content rewrite (C-SEO Bench, NeurIPS 2025, which doesn't model live retrieval). Proven for Bing Copilot; likely elsewhere.
3. **Be present where engines look:** third-party pages made up 64–95% of citations in one study (Chen 2025, preprint; another put brand sites at 57%). Likely.
4. **Answer the exact question on the page,** with the facts in visible text. Likely.
5. **Keep facts consistent and correct everywhere.** Proven as a need (11% of AI Overview claims unsupported by their cited page, Xu 2026); likely as a lever.

Content "tricks" from 2024 mostly failed when re-tested on current models, and every tactic's gain shrank to about zero once competitors copied it (three separate studies).

## Fix by diagnosis

| Diagnosis (SKILL.md Step 4) | Fix | Evidence |
| --- | --- | --- |
| Blocked or unreachable | Open robots.txt to search and user-fetch bots; fix CDN rules; make robots.txt return 200; server-render key facts | Proven (vendor docs) |
| Absent everywhere | Rank for the underlying queries in Google and Bing: a focused page per buyer question, internal links, indexing fixed | Proven for Bing Copilot; likely elsewhere (for Google AI Mode, top-10 rank for the head query explained only about 1 in 8 citations: cover the sub-questions too) |
| Absent from the domains engines cite | Earn honest coverage on those domains (below) | Proven that they dominate; likely that outreach moves it |
| Mentioned, not recommended | Make the comparison facts easy to find and true: transparent pricing, plan limits, real ratings and review counts, honest comparison pages | Likely (a rating edge under 0.1 stars broke incumbent picks in in-context tests, Chu 2026 preprint; not tested in live retrieval) |
| Mentioned, not recommended, with pushy copy | Remove scarcity and exclusivity framing ("only 3 left", "exclusive"); keep true social proof and real discounts | Likely (in-context tests: scarcity and exclusivity hurt selection in every model, social proof and discounts helped; rankers now flag persuasion devices) |
| Retrieved, not cited | Rewrite the page to answer the prompt directly in its first lines, under descriptive headings, with a table where the answer is a comparison | Likely (relevance to the exact query drives adoption, ACL 2024; Microsoft's guidance) |
| Wrong facts about the brand | Fix the brand's own page first; then trace the claim to its source and draft a correction (UNSENT); align the description everywhere | Proven as a need; likely as a lever (entities with consistent Wikipedia/Wikidata facts see fewer hallucinations, correlational) |
| Confused with another company | A clear, consistent entity description (name, category, URL, founders, location) on the site, profiles, Wikidata where eligible | Likely |
| Strong in one engine only | Work that engine's source habits: ChatGPT leans on Wikipedia and Reddit; Perplexity on Reddit; Google AI Mode on fandom, Wikipedia, YouTube, Reddit (Similarweb 2026; Reddit was under 1% of AI Overview references in a peer-reviewed sample); Copilot on Bing's index. Use your own runs' cited domains first | Proven that habits differ; likely for each lever |
| Stale prices or features in answers | Update the pages, visible "last updated" dates that match real changes, `lastmod` in sitemaps, IndexNow | Likely (assistants cite fresher pages than organic for ChatGPT/Perplexity; AI Overviews show no preference) |

## Off-site work: the lines

**Allowed (draft everything; the user sends):**
- Fix profiles the company controls: Google Business Profile, Bing Places, merchant feeds, its own G2/Capterra vendor page, app store listings.
- Pitch the authors of "best X" articles that engines cite: an honest, identified note with facts and a reason the product fits. No payment for inclusion unless the publisher discloses it.
- Correction requests to third-party pages with wrong facts: identified, polite, with a source for the correct fact.
- Wikipedia: disclose conflict of interest (required by Wikipedia's terms), propose changes on the article's talk page with `{{edit COI}}` and independent sources. Never create or write your own article; Wikipedia allows a COI editor only uncontroversial fixes (spelling, broken links, vandalism), so put everything else on the talk page.
- Wikidata: correct clear factual errors with public references.
- Reviews: ask all customers, through closed channels, without filtering for happy ones. Incentives must not depend on a positive review, must be disclosed and stay under platform limits (G2: $100). Reply to reviews publicly with facts.
- Reddit and forums: openly identified brand or staff accounts, factual answers where the product is relevant, each community's self-promotion rule followed. Unproven that it gains citations, and Reddit's share of ChatGPT citations swung from about 7% to 1% to 3% after platform changes: treat it as one channel among several, never the plan.

**Never (refuse, and say why):**
- Fake, bought or staff-written reviews; review gating; pressuring reviewers; unfounded legal threats to remove reviews. Illegal in the US under the FTC rule on reviews (16 CFR 465, since Oct 2024), with civil penalties.
- Sockpuppets, undisclosed paid posting, vote manipulation, fake "independent" comparison sites.
- Undisclosed paid Wikipedia editing.
- Hidden text or prompt injections aimed at AI readers. They work in labs (Nestaas, ICLR 2025: 2.5× recommendations) but are unstable, detectable, against every engine's rules, and collapse when competitors do the same.
- Mass-generated pages for every query variant; seeded fake mentions; made-up statistics or quotes. Google names these as spam.

## On-site content

- **One page per real buyer question** that the prompt set shows the brand losing, answering it in the first lines. Likely.
- **Honest comparison and alternatives pages,** including where the competitor is the better pick. Likely (comparison coverage is heavily cited; honesty keeps them citable and inside review rules).
- **Pricing and plan limits in plain HTML text,** not behind login, JavaScript or images. Proven (crawler behaviour) for reachability; likely for being chosen.
- **Original data people cite** (benchmarks, surveys) when it's real and reproducible; publish only with the user's yes. Likely.
- **Current docs and changelogs:** stale facts are the main source of wrong answers about products. Likely.

## Treat as unproven (never in the top 5)

| Claim | Why it's unproven |
| --- | --- |
| "Add statistics, quotations, citations, an authoritative tone" (GEO 2024: +28–41%) | Measured on a GPT-3.5 lab pipeline with a fixed source set; on gpt-4o-mini, Claude Haiku, o3 and o4-mini only 3 of 54 cases were significant, and "add statistics" hurt in 19 of 24 (C-SEO Bench) |
| Schema markup lifts AI citations | Ahrefs' matched before/after test (1,885 pages) found no lift in ChatGPT or AI Mode; Google says no special schema is needed. Keep it for rich results. Microsoft is the one operator that recommends it for AI answers: likely for Copilot only |
| llms.txt improves visibility | No engine says it uses it for answers; 97% of files never fetched (Ahrefs, 137k sites) |
| Keyword variants, date bumping, "AI-friendly rewrites" sold as a Google lever | Google's 2026 guide calls them unnecessary. Answer-first, self-contained passages stay likely for Bing/Copilot (Microsoft guidance) |
| "AI traffic converts 4.4× / 23× better" | Single vendor sources; the peer-reviewed study (Marketing Science, 973 shops) found it converted worse than most channels in 2024–25, not significantly different from organic; Adobe's retail data later showed it converting better. Compare against your own organic baseline |
| "ChatGPT cites Wikipedia 48% of the time" | That is Wikipedia's share of the top-10 domains; about 8% of all citations in 2024–25 data, 13% in early 2026 (Similarweb) |
| Any GEO vendor's before/after case study | No control groups; engines drift on their own |
| Single-run visibility scores from tools | One run is ±72 points per prompt |

## Brand mentions and backlinks

Brand mentions across the web correlate with AI visibility more than backlinks do (Ahrefs: 0.664 vs 0.218), and Goodie and SE Ranking agree directionally. It's correlational and big brands have both, so label it **likely**, and pursue it only through the allowed off-site work above.
