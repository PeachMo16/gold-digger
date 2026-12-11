#!/usr/bin/env node
// Only the published table and the public page template are inputs.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const paper = JSON.parse(read('../examples/one-real-run/blackboard.json'));
export const methods = ['DS-GRU', 'RAG', 'Master-Slave'];
const comparisons = ['best', ...methods];

export function compare(row, choice = 'best') {
  if (!comparisons.includes(choice)) throw new Error('Choose best, DS-GRU, RAG or Master-Slave');
  for (const key of [...methods, 'Blackboard']) {
    if (!Number.isFinite(row[key]) || row[key] < 0 || row[key] > 100) throw new Error('Invalid percentage for ' + key);
  }
  const names = choice === 'best' ? methods.filter(m => row[m] === Math.max(...methods.map(k => row[k]))) : [choice];
  const baseline = row[names[0]];
  const points = Number((row.Blackboard - baseline).toFixed(2));
  return { model: row.model, comparator: names.join(' / '), baseline, blackboard: row.Blackboard, points,
    relative: baseline === 0 ? null : Number((100 * points / baseline).toFixed(2)) };
}

export function report(choice = 'best') {
  return { source: paper.paper + '#' + paper.table, metric: paper.metric, comparison: choice,
    rows: paper.rows.map(r => compare(r, choice)),
    cost: { ...paper.cost, source: paper.paper + '#' + paper.cost.figure },
    equalBudgetEstablished: false };
}

export function html() {
  const data = Object.fromEntries(comparisons.map(k => [k, report(k)]));
  const json = JSON.stringify(data).replaceAll('<', '\\u003c');
  return read('./exhibit.html.in').replace('/* REPORTS */', () => json);
}

function main(args) {
  const flags = new Set(args);
  const modes = ['--html', '--json', '--help'].filter(f => flags.has(f));
  if (modes.length > 1 || modes.length !== args.length) throw new Error('Use one of --html, --json or --help.');
  if (flags.has('--help')) return console.log('node tools/exhibit.mjs [--html | --json]\nUses the bundled public table only.');
  if (flags.has('--html')) return process.stdout.write(html());
  const result = report();
  if (flags.has('--json')) return console.log(JSON.stringify(result, null, 2));
  console.log('How big is a 57% gain?   /   57% 是多答对了几题？\n');
  console.log('Model              Best baseline         Macro score         Points   Relative');
  for (const r of result.rows) {
    console.log(r.model.padEnd(19) + r.comparator.padEnd(22) + r.baseline.toFixed(2).padStart(5) + '% → ' +
      r.blackboard.toFixed(2).padStart(5) + '%       ' + r.points.toFixed(2) + '    ' + r.relative.toFixed(2).padStart(5) + '%');
  }
  const c = result.cost, m = c.approximateCostMultipliers;
  console.log('\nMacro averages cannot recover the number of additional correct answers.\n' + result.source);
  console.log('\nSeparate cost sample · ' + c.model + ' · ' + c.sampleSize + ' ' + c.benchmark + ' questions');
  console.log('Blackboard costs about ' + m.RAG + '× RAG and ' + m['Master-Slave'] + '× Master-Slave per question.');
  console.log('Would the advantage survive the same total budget? Still open.\n' + c.source);
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  try { main(process.argv.slice(2)); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
