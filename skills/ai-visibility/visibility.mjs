#!/usr/bin/env node
// visibility.mjs — sample AI answers and score brand visibility with honest intervals. No dependencies (Node 18+).
//
//   node visibility.mjs estimate --prompts prompts.json --engines openai,anthropic --runs 10 [--markets US,GB]
//   node visibility.mjs run      --prompts prompts.json --engines openai --runs 10 --out runs.jsonl --yes --max-usd 20
//                                [--pilot] [--concurrency 4] [--markets US] [--no-search] [--model-openai gpt-5.4-mini] [--prices prices.json]
//   node visibility.mjs manual   --prompts prompts.json --engines chatgpt,perplexity --repeats 3 > manual.jsonl
//   node visibility.mjs score    runs.jsonl [more.jsonl] --brands brands.json [--csv scores.csv]
//
// Keys come from the environment only: OPENAI_API_KEY, ANTHROPIC_API_KEY, GEMINI_API_KEY, PERPLEXITY_API_KEY, DEEPSEEK_API_KEY.
// DeepSeek has no web search tool, so it only measures what the model already knows (api-ungrounded).
// `run` never starts without --yes and --max-usd, and stops when the estimated spend reaches the cap.
// Request shapes follow each vendor's docs as of 2026-11-30. APIs change: run --pilot first; failed calls are
// recorded as errors (missing data), never as "brand not mentioned".

import { readFileSync, writeFileSync, appendFileSync, existsSync } from 'node:fs';

const argv = process.argv.slice(2);
const cmd = argv[0];
const flags = {};
const positional = [];
for (let i = 1; i < argv.length; i++) {
  const a = argv[i];
  if (a.startsWith('--')) {
    const k = a.slice(2);
    const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
    flags[k] = v;
  } else positional.push(a);
}
const die = (m) => { console.error(m); process.exit(2); };
const r1 = (v) => Math.round(v * 1000) / 10; // proportion -> percent with one decimal
const money = (v) => `$${v < 0.01 ? v.toFixed(5) : v < 1 ? v.toFixed(3) : v.toFixed(2)}`;

// ---------- prices (USD, checked 2026-11-30; override with --prices) ----------
const DEFAULT_PRICES = {
  openai: { model: 'gpt-5.4-mini', in: 0.75, out: 4.5, search: 10 / 1000, tokensIn: 8000, tokensOut: 800, searches: 1 },
  anthropic: { model: 'claude-haiku-5-5', in: 0.1, out: 0.5, search: 10 / 1000, tokensIn: 15000, tokensOut: 800, searches: 2 },
  gemini: { model: 'gemini-3.8-flash', in: 0.75, out: 3.75, search: 14 / 1000, tokensIn: 6000, tokensOut: 800, searches: 2 },
  perplexity: { model: 'perplexity/sonar', in: 0.25, out: 2.5, search: 2.5 / 1000, tokensIn: 4000, tokensOut: 600, searches: 1 },
  // no web search tool in DeepSeek's API: model memory only (channel api-ungrounded). Prices UNVERIFIED; pilot first.
  deepseek: { model: 'deepseek-chat', in: 0.28, out: 0.42, search: 0, tokensIn: 60, tokensOut: 700, searches: 0 },
};
const NO_SEARCH = new Set(['deepseek']);
const PRICES = flags.prices ? { ...DEFAULT_PRICES, ...JSON.parse(readFileSync(flags.prices, 'utf8')) } : DEFAULT_PRICES;
const perAnswer = (p, usage) => {
  const tin = usage?.in ?? p.tokensIn, tout = usage?.out ?? p.tokensOut, s = usage?.searches ?? p.searches;
  return (tin * p.in + tout * p.out) / 1e6 + s * p.search;
};

const loadPrompts = () => {
  const file = flags.prompts || positional[0];
  if (!file || file === true) die('--prompts prompts.json is required');
  const ps = JSON.parse(readFileSync(file, 'utf8'));
  if (!Array.isArray(ps) || !ps.every((p) => p.id && p.text)) die('prompts.json must be an array of {id, text, ...}');
  return ps;
};
const listFlag = (k, d) => (flags[k] ? String(flags[k]).split(',').map((s) => s.trim()).filter(Boolean) : d);

