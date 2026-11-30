# Technical: can the engines reach you?

Step 1 of the audit. Free, needs only web fetch (and server access for logs), and any failure here outranks every content fix. Facts from each vendor's own documentation, checked 2026-11-30; bot names change, so re-check the vendor pages before a client report.

## The crawler table

The rule that site owners get wrong most: **blocking a training bot doesn't affect AI answers; blocking a search or user-fetch bot stops the engine reading your pages,** so answers about you come only from third parties.

| Operator | Training (blocking keeps you out of future model knowledge, not out of search answers) | Search index (keep open) | User-triggered fetch (keep open) | Verify with |
| --- | --- | --- | --- | --- |
| OpenAI | GPTBot | OAI-SearchBot (ChatGPT search; ~24h to take effect) | ChatGPT-User (robots.txt "may not apply") | openai.com/gptbot.json, /searchbot.json, /chatgpt-user.json |
| Anthropic | ClaudeBot | Claude-SearchBot | Claude-User (honours robots.txt) | claude.com/crawling/bots.json |
| Perplexity | none (says it doesn't train) | PerplexityBot | Perplexity-User (generally ignores robots.txt) | perplexity.ai/perplexitybot.json, /perplexity-user.json |
| Google | Google-Extended (a robots token, not a crawler: Gemini training plus grounding in the Gemini app and Vertex AI; blocking it can reduce Gemini-app citations) | Googlebot (feeds AI Overviews and AI Mode) | Google-Agent and other user-triggered fetchers | reverse DNS to googlebot.com / google.com |
| Microsoft | AI Training preference (published Oct 2026, honoured from 2027-02-01); page-level `ai-grounding:disallow` removes pages from Copilot and Bing AI answers, so never set it by accident. NOARCHIVE/NOCACHE stop acting as AI signals from 2027-03-01 | Bingbot (feeds Bing and Copilot) | Copilot has no separate user agent | reverse DNS to search.msn.com |
| Apple | Applebot-Extended (token); `nosnippet` (meta, or `X-Robots-Tag: applebot`) keeps a page out of Apple's AI answer context | Applebot (Siri, Spotlight, Apple AI answers; follows Googlebot rules if not named) | — | reverse DNS to applebot.apple.com |
| Common Crawl | CCBot (widely used for training) | — | — | — |

Consequences:
- **Blocking Google-Extended does not keep a site out of AI Overviews or AI Mode, per Google.** (One peer-reviewed study found sites that block it cited less in AI Overviews; correlational, and against Google's docs. Don't block it expecting either effect.) Those use Googlebot's index. The real Google controls are `nosnippet` / `max-snippet` / `data-nosnippet` (which also shrink normal snippets) and the Search Console setting that excludes a site from generative AI features.
- **A bot-specific group replaces `*` for that bot.** `User-agent: GPTBot` with its own rules ignores everything under `User-agent: *`.
- **Each origin needs its own robots.txt** (`www.`, subdomains, http vs https).
- **robots.txt must answer 200.** Under RFC 9309 a 5xx means "disallow everything"; a CDN challenge page on robots.txt does exactly that.
- **User-triggered fetchers may ignore robots.txt;** only a firewall rule stops them. Blocking them stops the engine reading the page when a user asks about it.

## CDN and firewall traps

- **Cloudflare replaced "Block AI Bots" with Search / Training / Agent controls on 2026-09-15.** New-domain defaults allow Search; ad-supported sites get Training "Disallow AI Training" and Agent "Block on pages with ads", which stops ChatGPT-User, Claude-User and Perplexity-User from reading those pages when a user asks. Legacy "block AI" settings migrated the same way. Check the AI Crawl Control dashboard.
- **"Block" on Training also blocks Googlebot, Bingbot and Applebot** (they are mixed-use crawlers), removing the site from search. "Disallow AI Training" is the setting that keeps search.
- Cloudflare removed Perplexity from its verified-bots list (Aug 2025), so rules that allow only verified bots block PerplexityBot.
- Free-plan Bot Fight Mode can challenge declared AI bots, and custom rules can't override it.
- Pay-per-crawl answers HTTP 402 to bots that don't pay: they get nothing.
- Anthropic's bots never pass CAPTCHAs; OpenAI says the host or CDN must allow its search bot's IP ranges.

**Other hosts** (Vercel, Netlify, AWS, Fastly) have their own bot-protection and challenge modes; check whichever the site uses.

**Check:** fetch the homepage, the key-facts page (pricing, or a person's about/CV page) and robots.txt with each search bot's user agent (`curl -A "<UA>"`, using a string that contains the bot's token, for example one ending in `OAI-SearchBot/1.3; +https://openai.com/searchbot` (OpenAI now prefixes it with a Chrome-like string, so match the token, not the whole string); vendors publish the current strings on the pages in the table) and compare status and body to a browser fetch. A 403, 429, 503, challenge page or empty body is a block. Note that a user-agent test passes even when IP-based blocking would stop the real bot; logs (below) are the real test.

## JavaScript and visible text

- OpenAI's, Anthropic's and Perplexity's crawlers fetch JavaScript files but don't run them (Vercel/MERJ, Dec 2024; Google recommends server rendering for the same reason). Gemini and Applebot do run JavaScript. No newer independent test exists: confirm with the site's own logs.
- **Check view-source, not the rendered page:** product description, pricing, plan limits, feature list, docs content, canonical tag and robots meta must all be in the server HTML.
- **Facts must be in visible text.** Facts only in JSON-LD or hidden microdata weren't picked up in small tests (searchVIU, unverified primary), Microsoft warns about content hidden in tabs, and no engine documents reading PDFs or images for answers.

## Indexing

- **Keep-out and snippet traps:** a page blocked in robots.txt can't show its `noindex`, so to keep a page out of answers use `noindex` and let crawlers read it. Some CMS and SEO plugins default to `max-snippet:0` or `nosnippet`, which quietly removes pages from AI Overviews; check the live headers and meta tags.
- **Google:** indexed (Search Console URL inspection), snippets allowed, not excluded from generative AI features. AI Overviews draw on the index; pages outside the top 10 still get cited, but ranking higher raises the chance (seoClarity: 43% at position 1, 7% at 20).
- **Bing:** indexed in Bing Webmaster Tools. Copilot answers come from Bing; which search provider ChatGPT uses is disputed, so being in Bing is cheap insurance. IndexNow speeds up re-crawling.
- **Hygiene (likely):** clean canonicals and 301s (AI bots hit 404s on about 34% of requests, roughly four times Googlebot's rate), accurate sitemap `lastmod`, visible "last updated" dates that match `dateModified` on pages that really changed.

## Measurement setup (Tier C)

- **Search Console:** the generative-AI report shows AI Overview and AI Mode impressions by page, country and device. No queries and no clicks.
- **Bing Webmaster Tools → AI Performance:** the only first-party citation report from any engine: citations, the queries the AI ran to find your pages, your share of citations.
- **Analytics:** GA4 has a built-in AI Assistant channel. Add a custom channel above Referral matching `chatgpt\.com|chat\.openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|deepseek\.com|grok\.com|meta\.ai`, and count `utm_source=chatgpt.com`. Expect undercounting: some AI clicks arrive as Direct, and AI Overview clicks hide inside Google organic. AI referrals are typically under 1% of sessions and mostly ChatGPT.
- **Server logs** (30+ days, CDN logs preferred because cached hits never reach the origin):
  1. Filter by user-agent token (match the token, not the full string).
  2. Verify each hit against the vendor's published IP list or reverse DNS; count unverified hits as spoofed.
  3. Bucket by purpose: training, search index, user-triggered. User-triggered fetches (ChatGPT-User, Claude-User, Perplexity-User) are the closest log evidence of real people's questions pulling your pages.
  4. Status codes per bot: 403/429/503 mean blocking; 404s mean stale URLs bots still request (add redirects).
  5. Which URLs they fetch: if pricing or comparison pages never appear, check internal links and sitemaps.
  Gemini and Copilot don't show up as distinct bots, so logs undercount AI demand. A fetch is access, not a citation.

- **Traffic drops:** being cited is not being clicked. Users clicked a result on 8% of visits with an AI summary vs 15% without (Pew), and organic CTR fell further on AI Overview queries than on others (Seer). Before blaming AI answers for a drop, split Search Console queries into ones that show an AI Overview and ones that don't, and compare the two groups' click-through over the same dates.

## llms.txt

Not a visibility lever. Google says its Search and AI features don't use it; no other engine has said its answers read it; Ahrefs' log study of 137,000 sites found 97% of llms.txt files were never fetched, and most AI fetches came from training bots and coding agents. It can help developer docs used by coding agents (see `agent-readiness`). If a site ships one anyway, generate it, keep it in version control, and use plain links only: agents may follow its text.
