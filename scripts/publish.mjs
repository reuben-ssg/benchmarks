// Publishes one bench workflow run as a dataset: results/<date>/<platform>/ for each platform,
// a README for the run, and its rows appended to results/history.csv.
//
// Usage:
//   node scripts/publish.mjs <artifacts-dir> --date YYYY-MM-DD --trigger <release|manual> --run-url <url>
//                            --reuben-ref <ref> [--baseline-ref <ref>]
//     <artifacts-dir> holds one bench-<platform>-<run id> folder per platform, as actions/download-artifact writes them.
//     A platform whose run didn't finish (no rows.csv) is left out. Prints the dataset folder.
//   node scripts/publish.mjs --has-ref <ref>
//     Exits 0 if results/history.csv already has a dataset for that Reuben ref, 1 if not.
// Both take --results <dir>, the results folder to read and write, which defaults to this repository's results/.
// The workflow points it at a checkout of the `results` branch, where published datasets live.
//
// Only the files a run writes are copied (.json, .txt, .md and .csv), so nothing else that ends up in an
// artifact can reach the published branch.
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] ?? '' : '';
};

const ROOT = path.join(import.meta.dirname, '..');
const RESULTS = path.resolve(opt('results') || path.join(ROOT, 'results'));
const HISTORY = path.join(RESULTS, 'history.csv');
const PUBLISHED = /^(?:[a-z][a-z0-9_]*-)?\d+\.(?:json|txt)$|^conditions-\d+\.txt$|^(?:table\.md|rows\.csv|versions\.txt)$/;
const COLUMNS = [
  'dataset', 'date', 'trigger', 'platform', 'machine', 'runner', 'reuben_ref', 'reuben', 'reuben_commit',
  'baseline_ref', 'baseline', 'scenario', 'size', 'case', 'runs', 'median_ms', 'min_ms', 'mean_ms', 'stddev_ms', 'cpu_ms',
  'peak_rss_mib', 'output_bytes',
];

