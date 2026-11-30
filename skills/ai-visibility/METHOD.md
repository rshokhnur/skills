# Method: measuring AI visibility

SKILL.md owns the process; this file owns how to measure without fooling yourself. Prices and model names were checked on 2026-11-30 and change often: re-check before quoting a cost.

## Why sampling

- **Answers are random draws.** Repeat runs of one prompt returned an identical brand list in under 1% of cases (SparkToro/Gumshoe, 2,961 runs); same-day reruns share about 33–48% of brands (Schulte 2026). Temperature 0 doesn't fix it.
- **Brand presence is stable; URLs and ranks aren't.** Which brands appear holds for weeks without a model update (Żatuchin 2026); which URLs get cited churns (about 45% of AI Overview citations change on regeneration, Ahrefs). So the unit is the **mention rate**, not a rank or a URL.
- **One run per prompt is ±72 points; 5 runs ±24; 7 runs ±16** (95% interval half-width of a per-prompt brand rate, 1.96 × the standard error, Schulte 2026). Precision comes from pooling prompts, not from hammering one.

## Prompt set

1. **Sources, most trusted first:** sales calls and support tickets (the buyer's own words), Search Console question queries and queries of 6+ words, People Also Ask and forum threads, keyword tools, LLM-suggested prompts (reviewed by a human).
2. **One canonical prompt per intent:** conversational, 10–25 words, with the constraints a buyer gives ("for a 5-person agency", "under $50 a month", "that works with Figma").
3. **Mix:**
   - about 80% unbranded (discovery) and 20% branded (reputation and fact-check, scored separately); for a person, up to 60% unbranded, since "who is X" is a main path;
   - intent about 25/50/25 informational / commercial / transactional;
   - types: "best X for Y", "X vs Y", "alternatives to Z", problem-led ("how do I…"), pricing;
   - 2–3 rewordings of the top 5 intents, because formatting alone moves model outputs a lot (Sclar, ICLR 2024).
   - comparison prompts written in 2–3 brand orders, each its own prompt id, because list order alone shifts the top pick.
4. **Size:** 20–50 for a first audit, 100–200 for an ongoing programme.
5. **Tag every prompt:** topic, intent, funnel stage, persona, branded or not, market.
6. **No sales or support data** (a new product, a person): use the owner's own description of what they offer, People Also Ask, forum threads and job or marketplace listings for the role, then review LLM suggestions. Say which sources were missing.
7. **Freeze:** get approval, save as `prompts-v1.json`. Any change creates `v2` and breaks comparability.

`prompts.json` format, used by the script:

```json
[{ "id": "best-crm-small-agency", "text": "What's the best CRM for a 5-person design agency under $50 a month?",
   "topic": "crm", "intent": "commercial", "branded": false, "market": "US" }]
```

## Engines and channels

| Channel | What it measures | How | Caveat |
| --- | --- | --- | --- |
| API, grounded | The model plus its web search | OpenAI Responses + `web_search`; Anthropic Messages + web search tool; Gemini + `google_search`; Perplexity Agent API + `web_search` | A proxy: API vs app brand overlap was only about 6–30% in 2026 studies |
| API, ungrounded | What the model already believes | Same models, search off; DeepSeek's API has no search tool, so it is always this channel | Shows memory, not retrieval |
| SERP API | Google AI Overviews and AI Mode, scored as two channels (they share only 13.7% of cited URLs, and 59% of AI Overviews name no brand at all vs 35% of AI Mode answers) | DataForSEO (async AI Overview on), SerpApi | Fetch each query ≥ 3 times on one device type (mobile vs desktop changes AI Overview sources more than location does); AIO shows on about 60% of question queries, under 10% of short ones |
| Consumer app | What users see (non-English prompts still run English sub-searches in about 78% of sessions, and brand shares swing up to 60 points by language: one market per language, never translated averages) | Manual protocol, or an app scraper (DataForSEO LLM scraper) | Personalisation and memory leak in; log out |

Settings for API runs: provider-default temperature (never 0); search forced on, or recorded when left to the model (in one study 58% of ChatGPT runs cited nothing, so it most likely didn't search); `user_location` set per market (OpenAI, Anthropic, Perplexity support it; Gemini grounding has no documented location field); language in the prompt text; stateless calls; log model id, tool version, date, location, search count, sources and citations.

## Runs per prompt

- **Default:** 10 runs per prompt per engine. 10 calls find about 93–95% of the brands seen across 15 (Żatuchin 2026), and 7+ runs bring the per-prompt standard error under 10 points (Schulte 2026, measured against a 10-run reference, so treat 7 as a floor).
- **Headline numbers pool the prompt set:** 30 prompts × 10 runs = 300 answers per engine, about ±6 points at a 50% rate. That pooled interval treats the 300 answers as independent; they cluster by prompt, so for a claim that matters, bootstrap over prompts.
- **Top up** priority prompts in batches of 10 until their interval is narrow enough for the decision at hand.
- **Precision costs:** a single prompt at ±10 points needs about 97 runs; ±5 needs about 385. Don't.

## Scoring

For each answer (`visibility.mjs score` does this; hand-check about 20 answers first):

- **Mentioned:** any alias of the brand matches as a whole word (case rules per alias; prefix `=` for case-sensitive). One mention per brand per answer. Avoid ambiguous aliases (a first name alone); list namesake phrases under `exclude`. A name that appears only inside "I couldn't find X" counts as unknown, not as a mention.
- **Owned:** domains, or domain paths for profiles on shared hosts (`github.com/name`).
- **Cited:** an owned domain appears in the answer's citations. Open every owned citation before reporting the rate: engines cite invented paths on real domains (404s) and syndicated copies, and in one 2025 test over half of two engines' citations were broken or fabricated. Count canonical owned pages, copies and dead links separately.
- **Retrieved:** an owned domain appears in the sources the engine searched but not in its citations (OpenAI and Anthropic return both).
- **Recommended:** the brand is presented as a pick: first in a ranked list, in a "best/top/recommended" line, or explicitly advised. The script uses a conservative text rule; for a client report, add an LLM judge with a fixed rubric and validate it on 50 hand-labelled answers.
- **First:** the earliest-mentioned brand in the answer.
- **Excluded:** errors, refusals, empty or cut-off answers. Report the count; never score them as "not mentioned".

Rates, per engine × channel × market (× topic when n allows):

- mention rate = answers mentioning the brand / valid answers
- citation rate, recommendation rate, first rate: same denominator
- share of voice = the brand's mentions / all brands' mentions, across every brand found (an open pass finds untracked competitors; add them to `brands.json`)
- top cited domains, and which ones carry competitors but not the brand (the off-site gap list)

## Statistics

- **Interval:** Wilson 95% for every rate. Zero mentions is reported with its upper bound ("0% (0–28) 0/10"), never as a bare 0%.
- **Is a difference real?** Non-overlapping intervals, or a two-proportion z-test at p < 0.05. For two brands in the same answers, McNemar's test.
- **Before/after a change:** detecting 10 points around a 30% rate needs about 330 answers per arm per engine. Pool the identical prompt set; compare against a stable reference brand to separate your change from engine drift.
- **Trends:** 4-week rolling rates; mark model-id changes as breaks.

## Manual protocol (Tier A, free)

For when no API keys exist, or to calibrate API numbers against what users see:

1. `visibility.mjs manual --prompts prompts.json --engines chatgpt,perplexity,gemini > manual.jsonl` writes one template line per prompt × app × repeat. App names (`chatgpt`) differ from API engine names (`openai`) on purpose: they are different channels.
2. The user, logged out (or in a private window), memory off, a fresh chat per prompt, runs each prompt 3–5 times per app, noting country and whether the answer shows sources (logged-out ChatGPT searched on about 10% of prompts vs about 50% logged in, so record it, and score "searched" and "didn't search" runs apart), and pastes each full answer and any cited links into the template.
3. `visibility.mjs score manual.jsonl --brands brands.json`. Label every number "manual sample, n = …". The intervals will be wide; that is the honest result.

## Cost

```
cost ≈ Σ engines [ prompts × runs × markets × per-answer cost ] + SERP fetches, × 1.25 buffer
per-answer cost = searches × search price + input tokens × input price + output tokens × output price
```

Per-answer rules of thumb (2026-11-30; pilot to replace with real usage):

| Engine · model | Search price | ≈ per answer |
| --- | --- | --- |
| OpenAI · gpt-5.4-mini | $10 / 1k calls | $0.02 |
| Anthropic · Haiku 5.5 | $10 / 1k searches | $0.012–0.022 |
| Gemini · 3.8 Flash | 5,000 free / month, then $14 / 1k queries | $0.02–0.03 ($0.005 inside the free tier) |
| Perplexity · sonar (Agent API) | $2.50 / 1k ($1 fast) | $0.005 |
| DataForSEO · Google SERP with async AI Overview | $0.0006 + $0.002 per fetch | $0.003 |
| DataForSEO · AI Mode | — | $0.0012 |

Example: 30 prompts × 10 runs × 4 engines = 1,200 answers ≈ $20–30 with the buffer. Monthly reruns at that size ≈ $25 a month. Always present the estimate, the cap, and the pilot result before the full run.
