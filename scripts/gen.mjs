// Generates a benchmark page set: N Markdown pages that vary in length and shape the way a real site's pages do.
//   node gen.mjs <N> <outdir> [--math-text] [--no-code] [--no-math] [--empty]
// --math-text: write the formula as `\$x\$`, which every tool renders as the same plain text.
// --empty: content/ with only the home page (0 generated pages).
//
// The variety comes from a seeded random generator, so every run writes byte-identical pages, and the flags
// change only the lines they name: page 17 has the same sections, lists and links with or without --no-code.
// A change to this file changes the pages, so run.sh records this file's hash in versions.txt as `corpus:`.
//
// Every page keeps what the tools and Reuben's checks rely on:
// - front matter with a title, a description and a weight from 1 (Hugo reads a weight of 0 as none), and no colons
//   in values, so every tool reads it the same;
// - at least two `## Section <n>` headings, since other pages link to `#section-1`;
// - one inline formula, at least one footnote and one table;
// - an image with alt text on every 10th page and one without on every 10th page from page 7;
// - broken links on pages 1 to 3 and bad anchors on pages 4 and 5, for the link-target check.
// Prose never contains `{{` or `{%`, which Reuben, Eleventy and Jekyll would read as template code.
import fs from 'node:fs'; import path from 'node:path';
const [N0, out, ...flags] = process.argv.slice(2); const N = +N0;
const mathText = flags.includes('--math-text');
const noCode = flags.includes('--no-code'), noMath = flags.includes('--no-math'), empty = flags.includes('--empty');
const w = (p, t) => { fs.mkdirSync(path.dirname(p), {recursive:true}); fs.writeFileSync(p, t); };
const C = ['guides','notes','posts','refs'];
const pid = i => 'p' + String(i).padStart(5,'0');
const url = j => `/${C[j % 4]}/${pid(j)}/`;