// A small CSV reader: quoted fields may hold commas and doubled quotes, never newlines.
const parseLine = (line) => {
  const out = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cur += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out;
};
const readCsv = (file) => {
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/).filter(Boolean);
  const head = parseLine(lines[0]);
  return lines.slice(1).map((l) => Object.fromEntries(parseLine(l).map((v, i) => [head[i], v])));
};
const q = (v) => (/[",\n]/.test(String(v ?? '')) ? `"${String(v).replace(/"/g, '""')}"` : String(v ?? ''));

if (args[0] === '--has-ref') {
  const ref = args[1];
  const found = fs.existsSync(HISTORY) && readCsv(HISTORY).some((r) => r.reuben_ref === ref);
  process.exit(found ? 0 : 1);
}

const src = args[0];
const date = opt('date');
if (!src || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
  console.error('usage: publish.mjs <artifacts-dir> --date YYYY-MM-DD --trigger <t> --run-url <url> --reuben-ref <ref> [--baseline-ref <ref>] [--results <dir>]');
  process.exit(2);
}

const versions = (dir) => {
  const v = {};
  for (const line of fs.readFileSync(path.join(dir, 'versions.txt'), 'utf8').split(/\r?\n/)) {
    const m = line.match(/^([a-z_]+): (.*)$/);
    if (m) v[m[1]] = m[2].trim();
  }
  return v;
};

const platforms = fs.readdirSync(src)
  .map((d) => ({ dir: path.join(src, d), name: d.match(/^bench-(.+)-\d+$/)?.[1] }))
  .filter((p) => p.name && fs.existsSync(path.join(p.dir, 'rows.csv')))
  .sort((a, b) => a.name.localeCompare(b.name));
if (!platforms.length) {
  console.error(`no finished platform runs in ${src}`);
  process.exit(1);
}

// One folder per run: the date, or the date and a counter when that date already has one.
let dataset = date;
for (let i = 2; fs.existsSync(path.join(RESULTS, dataset)); i++) dataset = `${date}-${i}`;
const out = path.join(RESULTS, dataset);

const rows = [];
const summaries = [];
for (const p of platforms) {
  const dest = path.join(out, p.name);
  fs.mkdirSync(dest, { recursive: true });
  for (const e of fs.readdirSync(p.dir, { withFileTypes: true })) {
    if (e.isFile() && PUBLISHED.test(e.name)) fs.copyFileSync(path.join(p.dir, e.name), path.join(dest, e.name));
    else console.error(`not publishing ${p.name}/${e.name}: not a file a run writes`);
  }
  const v = versions(dest);
  for (const r of readCsv(path.join(dest, 'rows.csv'))) {
    rows.push({
      dataset, date, trigger: opt('trigger'), platform: p.name, machine: v.machine ?? '', runner: v.runner ?? '',
      reuben_ref: opt('reuben-ref'), reuben: v.reuben ?? '', reuben_commit: v.reuben_commit ?? '',
      baseline_ref: opt('baseline-ref'), baseline: v.baseline ?? '', ...r,
    });
  }
  // Every table at the largest size (the bare cases and each scenario), for the README.
  const tables = fs.readFileSync(path.join(dest, 'table.md'), 'utf8').trim().split(/\n(?=## )/);
  const size = (t) => parseInt(t.match(/(\d+) pages/)?.[1] ?? '0');
  const max = Math.max(...tables.map(size));
  summaries.push({ name: p.name, v, largest: tables.filter((t) => size(t) === max) });
}

const v0 = summaries[0].v;
const readme = [
  `# ${dataset}: ${v0.reuben ?? 'Reuben'}${v0.baseline ? ` against ${v0.baseline}` : ''}`,
  '',
  `Published by the \`bench\` workflow (${opt('trigger') || 'manual'} run): ${opt('run-url')}`,
  '',
  `- \`reuben\` is \`${opt('reuben-ref')}\`${v0.reuben_commit ? ` at \`${v0.reuben_commit.slice(0, 7)}\`` : ''}${v0.reuben ? `, which reports \`${v0.reuben}\`` : ''}.`,
  ...(opt('baseline-ref')
    ? [`- \`reuben baseline\` is \`${opt('baseline-ref')}\`${v0.baseline_commit ? ` at \`${v0.baseline_commit.slice(0, 7)}\`` : ''}${v0.baseline ? `, which reports \`${v0.baseline}\`` : ''}. It builds the same case folder, so the table shows no output bytes for it.`]
    : []),
  '- Every other tool is at the version the workflow pins; each platform\'s `versions.txt` lists them.',
  '',
  'Each platform ran every case interleaved in one hyperfine run per size, on a shared GitHub-hosted runner.',
  'Compare cases within a platform, and the same platform across datasets; times from different platforms are different machines.',
  'Every row is also in `../history.csv`.',
  '',
  '| Platform | Machine | Runner |',
  '| --- | --- | --- |',
  ...summaries.map((s) => `| [${s.name}](${s.name}/table.md) | ${s.v.machine ?? ''} | ${s.v.runner ?? ''} |`),
  '',
  ...summaries.flatMap((s) => s.largest.flatMap((t) => [t.replace(/^## /, `## ${s.name}, `), ''])),
].join('\n');
fs.writeFileSync(path.join(out, 'README.md'), readme);

// Rows written before a column existed get it filled in: `scenario` is `bare` for them, anything else empty.
if (fs.existsSync(HISTORY) && fs.readFileSync(HISTORY, 'utf8').split(/\r?\n/, 1)[0] !== COLUMNS.join(',')) {
  const old = readCsv(HISTORY).map((r) => ({ scenario: 'bare', ...r }));
  fs.writeFileSync(HISTORY, COLUMNS.join(',') + '\n' + old.map((r) => COLUMNS.map((c) => q(r[c])).join(',') + '\n').join(''));
}
const fresh = !fs.existsSync(HISTORY);
const lines = rows.map((r) => COLUMNS.map((c) => q(r[c])).join(','));
fs.appendFileSync(HISTORY, (fresh ? COLUMNS.join(',') + '\n' : '') + lines.join('\n') + '\n');
console.log(path.relative(path.dirname(RESULTS), out));