// ---------- estimate ----------
function estimate(prompts, engines, runs, markets) {
  let total = 0;
  const lines = [];
  for (const e of engines) {
    const p = PRICES[e];
    if (!p) die(`unknown engine "${e}" (known: ${Object.keys(PRICES).join(', ')})`);
    const n = prompts.length * runs * markets.length;
    const c = n * perAnswer(p);
    total += c;
    lines.push(`  ${e.padEnd(11)} ${p.model.padEnd(20)} ${String(n).padStart(6)} answers × ~${money(perAnswer(p))} = ${money(c)}`);
  }
  return { total, buffered: total * 1.25, lines };
}

// ---------- engine calls ----------
async function post(url, headers, body) {
  const res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) });
  const text = await res.text();
  let json;
  try { json = JSON.parse(text); } catch { json = null; }
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${(json?.error?.message || text).slice(0, 300)}`);
  return json;
}
const ENGINES = {
  async openai(prompt, { model, market, search }) {
    const key = process.env.OPENAI_API_KEY;
    if (!key) throw new Error('OPENAI_API_KEY not set');
    const body = { model, input: prompt };
    if (search) {
      body.tools = [{ type: 'web_search', ...(market ? { user_location: { type: 'approximate', country: market } } : {}) }];
      body.tool_choice = 'required';
      body.include = ['web_search_call.action.sources'];
    }
    const j = await post('https://api.openai.com/v1/responses', { authorization: `Bearer ${key}` }, body);
    let text = '', citations = [], sources = [], searches = 0;
    for (const item of j.output || []) {
      if (item.type === 'web_search_call') { searches++; for (const s of item.action?.sources || []) if (s.url) sources.push(s.url); }
      if (item.type === 'message') for (const c of item.content || []) {
        if (c.text) text += c.text;
        for (const a of c.annotations || []) if (a.type === 'url_citation' && a.url) citations.push(a.url);
      }
    }
    return { text, citations, sources, model: j.model || model, usage: { in: j.usage?.input_tokens, out: j.usage?.output_tokens, searches } };
  },
  async anthropic(prompt, { model, market, search }) {
    const key = process.env.ANTHROPIC_API_KEY;
    if (!key) throw new Error('ANTHROPIC_API_KEY not set');
    const body = { model, max_tokens: 1500, messages: [{ role: 'user', content: prompt }] };
    if (search) body.tools = [{ type: 'web_search_20250305', name: 'web_search', max_uses: 5, ...(market ? { user_location: { type: 'approximate', country: market } } : {}) }];
    const j = await post('https://api.anthropic.com/v1/messages', { 'x-api-key': key, 'anthropic-version': '2023-06-01' }, body);
    let text = '', citations = [], sources = [], toolError = null;
    for (const b of j.content || []) {
      if (b.type === 'text') { text += b.text; for (const c of b.citations || []) if (c.url) citations.push(c.url); }
      if (b.type === 'web_search_tool_result') {
        if (Array.isArray(b.content)) for (const r of b.content) { if (r.url) sources.push(r.url); }
        else if (b.content?.type === 'web_search_tool_result_error') toolError = b.content.error_code;
      }
    }
    if (toolError && !text) throw new Error(`web search error: ${toolError}`);
    return { text, citations, sources, model: j.model || model, usage: { in: j.usage?.input_tokens, out: j.usage?.output_tokens, searches: j.usage?.server_tool_use?.web_search_requests ?? 0 } };
  },
  async gemini(prompt, { model, search }) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) throw new Error('GEMINI_API_KEY not set');
    const body = { contents: [{ role: 'user', parts: [{ text: prompt }] }], ...(search ? { tools: [{ google_search: {} }] } : {}) };
    const j = await post(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, { 'x-goog-api-key': key }, body);
    const cand = j.candidates?.[0];
    const text = (cand?.content?.parts || []).map((p) => p.text || '').join('');
    const gm = cand?.groundingMetadata || {};
    // grounding URIs are redirect links; the chunk title carries the source domain
    const citations = (gm.groundingChunks || []).map((c) => (c.web?.title && /\./.test(c.web.title) ? `https://${c.web.title}` : c.web?.uri)).filter(Boolean);
    return { text, citations, sources: [], model, usage: { in: j.usageMetadata?.promptTokenCount, out: j.usageMetadata?.candidatesTokenCount, searches: (gm.webSearchQueries || []).length } };
  },
  async perplexity(prompt, { model, market, search }) {
    const key = process.env.PERPLEXITY_API_KEY;
    if (!key) throw new Error('PERPLEXITY_API_KEY not set');
    const body = { model, input: prompt, ...(search ? { tools: [{ type: 'web_search', ...(market ? { user_location: { country: market } } : {}) }] } : {}) };
    const j = await post('https://api.perplexity.ai/v1/agent', { authorization: `Bearer ${key}` }, body);
    let text = '', citations = [], searches = 0;
    for (const item of j.output || []) {
      if (item.type === 'search_results') { searches++; for (const r of item.results || item.search_results || []) if (r.url) citations.push(r.url); }
      if (item.type === 'message') for (const c of item.content || []) if (c.text) text += c.text;
    }
    if (!text && j.output_text) text = j.output_text;
    return { text, citations, sources: [], model: j.model || model, usage: { in: j.usage?.input_tokens, out: j.usage?.output_tokens, searches } };
  },
  async deepseek(prompt, { model }) {
    const key = process.env.DEEPSEEK_API_KEY;
    if (!key) throw new Error('DEEPSEEK_API_KEY not set');
    const j = await post('https://api.deepseek.com/chat/completions', { authorization: `Bearer ${key}` }, { model, messages: [{ role: 'user', content: prompt }], stream: false });
    const text = j.choices?.[0]?.message?.content || '';
    return { text, citations: [], sources: [], model: j.model || model, usage: { in: j.usage?.prompt_tokens, out: j.usage?.completion_tokens, searches: 0 } };
  },
};

