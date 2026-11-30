#!/usr/bin/env node
// Regression checks for skills/ai-visibility/visibility.mjs (scoring and the spending guard; no network).
//   node tests/visibility/run.mjs
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url));
const V = join(here, '../../skills/ai-visibility/visibility.mjs');
const run = (args, env = {}) => { const r = spawnSync(process.execPath, [V, ...args], { cwd: here, encoding: 'utf8', env: { ...process.env, ...env } }); return { out: r.stdout + r.stderr, code: r.status }; };
const cases = [
  { name: 'estimate prices a run', args: ['estimate', '--prompts', 'prompts.json', '--engines', 'openai,anthropic', '--runs', '10'], expect: ['with 25% buffer'] },
  { name: 'run refuses without --yes and a cap', args: ['run', '--prompts', 'prompts.json', '--engines', 'openai'], expect: ['Not running'], code: 2 },
  { name: 'run refuses when the estimate exceeds the cap', args: ['run', '--prompts', 'prompts.json', '--engines', 'openai', '--runs', '10', '--yes', '--max-usd', '0.01'], expect: ['exceeds the cap'], code: 2 },
  { name: 'errors are excluded, not scored as absent', args: ['score', 'runs.jsonl', '--brands', 'brands.json'], expect: ['excluded 1'] },
  { name: 'case-sensitive alias ignores "ACME"/"acme"', args: ['score', 'runs.jsonl', '--brands', 'brands.json'], expect: ['branded  (n = 2)', 'mentioned 50% (9.5–90.5) 1/2'] },
  { name: 'retrieved vs cited are separate', args: ['score', 'runs.jsonl', '--brands', 'brands.json'], expect: ['own domain cited 40% (16.8–68.7) 4/10', 'retrieved but not cited 60% (31.3–83.2) 6/10'] },
  { name: 'gap domains listed', args: ['score', 'runs.jsonl', '--brands', 'brands.json'], expect: ["cited when a competitor appeared and Acme CRM didn't: reddit.com 5"] },
  { name: 'zero shown with an interval, never above 100%', args: ['score', 'runs.jsonl', '--brands', 'brands.json'], expect: ['mentioned 0% (0–43.4) 0/5'], forbid: ['150%'] },
  { name: 'untracked brands surfaced', args: ['score', 'runs.jsonl', '--brands', 'brands.json'], expect: ['Zoho CRM'] },
  { name: 'absence (couldn\'t find X) is not a mention', args: ['score', 'runs-edge.jsonl', '--brands', 'brands-edge.json'], expect: ['named only as unknown/not found 1', 'mentioned 50% (15–85) 2/4'] },
  { name: 'negative and namesake mentions are not recommendations', args: ['score', 'runs-edge.jsonl', '--brands', 'brands-edge.json'], expect: ['recommended 0% (0–49) 0/4'] },
  { name: 'owned path on a shared host (github.com/org)', args: ['score', 'runs-edge.jsonl', '--brands', 'brands-edge.json'], expect: ['own domain cited 25% (4.6–69.9) 1/4'] },
  { name: 'unfilled manual template lines are not refusals', args: ['score', 'runs-edge.jsonl', '--brands', 'brands-edge.json'], expect: ['excluded 0', '1 template lines not filled in yet'] },
  { name: 'manual accepts a positional prompts file', args: ['manual', 'prompts.json', '--engines', 'chatgpt', '--repeats', '1'], expect: ['"channel":"app-manual"'] },
  { name: '--runs without a value is rejected', args: ['run', '--prompts', 'prompts.json', '--engines', 'openai', '--runs'], expect: ['whole number'], code: 2 },
  { name: 'branded: a mention is an echo; "I don\'t have reliable information" counts as knows-nothing', args: ['score', 'runs-edge.jsonl', '--brands', 'brands-edge.json'], expect: ['a mention is an echo', 'say they know nothing 100% (20.7–100) 1/1'] },
  { name: 'manual template', args: ['manual', '--prompts', 'prompts.json', '--engines', 'chatgpt', '--repeats', '2'], expect: ['"channel":"app-manual"'] },
];
let failed = 0;
for (const c of cases) {
  const { out, code } = run(c.args);
  const bad = [...(c.expect || []).filter((s) => !out.includes(s)).map((s) => `missing "${s}"`), ...(c.forbid || []).filter((s) => out.includes(s)).map((s) => `unexpected "${s}"`)];
  if (c.code !== undefined && code !== c.code) bad.push(`exit ${code}, expected ${c.code}`);
  console.log(bad.length ? `FAIL ${c.name}: ${bad.join('; ')}` : `ok   ${c.name}`);
  if (bad.length) failed++;
}
console.log(`\n${cases.length - failed}/${cases.length} passed`);
process.exit(failed ? 1 : 0);
