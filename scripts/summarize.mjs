// Turns the hyperfine JSON in a results folder into Markdown tables, plus output bytes per case.
// Usage: node scripts/summarize.mjs <results-dir> [--csv]
// --csv prints one row per case and size instead, for scripts/publish.mjs to add to results/history.csv.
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

const sizes = fs.readdirSync(dir).filter((f) => /^\d+\.json$/.test(f)).map((f) => parseInt(f)).sort((a, b) => a - b);
if (csv) console.log('size,case,runs,median_ms,min_ms,mean_ms,stddev_ms,cpu_ms,peak_rss_mib,output_bytes');
for (const n of sizes) {
  const j = JSON.parse(fs.readFileSync(path.join(dir, `${n}.json`)));
  if (!csv) console.log(`\n## ${n} pages\n\n| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |\n|---|---|---|---|---|---|`);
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
      console.log([n, q(r.name), m.length, num(median(wall), 2), num(Math.min(...wall), 2), num(mean(wall), 2), num(stddev(wall), 2), num(median(cpu), 1), num(peak, 1), b ?? ''].join(','));
    } else {
      console.log(`| ${r.name} | ${median(wall).toFixed(1)} | ${Math.min(...wall).toFixed(1)} | ${median(cpu).toFixed(0)} | ${num(peak, 0)} | ${b != null ? b.toLocaleString('en-US') : ''} |`);
    }
  }
}
