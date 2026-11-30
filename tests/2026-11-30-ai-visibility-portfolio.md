# ai-visibility test #1: a person (a designer's portfolio site)

- **Date:** 2026-11-30
- **Skill tested:** `ai-visibility` (first draft), on a design engineer's personal portfolio site, with its public skills repo as owned work
- **Tiers:** A (own web search and fetch, plus the manual-protocol template) and one Tier B engine: DeepSeek's API, which has no web search, so it measures only what the model remembers ("api-ungrounded")
- **Prompt set v1:** 30 prompts in three topics: hiring a design engineer (10), agent skills for design (14), and branded identity questions (6), including one in the subject's native-language spelling. Comparison prompts appear in more than one order, and the top intents have rewordings.
- **Run:** 30 prompts × 10 runs = 300 answers, 0 errors, concurrency 8, 4 min 52 s. The owner approved a $1 cap; about $0.10 was spent, including pilots.

## Results

**Technical gate: passes.** Static hosting with server-rendered HTML and canonicals. All 12 bot user agents tested (search, user-fetch and training) got 200. robots.txt is open.

**Entity: fails first.** A web search for the exact name returns other people, and `site:` on the domain returns nothing in the agent's search backend (unconfirmed for Google and Bing). Owned profiles disagree:
- The GitHub bio is empty.
- Two different social handles are in use.
- The role ("design engineer") and availability aren't in the page text.
- The site's skills page lists 2 of 3 skills.

**DeepSeek (api-ungrounded), Wilson 95%:**

| Group | n | Subject | Notes |
| --- | --- | --- | --- |
| Discovery, global | 210 | mentioned 0% (0–1.8) | Anthropic's skills 38%, the best-known design-engineering author 19%, another skills repo 9% |
| Discovery, native-language market | 30 | mentioned 0% (0–11.4) | no tracked brand mentioned at all |
| Branded, global | 50 | says it knows nothing 86% (74–93) | a mention here is an echo of the prompt, not knowledge |
| Branded, native-language spelling | 10 | 10/10 answers describe the subject | **all ten invent a profile:** a graphic designer and branding specialist from the subject's capital. Every fact in it is made up |

**Diagnosis:** an entity problem, and the model has no memory of the subject. The fixes are boring and off-site: consistent owned profiles, getting the site indexed, listings where peers appear, and honest third-party coverage. The made-up profile in the native-language prompts is a "wrong facts" finding. With no source to trace it to, the fix is an authoritative about page in that language as well.

**Deliverables:** a proposed site diff (role, availability and the full skills list in visible text) and off-site drafts, all `UNSENT`.

## What the test changed in the skill

- **Scorer bugs found by real data, each now a regression test** (`node tests/visibility/run.mjs`):
  - First-place inflation from a recommendation shortcut.
  - Domain matching by host only, so a profile on a shared host never counted as owned.
  - Untracked-brand noise.
  - Unfilled manual templates counted as refusals.
  - `--runs` without a value.
  - The cost cap checked before the buffer.
  - `--pilot` taking only the first 5 prompts.
  - Typographic apostrophes in names.
- **Branded prompts echo the name:** the first scoring said "mentioned 98%" because every branded prompt contains the name. Branded groups now report "says it knows nothing" and tell the reader to check facts by hand. The absence patterns were widened to cover phrasings like "I don't have reliable information".
- **A person path in Step 0:** peers as competitors, the about/CV page as the key-facts page, owned paths on shared hosts, and branded prompts up to 40% of the set.
- **An entity branch, first in the diagnosis tree:** the exact name finds none of the owned pages, or namesakes fill the results.
- **Concurrency with cap reservation:** parallel calls count money in flight against the cap.
