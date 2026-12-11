import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Script } from 'node:vm';
import { compare, html, report } from './exhibit.mjs';

test('Table 1, macro column, with the highest alternative chosen per model', () => {
  const r = report();
  assert.match(r.source, /2510\.01285v2#S4.T1$/);
  assert.deepEqual(r.rows.map(row => [row.baseline, row.blackboard, row.points, row.relative]),
    [[5.03,7.90,2.87,57.06], [14.52,16.54,2.02,13.91], [24.01,28.53,4.52,18.83], [27.63,31.43,3.80,13.75]]);
  assert.equal(r.rows[1].comparator, 'RAG');
  assert.equal(report('Master-Slave').rows[1].baseline, 14.49);
  assert.equal(report('DS-GRU').rows[2].baseline, 7.71);
  assert.equal(report('RAG').rows[0].baseline, 3.87);
  assert.equal(r.cost.sampleSize, 50);
  assert.equal(r.cost.model, 'Gemini 2.5 Pro');
  assert.equal(r.equalBudgetEstablished, false);
  assert.ok(r.rows.every(row => !('cost' in row)));
});

test('zero reference, ties and bad inputs are explicit', () => {
  const row = { model: 'fixture', 'DS-GRU': 0, RAG: 3, 'Master-Slave': 3, Blackboard: 4 };
  assert.equal(compare(row).comparator, 'RAG / Master-Slave');
  assert.equal(compare(row, 'DS-GRU').relative, null);
  assert.throws(() => compare({ ...row, RAG: null }), /Invalid percentage/);
  assert.throws(() => compare({ ...row, Blackboard: 101 }), /Invalid percentage/);
  assert.throws(() => compare(row, 'unknown'), /Choose/);
});

test('the standalone page contains all four comparisons, with scripts and styles inline', () => {
  const page = html();
  const script = page.match(/<script>([\s\S]+?)<\/script>/)[1];
  assert.doesNotThrow(() => new Script(script));
  const data = JSON.parse(script.match(/const reports = (.+);/)[1]);
  for (const key of ['best', 'Master-Slave', 'DS-GRU', 'RAG']) assert.deepEqual(data[key], report(key));
  assert.doesNotMatch(page, /<script[^>]+src|<link |fetch\(|localStorage|XMLHttpRequest|\/Users\//);
  assert.match(page, /default-src 'none'/);
});

test('reproduces from an unrelated directory without incorporating local files', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'exhibit-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  writeFileSync(join(cwd, 'queue.md'), 'DO_NOT_INCLUDE_THIS_SENTINEL');
  const run = flag => spawnSync(process.execPath, [new URL('./exhibit.mjs', import.meta.url).pathname, flag], { cwd, encoding: 'utf8' });
  const page = run('--html');
  assert.equal(page.status, 0);
  assert.equal(page.stdout, html());
  assert.doesNotMatch(page.stdout, /DO_NOT_INCLUDE_THIS_SENTINEL/);
  assert.deepEqual(JSON.parse(run('--json').stdout), report());
  assert.equal(run('--typo').status, 1);
  assert.deepEqual(readdirSync(cwd), ['queue.md']);
});