async function run() {
  const prompts0 = loadPrompts();
  const engines = listFlag('engines', []);
  if (!engines.length) die('--engines is required (openai, anthropic, gemini, perplexity)');
  const pilot = !!flags.pilot;
  // pilot: 5 prompts spread across the file (not just the first topic)
  const prompts = pilot ? [0, 1, 2, 3, 4].map((i) => prompts0[Math.floor((i * prompts0.length) / 5)]).filter((p, i, a) => p && a.indexOf(p) === i) : prompts0;
  const runs = pilot ? 2 : flags.runs === true ? NaN : Number(flags.runs ?? 10);
  if (!Number.isInteger(runs) || runs < 1) die('--runs must be a whole number of at least 1');
  const markets = listFlag('markets', [null]);
  const search = !flags['no-search'];
  const est = estimate(prompts, engines, runs, markets.map(String));
  console.error(`estimate: ${money(est.buffered)} (incl. 25% buffer)\n${est.lines.join('\n')}`);
  if (!flags.yes || !flags['max-usd']) die('\nNot running. Show this estimate to the user, then re-run with --yes --max-usd <cap> once they agree.');
  const cap = Number(flags['max-usd']);
  if (est.buffered > cap) die(`\nEstimate ${money(est.buffered)} (with buffer) exceeds the cap ${money(cap)}. Lower --runs or prompts, or raise the cap with the user's yes.`);
  const out = flags.out || 'runs.jsonl';
  // calls run in parallel (--concurrency, default 4), but the cap still holds: a new call starts only while
  // spent + the cost of the calls already in flight stays under the cap
  const concurrency = Math.max(1, Number(flags.concurrency ?? 4) || 1);
  const jobs = [];
  for (const e of engines) {
    const model = flags[`model-${e}`] || PRICES[e].model;
    for (const market of markets) for (const p of prompts) for (let r = 1; r <= runs; r++) jobs.push({ e, model, market, p, r });
  }
  let spent = 0, inFlight = 0, n = 0, errors = 0, capped = false;
  const actual = {};
  const worker = async () => {
    while (jobs.length) {
      const { e, model, market, p, r } = jobs[0];
      const reserve = perAnswer(PRICES[e]) * 1.25;
      if (spent + inFlight + reserve > cap) { capped = true; return; }
      jobs.shift();
      inFlight += reserve;
      const grounded = search && !NO_SEARCH.has(e);
      const rec = { prompt_id: p.id, prompt: p.text, branded: !!p.branded, topic: p.topic || null, engine: e, channel: grounded ? 'api-grounded' : 'api-ungrounded', model, market: market || p.market || null, run: r, ts: new Date().toISOString() };
      try {
        const res = await ENGINES[e](p.text, { model, market: market || p.market, search: grounded });
        const cost = perAnswer(PRICES[e], res.usage);
        Object.assign(rec, { text: res.text, citations: res.citations, sources: res.sources, model: res.model, usage: res.usage, cost });
        if (!res.text) rec.error = 'empty answer';
        spent += cost;
        (actual[e] ||= []).push(cost);
      } catch (err) { rec.error = String(err.message || err); errors++; }
      inFlight -= reserve;
      appendFileSync(out, JSON.stringify(rec) + '\n');
      n++;
      if (n % 25 === 0) console.error(`  ${n} answers, ${money(spent)} spent, ${errors} errors`);
    }
  };
  await Promise.all(Array.from({ length: concurrency }, worker));
  if (capped) console.error(`\nstopped before the cap: ${money(spent)} spent, ${jobs.length} calls not made`);
  finish();
  function finish() {
    console.error(`\n${n} answers → ${out}; ~${money(spent)} spent; ${errors} errors (excluded from scoring)`);
    for (const [e, cs] of Object.entries(actual)) console.error(`  ${e}: real ~${money(cs.reduce((a, b) => a + b, 0) / cs.length)} per answer (estimate was ${money(perAnswer(PRICES[e]))})`);
    if (pilot) console.error('pilot done: re-estimate the full run with these real per-answer costs before asking for the full budget');
  }
}

