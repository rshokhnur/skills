#!/usr/bin/env node
// Regression suite for skills/icon-drawing/check-icons.mjs.
// Every check has a known-good fixture that must pass and a known-bad one that must fail,
// so a check that silently always passes (as --pair once did) breaks this run.
//
//   node tests/checker/run.mjs

import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const checker = join(here, '../../skills/icon-drawing/check-icons.mjs');

const run = (args) => {
  const r = spawnSync(process.execPath, [checker, ...args], { cwd: here, encoding: 'utf8' });
  return { out: r.stdout + r.stderr, code: r.status };
};

const cases = [
  // good: no ERROR, no WARN, exit 0
  ...['arrow-right', 'calendar', 'info', 'square', 'x-crossing', 'globe-crossing', 'sun-8-rays', 'third-part-bridge']
    .map((n) => ({ name: `good/${n}`, args: [`good/${n}.svg`], forbid: ['ERROR', 'WARN'], code: 0 })),
  { name: 'repeats count once', args: ['good/sun-8-rays.svg'], expect: ['2 parts', 'identical repeated parts'] },
  { name: 'crossing is a junction', args: ['good/x-crossing.svg'], forbid: ['overlap'] },
  { name: 'gap bridged by a third part', args: ['good/third-part-bridge.svg'], forbid: ['visible gap'] },
  { name: 'solid dot measured from its real edge', args: ['good/info.svg'], forbid: ['visible gap'] },

  // bad: each must fail the way it should
  { name: 'bad/transform', args: ['bad/transform.svg'], expect: ['ERROR transform'], code: 1 },
  { name: 'bad/mixed-weight', args: ['bad/mixed-weight.svg'], expect: ['ERROR <path> overrides stroke-width'], code: 1 },
  { name: 'bad/clipped', args: ['bad/clipped.svg'], expect: ['ERROR ink leaves the canvas'], code: 1 },
  { name: 'bad/merged-strokes', args: ['bad/merged-strokes.svg'], expect: ['inks overlap'], code: 1 },
  { name: 'bad/near-miss', args: ['bad/near-miss.svg'], expect: ['inks overlap'], code: 1 },
  { name: 'bad/tight-gap', args: ['bad/tight-gap.svg'], expect: ['WARN', 'visible gap 1px'] },
  { name: 'bad/too-many-parts', args: ['bad/too-many-parts.svg'], expect: ['ERROR 8 parts'], code: 1 },
  { name: 'bad/vector-effect', args: ['bad/vector-effect.svg'], expect: ['ERROR vector-effect'], code: 1 },
  { name: 'bad/half-solid', args: ['bad/half-solid.svg'], expect: ["of this line icon's ink is solid fill"] },
  { name: 'bad/blur-clump', args: ['bad/blur-clump.svg'], expect: ['blur test: a dark clump'] },

  // pairs: same basename in two folders must resolve to two different files
  { name: 'pair matches', args: ['--pair', 'pair/line/ring.svg', 'pair/filled/ring.svg'], expect: ['PAIR pair/line/ring.svg + pair/filled/ring.svg', 'silhouettes match', 'filled carries 1.9'], forbid: ['barely heavier', 'mixed stroke and fill'] },
  { name: 'pair mismatch fails', args: ['--pair', 'pair/line/ring.svg', 'pair/filled/ring-shrunk.svg'], expect: ['ERROR silhouettes differ'], code: 1 },
  { name: 'pair same box, different outline', args: ['--pair', 'pair/line/ring.svg', 'pair/filled/ring-offcurve.svg'], expect: ['outline area differs'], code: 1 },
  { name: 'pair exact copy', args: ['--pair', 'pair/line/arrow.svg', 'pair/filled/arrow.svg'], expect: ['identical files'], forbid: ['barely heavier'] },

  // sheets
  { name: 'svg sheet', args: ['good/calendar.svg', 'good/info.svg', '--sheet-svg', '/tmp/check-icons-selftest.svg'], expect: ['svg sheet →'] },
];

let failed = 0;
for (const c of cases) {
  const { out, code } = run(c.args);
  const problems = [];
  for (const s of c.expect || []) if (!out.includes(s)) problems.push(`missing "${s}"`);
  for (const s of c.forbid || []) if (out.includes(s)) problems.push(`unexpected "${s}"`);
  if (c.code !== undefined && code !== c.code) problems.push(`exit ${code}, expected ${c.code}`);
  if (problems.length) { failed++; console.log(`FAIL ${c.name}: ${problems.join('; ')}`); }
  else console.log(`ok   ${c.name}`);
}
console.log(`\n${cases.length - failed}/${cases.length} passed`);
process.exit(failed ? 1 : 0);