// mulberry32: small, fast, and the same in every Node version. Each page gets its own stream, seeded by its
// number, so changing N adds or removes pages without changing the ones that stay.
const SEED = 0x5eed2026;
const rng = (n) => {
  let a = (SEED ^ Math.imul(n + 1, 0x9e3779b1)) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const WORDS = ('about above across after again against along also always among answer around away back because ' +
  'before began begin being below between both bring build built call came carry cause change check close ' +
  'come common could count cover current daily data deep design detail different direction does done down ' +
  'during each early earth easy enough even every example face fact family field figure final find first ' +
  'follow form found free friend from full general given good great group grow half hand happen hard head ' +
  'hear help high hold home idea important include inside instead interest keep kind know land large last ' +
  'later learn leave less letter level light line list little live long look machine make many mark matter ' +
  'mean measure might mind more most move much must name near need never next night note number object ' +
  'offer often open order other outside over page paper part pass pattern people perhaps person place plain ' +
  'plan point power present problem produce public question quick quite rather reach read ready real reason ' +
  'record remember rest result right river road round rule same school second section serve service several ' +
  'shape short should show side simple since single small sound space special stand start state still stop ' +
  'story strong study such surface system table take test than their there these thing think third those ' +
  'though thought through time today together told toward travel tree true turn under unit until upon usual ' +
  'value very voice wait walk watch water while whole wide will with within without word work world would ' +
  'write year young').split(' ');

const page = (i) => {
  const r = rng(i);
  const int = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
  const pick = (a) => a[Math.floor(r() * a.length)];
  const chance = (p) => r() < p;
  const word = () => pick(WORDS);
  const words = (n) => Array.from({ length: n }, word).join(' ');
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const target = () => url(int(0, Math.max(0, N - 1)));
  const name = C[i % 4];

  // One sentence: plain words with now and then emphasis, strong text, inline code or a link to another page.
  const sentence = () => {
    const n = int(5, 14);
    const parts = [];
    for (let k = 0; k < n; k++) {
      const x = r();
      if (x < 0.04) parts.push(`*${words(int(1, 3))}*`);
      else if (x < 0.06) parts.push(`**${words(int(1, 2))}**`);
      else if (x < 0.08) parts.push(`\`${word()}_${word()}\``);
      else if (x < 0.10) parts.push(`[${words(int(1, 4))}](${target()})`);
      else parts.push(word());
    }
    return cap(parts.join(' ')) + '.';
  };
  const paragraph = () => Array.from({ length: int(1, 4) }, sentence).join(' ');
  const list = (depth = 0) => {
    const ordered = chance(0.3);
    let s = '';
    const items = int(2, 6);
    for (let k = 0; k < items; k++) {
      s += `${'   '.repeat(depth)}${ordered ? `${k + 1}.` : '-'} ${cap(words(int(2, 9)))}\n`;
      if (depth < 2 && chance(0.12)) s += list(depth + 1);
    }
    return s;
  };
  const table = () => {
    const cols = int(2, 4), rows = int(2, 7);
    const head = ['Key', 'Value', 'Notes', 'Owner'].slice(0, cols);
    let s = `| ${head.join(' | ')} |\n| ${head.map(() => '---').join(' | ')} |\n`;
    for (let k = 0; k < rows; k++) {
      s += `| ${[k === 0 ? 'id' : word(), k === 0 ? String(i) : words(int(1, 3)), ...Array.from({ length: cols - 2 }, () => words(int(1, 4)))].join(' | ')} |\n`;
    }
    return s;
  };
  const CODE = {
    rust: () => `fn main() {\n    let n = ${i};\n    let ${word()} = n * ${int(2, 9)};\n    println!("{}", n);\n}`,
    toml: () => `[${word()}]\n${word()} = ${int(1, 99)}\n${word()} = "${words(2)}"`,
    javascript: () => `export function ${word()}(${word()}) {\n  return ${word()} + ${int(1, 99)};\n}`,
    bash: () => `${pick(['ls', 'cat', 'grep', 'echo'])} ${word()}-${int(1, 9)}.txt`,
  };

  const title = `Page ${i} ${cap(words(int(1, 4)))}`;
  let b = `---\ntitle: ${title}\ndescription: ${cap(words(int(4, 14)))}.\nweight: ${i + 1}\n---\n\n`;
  b += `${paragraph()}\n\n`;
  const sections = int(2, 6);
  const notes = int(1, 3);
  for (let h = 0; h < sections; h++) {
    b += `## Section ${h}\n\n`;
    const blocks = int(1, 3);
    for (let k = 0; k < blocks; k++) {
      const x = r();
      if (x < 0.55) b += `${paragraph()}\n\n`;
      else if (x < 0.8) b += list() + '\n';
      else if (x < 0.9) b += `> ${paragraph()}\n\n`;
      else {
        // A subsection under this section; its id stays unique because it carries both numbers.
        b += `### Section ${h}.${k} ${words(int(1, 3))}\n\n${paragraph()}\n\n`;
      }
    }
    // Every page links to the next page in its collection and to an anchor on it, as before.
    if (h === 0) {
      const nxt = i + 4 < N ? `/${name}/${pid(i + 4)}/` : '/';
      b += `Read on in [the next page](${nxt}) or jump to [its second section](${nxt}${nxt === '/' ? '' : '#section-1'}).\n\n`;
    }
    if (h < notes) b += `${paragraph()}[^${h + 1}]\n\n`;
    // Code is drawn even with --no-code, so the flag changes nothing else on the page.
    if (chance(0.35)) {
      const lang = pick(Object.keys(CODE));
      const code = CODE[lang]();
      if (!noCode) b += `\`\`\`${lang}\n${code}\n\`\`\`\n\n`;
    }
  }
  b += mathText ? `Inline math \\$x^{${i}} + y\\$ and a closing note.\n\n` : noMath ? `Inline text and a closing note.\n\n` : `Inline math $x^{${i}} + y$ and a closing note.\n\n`;
  if (i % 10 === 0) b += `![Bench logo](/img/logo.svg)\n\n`;
  if (i % 10 === 7) b += `![](/img/logo.svg)\n\n`;
  if (i >= 1 && i <= 3) b += `A [broken link](/missing/nope-${i}/) here.\n\n`;
  if (i === 4 || i === 5) b += `A [bad anchor](/guides/${pid(0)}/#no-such-anchor-${i}) here.\n\n`;
  b += table() + '\n';
  for (let k = 1; k <= notes; k++) b += `[^${k}]: ${sentence()}\n`;
  return { name, body: b };
};

const d = out; fs.rmSync(d, {recursive:true, force:true});
w(path.join(d,'static/img/logo.svg'), '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#c60"/></svg>\n');
w(path.join(d,'content/index.md'), `---\ntitle: Bench home\ndescription: Home of the ${N}-page benchmark set.\n---\n\nStart with [the first page](/guides/${pid(0)}/).\n`);
for (let i = 0; i < (empty ? 0 : N); i++) {
  const { name, body } = page(i);
  w(path.join(d,'content',name,pid(i)+'.md'), body);
}