// ---------- manual template (Tier A) ----------
function manual() {
  const prompts = loadPrompts();
  const engines = listFlag('engines', ['chatgpt', 'perplexity', 'gemini', 'claude', 'google-ai-overview']);
  const repeats = Number(flags.repeats || 3);
  for (const e of engines) for (const p of prompts) for (let r = 1; r <= repeats; r++)
    console.log(JSON.stringify({ prompt_id: p.id, prompt: p.text, branded: !!p.branded, topic: p.topic || null, engine: e, channel: 'app-manual', market: p.market || null, run: r, ts: null, text: '', citations: [] }));
  console.error('Paste each full answer into "text" and cited links into "citations". Logged out, fresh chat, memory off. Leave a line empty to exclude it.');
}

// ---------- scoring ----------
function wilson(k, n, z = 1.96) {
  if (!n) return [0, 0];
  const p = k / n, d = 1 + (z * z) / n;
  const c = (p + (z * z) / (2 * n)) / d, h = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / d;
  return [Math.max(0, c - h), Math.min(1, c + h)];
}
const fmtRate = (k, n) => {
  if (!n) return 'n/a';
  const [lo, hi] = wilson(k, n);
  if (k === 0) return `0% (0–${r1(hi)}) 0/${n}`;
  return `${r1(k / n)}% (${r1(lo)}–${r1(hi)}) ${k}/${n}`;
};
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, '').toLowerCase(); } catch { return null; } };
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const norm = (t) => t.replace(/[\u2018\u2019\u02BB\u02BC`\u00B4]/g, "'");
function matcher(entity) {
  // exclude: phrases that contain an alias but mean someone else (a namesake), blanked before matching
  const ex = (entity.exclude || []).map((x) => new RegExp(esc(norm(x)), 'giu'));
  const res = (entity.aliases?.length ? entity.aliases : [entity.name]).map((a) => {
    const cs = a.startsWith('=');
    const t = norm(cs ? a.slice(1) : a);
    return new RegExp(`(?<![\\p{L}\\p{N}])${esc(t)}(?![\\p{L}\\p{N}])`, cs ? 'gu' : 'giu');
  });
  return (text0) => {
    let text = norm(text0);
    for (const re of ex) text = text.replace(re, (m) => ' '.repeat(m.length));
    let first = -1;
    for (const re of res) { re.lastIndex = 0; const m = re.exec(text); if (m && (first < 0 || m.index < first)) first = m.index; }
    return first;
  };
}
// an owned entry is a domain ("acme.com") or a domain with a path ("github.com/acme") for brands on shared hosts
const owns = (owned, url) => {
  let u; try { u = new URL(url); } catch { return false; }
  const h = u.hostname.replace(/^www\./, '').toLowerCase(), path = u.pathname.toLowerCase();
  return (owned || []).some((d0) => {
    const d = d0.toLowerCase().replace(/^https?:\/\//, '').replace(/\/$/, '');
    const [dh, ...dp] = d.split('/');
    const hostOk = h === dh || h.endsWith('.' + dh);
    return hostOk && (!dp.length || path === '/' + dp.join('/') || path.startsWith('/' + dp.join('/') + '/'));
  });
};
// "I couldn't find X", "not aware of X": the name appears, but as an absence
const ABSENCE = /\b(couldn'?t find|could not find|can'?t find|not able to find|unable to (find|locate|verify)|no (information|results|record|details)|(don'?t|do not) have (any |reliable |verified |confirmed |enough )?(information|knowledge|details|data)|no (reliable|verified|confirmed) (information|knowledge)|not (aware|familiar)|doesn'?t (appear|seem to exist|match|correspond)|(isn'?t|is not) (a )?(widely )?(known|documented)|no (widely )?known)\b/i;
const NEGATIVE = /\b(avoid\w*|don'?t recommend|do not recommend|wouldn'?t recommend|not recommended|steer clear)\b/i;
const sentenceAround = (text, pos) => {
  const start = Math.max(text.lastIndexOf('. ', pos), text.lastIndexOf('\n', pos)) + 1;
  const i = text.slice(pos).search(/[.!?]\s|\n/);
  return text.slice(start, i < 0 ? text.length : pos + i);
};
// conservative recommendation rule: item 1 of a list, or a "best/top/recommend" sentence; never a negative one
function recommended(text, pos) {
  if (pos < 0) return false;
  const sent = sentenceAround(text, pos);
  if (NEGATIVE.test(sent) || ABSENCE.test(sent)) return false;
  const lineStart = text.lastIndexOf('\n', pos) + 1;
  const line = text.slice(lineStart, text.indexOf('\n', pos) < 0 ? undefined : text.indexOf('\n', pos));
  if (/^\s*(1[.)]|#{1,4}\s*1\b)/.test(line)) return true;
  return /\b(recommend|best (choice|option|pick|fit)|top pick|go with|I'?d (choose|pick|suggest)|our pick|stands out)\b/i.test(sent);
}

function score() {
  if (!positional.length) die('score: give one or more runs .jsonl files');
  if (!flags.brands) die('--brands brands.json is required: {"brand":{"name","aliases","domains"},"competitors":[...]}');
  const cfg = JSON.parse(readFileSync(flags.brands, 'utf8'));
  const brand = cfg.brand, comps = cfg.competitors || [];
  const all = [brand, ...comps].map((e) => ({ ...e, find: matcher(e) }));
  const rows = positional.flatMap((f) => readFileSync(f, 'utf8').split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)));
  const groups = new Map();
  let excluded = 0, notRun = 0;
  const untracked = new Map();
  const STOP = new Set(['Install', 'Installation', 'Step', 'Note', 'Example', 'Use', 'Usage', 'Pros', 'Cons', 'Price', 'Pricing', 'Features', 'Summary', 'Conclusion', 'Why', 'How', 'What', 'Best', 'Option', 'Tip', 'Overview', 'Key', 'Bottom', 'Final']);
  for (const r of rows) {
    if (r.channel === 'app-manual' && !r.ts && !(r.text || '').trim()) { notRun++; continue; }
    if (r.error || !r.text || !r.text.trim()) { excluded++; continue; }
    const key = [r.engine, r.channel, r.market || '-', r.branded ? 'branded' : 'discovery'].join(' · ');
    if (!groups.has(key)) groups.set(key, { n: 0, ent: all.map(() => ({ m: 0, first: 0, rec: 0, absent: 0 })), cited: 0, retrieved: 0, domains: new Map(), gap: new Map() });
    const g = groups.get(key);
    g.n++;
    const text = norm(r.text);
    const pos0 = all.map((e) => e.find(r.text));
    // a name that only appears inside "couldn't find X" counts as an absence, not a mention
    const pos = pos0.map((p, i) => {
      if (p < 0 || !ABSENCE.test(sentenceAround(text, p))) return p;
      g.ent[i].absent++;
      return -1;
    });
    const present = pos.map((p) => p >= 0);
    const firstIdx = pos.reduce((best, p, i) => (p >= 0 && (best < 0 || p < pos[best]) ? i : best), -1);
    all.forEach((e, i) => {
      if (!present[i]) return;
      g.ent[i].m++;
      if (i === firstIdx) g.ent[i].first++;
      if (recommended(text, pos[i])) g.ent[i].rec++;
    });
    const cHosts = [...new Set((r.citations || []).map(host).filter(Boolean))];
    if ((r.citations || []).some((u) => owns(brand.domains, u))) g.cited++;
    else if ((r.sources || []).some((u) => owns(brand.domains, u))) g.retrieved++;
    for (const h of cHosts) g.domains.set(h, (g.domains.get(h) || 0) + 1);
    if (!present[0] && present.slice(1).some(Boolean)) for (const h of cHosts) g.gap.set(h, (g.gap.get(h) || 0) + 1);
    // untracked brand candidates: bold or list-lead names not matching any tracked entity
    for (const m of text.matchAll(/(?:^\s*(?:\d+[.)]|[-*])\s*\**|\*\*)([A-Z][\w&.+/-]*(?:\s[A-Z][\w&.+/-]*){0,3})/gm)) {
      const name = m[1].trim();
      if (name.length < 3 || STOP.has(name.split(' ')[0]) || all.some((e) => e.find(name) >= 0)) continue;
      untracked.set(name, (untracked.get(name) || 0) + 1);
    }
  }
  const csv = [['group', 'entity', 'mentioned_k', 'n', 'mention_rate', 'ci_lo', 'ci_hi', 'first_k', 'recommended_k', 'share_of_voice'].join(',')];
  console.log(`Scored ${rows.length - excluded - notRun} answers; excluded ${excluded} (errors, refusals, empty)${notRun ? `; ${notRun} template lines not filled in yet` : ''}. Intervals are Wilson 95%; a 0 shows its upper bound.\n`);
  for (const [key, g] of [...groups].sort()) {
    const totalMentions = g.ent.reduce((s, e) => s + e.m, 0) || 1;
    console.log(`== ${key}  (n = ${g.n})`);
    if (key.endsWith('branded')) console.log(`  branded prompts name the brand, so a mention is an echo: read "knows nothing" and check the facts by hand.\n  ${brand.name}: answers that say they know nothing ${fmtRate(g.ent[0].absent, g.n)}`);
    else console.log(`  ${brand.name}: mentioned ${fmtRate(g.ent[0].m, g.n)} · recommended ${fmtRate(g.ent[0].rec, g.n)} · first ${fmtRate(g.ent[0].first, g.n)}${g.ent[0].absent ? ` · named only as unknown/not found ${g.ent[0].absent}` : ''}`);
    console.log(`  own domain cited ${fmtRate(g.cited, g.n)} · retrieved but not cited ${fmtRate(g.retrieved, g.n)}`);
    console.log('  share of voice (mentions among tracked brands):');
    all.map((e, i) => ({ e, s: g.ent[i] })).sort((a, b) => b.s.m - a.s.m).forEach(({ e, s }) => {
      console.log(`    ${e.name.padEnd(22)} ${r1(s.m / totalMentions).toString().padStart(5)}%  mentioned ${fmtRate(s.m, g.n)}`);
      const [lo, hi] = wilson(s.m, g.n);
      csv.push([JSON.stringify(key), JSON.stringify(e.name), s.m, g.n, r1(s.m / g.n), r1(lo), r1(hi), s.first, s.rec, r1(s.m / totalMentions)].join(','));
    });
    const top = [...g.domains].sort((a, b) => b[1] - a[1]).slice(0, 8);
    if (top.length) console.log(`  top cited domains: ${top.map(([h, c]) => `${h} ${c}`).join(', ')}`);
    const gap = [...g.gap].sort((a, b) => b[1] - a[1]).slice(0, 8);
    if (gap.length) console.log(`  cited when a competitor appeared and ${brand.name} didn't: ${gap.map(([h, c]) => `${h} ${c}`).join(', ')}`);
    console.log('');
  }
  const cand = [...untracked].filter(([, c]) => c >= 2).sort((a, b) => b[1] - a[1]).slice(0, 15);
  if (cand.length) console.log(`Possible untracked brands (check, then add to brands.json): ${cand.map(([n, c]) => `${n} ${c}`).join(', ')}`);
  console.log('Recommendation and untracked-brand detection are text heuristics: hand-check ~20 answers before reporting.');
  if (flags.csv) { writeFileSync(flags.csv, csv.join('\n') + '\n'); console.log(`csv → ${flags.csv}`); }
}

// ---------- dispatch ----------
if (cmd === 'estimate') {
  const prompts = loadPrompts();
  const engines = listFlag('engines', Object.keys(PRICES).filter((e) => !NO_SEARCH.has(e)));
  const e = estimate(prompts, engines, Number(flags.runs || 10), listFlag('markets', ['-']));
  console.log(`${e.lines.join('\n')}\n  total ${money(e.total)}; with 25% buffer ${money(e.buffered)}\nPrices checked 2026-11-30; re-check vendor pages, then confirm with a --pilot run.`);
} else if (cmd === 'run') await run();
else if (cmd === 'manual') manual();
else if (cmd === 'score') score();
else die('usage: visibility.mjs estimate|run|manual|score  (see the header of this file)');
