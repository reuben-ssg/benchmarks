// Turns the hyperfine JSON in a results folder into Markdown tables, plus output bytes per case.
// Usage: node scripts/summarize.mjs <results-dir> [--csv]
// --csv prints one row per case and size instead, for scripts/publish.mjs to add to results/history.csv.
// <size>.json holds the bare cases and <scenario>-<size>.json each scenario's; the CSV's `scenario` column is
// `bare` for the first.
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2];
const csv = process.argv.includes('--csv');
const median = (a) => {
  const s = [...a].sort((x, y) => x - y);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const stddev = (a) => {
  if (a.length < 2) return NaN;
  const m = mean(a);
  return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1));
};
const bytes = (d) => {
  if (!fs.existsSync(d)) return 0;
  let n = 0;
  for (const e of fs.readdirSync(d, { withFileTypes: true, recursive: true })) {
    if (e.isFile() && e.name !== '.reuben-output') n += fs.statSync(path.join(e.parentPath, e.name)).size;
  }
  return n;
};
// Where each tool writes, read from its command line. The tool is the first word of the case name,
// since the command can start with `node` or `ruby`, or a Reuben binary with any name.
const outDir = (name, cmd) => {
  const tool = name.split(',')[0].trim();
  const arg = (re) => cmd.match(re)?.[1] ?? null;
  const root = arg(/--(?:root|source) (\S+)/);
  if (tool === 'hugo' || tool === 'zola') return root && path.join(root, 'public');
  if (tool === 'eleventy') return arg(/--output=(\S+)/);
  if (tool === 'jekyll') return arg(/--destination (\S+)/);
  if (tool === 'mdbook') return arg(/--dest-dir (\S+)/);
  return root && path.join(root, 'dist');
};
const q = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const num = (x, digits) => (Number.isFinite(x) ? x.toFixed(digits) : '');

// Each size's bare run first, then its scenarios by name.
const runs = fs.readdirSync(dir)
  .map((f) => f.match(/^(?:([a-z][a-z0-9_]*)-)?(\d+)\.json$/))
  .filter(Boolean)
  .map((m) => ({ file: m[0], scenario: m[1] ?? 'bare', n: parseInt(m[2]) }))
  .sort((a, b) => a.n - b.n || (a.scenario === 'bare' ? -1 : b.scenario === 'bare' ? 1 : a.scenario.localeCompare(b.scenario)));
if (csv) console.log('scenario,size,case,runs,median_ms,min_ms,mean_ms,stddev_ms,cpu_ms,peak_rss_mib,output_bytes');
for (const { file, scenario, n } of runs) {
  const j = JSON.parse(fs.readFileSync(path.join(dir, file)));
  const heading = scenario === 'bare' ? `${n} pages` : `${scenario}, ${n} pages`;
  if (!csv) console.log(`\n## ${heading}\n\n| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |\n|---|---|---|---|---|---|`);
  for (const r of j.results) {
    const m = r.measurements;
    const wall = m.map((x) => x.time_wall_clock.value * 1000);
    const cpu = m.map((x) => (x.time_user.value + x.time_system.value) * 1000);
    // hyperfine leaves out memory it can't measure (on Windows), so this can be empty.
    const rss = m.map((x) => x.memory_peak_resident?.value).filter((v) => v != null).map((v) => v / 1048576);
    const peak = rss.length ? Math.max(...rss) : NaN;
    // The baseline builds the same case folder as the measured Reuben, so its output was overwritten.
    const out = r.name.startsWith('reuben baseline') ? null : outDir(r.name, r.command);
    const b = out ? bytes(out) : null;
    if (csv) {
      console.log([scenario, n, q(r.name), m.length, num(median(wall), 2), num(Math.min(...wall), 2), num(mean(wall), 2), num(stddev(wall), 2), num(median(cpu), 1), num(peak, 1), b ?? ''].join(','));
    } else {
      console.log(`| ${r.name} | ${median(wall).toFixed(1)} | ${Math.min(...wall).toFixed(1)} | ${median(cpu).toFixed(0)} | ${num(peak, 0)} | ${b != null ? b.toLocaleString('en-US') : ''} |`);
    }
  }
}
