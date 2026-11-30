# Reuben benchmarks

How long [Reuben](https://github.com/reuben-ssg/reuben) takes to build the same Markdown site as other static site generators, how much memory it uses, and how heavy the pages it writes are.

Every tool builds the same generated pages with a bare layout: a title, the page content, and nothing else.
[Scenarios](scenarios/README.md) then build the same pages with one more job each, such as listing a collection on every page.

## The pages

`scripts/gen.mjs` writes the pages, and they vary the way a real site's pages do: from about 1.8 KB to 6.6 KB of Markdown, with a median of 2.9 KB.
Each has two to six sections with paragraphs, nested and numbered lists, block quotes, subsections, links to other pages, one to three footnotes, a table, and on four pages out of five, code blocks in Rust, TOML, JavaScript or Bash.
The variety comes from a random generator with a fixed seed, so every run writes byte-identical pages, and growing the page count adds pages without changing the existing ones.
Every dataset's `versions.txt` names the generator by its hash (`corpus: gen.mjs <hash>`), so a change to the pages shows in the history instead of quietly moving the numbers.
The pages are generated rather than committed, because writing 10,000 of them takes about a second, while committing them would add tens of megabytes to the repository with every change.

## What gets measured

| Case | What it is |
| --- | --- |
| `reuben, bare` | Reuben with its defaults: no highlighting, no math, no sitemap, every check off |
| `reuben, bare, footnote back-links off` | The same, with `[markdown] footnote_backlinks = false` (turns off an accessibility feature) |
| `reuben, bare + checks` | Reuben with every accessibility and link check on |
| `hugo, bare, highlighting on` / `off` | Hugo with its default code highlighting, and with `codeFences = false` |
| `zola, bare, highlighting on` / `off` | Zola with a highlighting theme, and without one |
| `eleventy, bare` | Eleventy with a Nunjucks layout, the footnote plugin, and no highlighting plugin |
| `astro, bare, highlighting off` | Astro with a content collection, one page route, no integrations, and `syntaxHighlight: false` |
| `starlight, defaults` | Starlight with its defaults, so its theme, scripts, search index and highlighting are all included |
| `jekyll, bare, highlighting off` | Jekyll with a one-file layout, kramdown, and highlighting turned off |
| `mdbook, bare` | mdBook with a bare `index.hbs`, search and the print page off, and highlighting left to the browser |

The "highlighting off" cases compare like with like, since Reuben doesn't highlight code unless a site turns it on.
Eleventy, Astro, Starlight, Jekyll and mdBook build the same generated pages as the others.
They need a little translation: Hugo, Zola, Astro, and Jekyll read the front matter as it is, Eleventy gets the layout from a data file, and mdBook has no front matter, so `scripts/mdbook-src.mjs` strips it, writes the title as a heading, and lists every page in `SUMMARY.md`.
Starlight necessarily ships its theme, so its numbers show what a docs site costs by default, not a bare layout.
The one change to Starlight is a one-link sidebar, because the default sidebar lists every page on every page, which grows with the square of the page count and would not finish at 10,000 pages.
Astro and Starlight also write `.astro` and `node_modules/.astro` caches, which are deleted before every run with the output folder.
mdBook copies its theme files (CSS, JavaScript and fonts) into every build, so its byte count includes them.
There is no highlighting-on variant for these tools yet.

Each size runs every case interleaved in one [hyperfine](https://github.com/sharkdp/hyperfine) run, so background noise hits them all equally: 15 runs after 2 warm-ups, 5 runs at 10,000 pages.
The output folder is deleted before every run, so every build is a fresh one.

## Running it

You need Node, hyperfine, Hugo, Zola and a Reuben binary.
`scripts/install-tools.sh <dir>` downloads the pinned hyperfine, Hugo, Zola and mdBook into `<dir>`, on Linux (x86-64), macOS (Apple silicon) and Windows.
Eleventy, Astro, Starlight, Jekyll and mdBook are optional: `scripts/setup.sh` and `scripts/run.sh` skip any that isn't installed and say so, so a run with only Hugo and Zola still works.
Set `REQUIRE_TOOLS=1` to make a missing tool an error instead, as the workflow does.

The Node tools (Eleventy, Astro and Starlight) share one install at the exact versions in `tools/node/package.json`.
Run `npm ci` in `tools/node` once, and every case links to that `node_modules`, so no install ever runs inside a timed command.
They run as `node <entry script>`, which is what `node_modules/.bin` does on macOS and Linux, and which also works on Windows.
Jekyll comes from the pinned `tools/ruby/Gemfile` (`bundle install` in `tools/ruby`), through the `ruby` on your `PATH`, and runs as `ruby <its executable>`, without Bundler, so Bundler's start-up isn't timed.
mdBook is found on your `PATH` too.
The tool versions are written to `results/latest/versions.txt`.
On macOS the scripts read the load average and power source to wait for a quiet machine; on Linux they check only the load, and `QUIET=0` skips the wait.
On Windows the scripts run in Git Bash; every path handed to a tool is written `D:/...`, and each Node case links to the shared install with a directory junction.

```sh
scripts/setup.sh                      # generates sets/ and cases/ for 10, 50, 1,000 and 10,000 pages
REUBEN=$(command -v reuben) scripts/run.sh
```

`scripts/run.sh 1000` runs one size.
Set `BASELINE` to a second Reuben binary to time it alongside, for before-and-after comparisons.
Each run writes `results/latest/`, including the tool versions and machine load, `table.md`, and `rows.csv` (the same numbers, one row per case and size); copy it into `results/<date>/` to keep it.

## Running on GitHub Actions

The `bench` workflow runs the benchmarks on GitHub-hosted runners: `ubuntu-24.04` (x86-64), `macos-15` (Apple silicon) and `windows-2025` (x86-64), one job each, so a run doesn't need your laptop.

### Published datasets

Every 6 hours the workflow checks for a new Reuben release.
If the dataset history has nothing for that release yet, it times the release against the one before it, at 10, 50, 1,000 and 10,000 pages on all three platforms, and commits the results to the [`results` branch](https://github.com/reuben-ssg/benchmarks/tree/results):

- `results/<date>/<platform>/` holds each platform's hyperfine output, `table.md`, `rows.csv`, `versions.txt` and `conditions-*.txt`.
- `results/<date>/README.md` names the refs, the commits, each runner image, and the largest size's tables for each platform.
- [`results/history.csv`](https://github.com/reuben-ssg/benchmarks/blob/results/results/history.csv) gets one row per dataset, platform, scenario, size and case, so the whole series loads into a spreadsheet or a notebook in one go.

Datasets live on their own branch for two reasons.
`main` can require pull requests and signed commits with no exception for a bot, and its history doesn't grow by a few megabytes with every release.
The workflow commits through GitHub's API (`scripts/commit-results.mjs`), which signs the commit, so the `results` branch can require signed commits too; the branch only moves forward.
Only the files a run writes (`.json`, `.txt`, `.md` and `.csv`) are published, so nothing else that lands in an artifact reaches the branch.

A second dataset on the same date goes in `results/<date>-2/`, and so on.
A dataset whose `versions.txt` has no `corpus:` line was built from the earlier, uniform pages (about 1 KB each, one Rust block apiece), so compare it with later datasets only by ratios within the dataset.
A platform whose job fails is left out of the dataset, and the others are still published.
hyperfine doesn't measure memory on Windows, so the Windows rows have no peak memory.

Compare cases within one platform, and one platform across datasets.
Times from different platforms are different machines, and none of them is comparable to the macOS laptop runs from before.
Shared runners are also noisier than a quiet laptop, and the hardware behind a label can change, which is why each `versions.txt` records the runner image.

### Running it by hand

Start it from the Actions tab, or with the GitHub CLI:

```sh
gh workflow run bench.yml -f reuben_ref=my-branch -f baseline_ref=main -f platforms=linux
```

The inputs are `reuben_ref` (default `main`), `baseline_ref` (default none), `sizes` (default `"10 50 1000 10000"`), `platforms` (default `"linux macos windows"`), `hash_case` (time Reuben with asset hashing on), and `publish`.
Each platform's summary shows its tables, and its `results/latest` is uploaded as the `bench-<platform>-<run id>` artifact.
With `publish` ticked, a run started from `main` also commits its results as a dataset, as above; from any other branch, `publish` is ignored.

What one-off runs are good for is the interleaved before-and-after comparison: set `baseline_ref`, and both builds are timed in the same hyperfine run on the same runner.
Changes to `scripts/`, `tools/` or the workflow also run a size-50 smoke test on all three platforms on pull requests.

## Profiling on GitHub Actions

The `profile` workflow shows where Reuben's CPU time goes on Linux, next to Zola's.
It builds Reuben and Zola with symbols and frame pointers, then runs each single-threaded under `perf stat`, `strace -c`, and `perf record`.
Start it from the Actions tab, or with the GitHub CLI:

```sh
gh workflow run profile.yml -f reuben_ref=my-branch -f size=10000
```

The inputs are `reuben_ref` (default `main`), `size` (default `10000`), and `zola_version` (default `0.23.6`).
It also times Reuben at `--jobs 1`, `2`, and `4`, and with no `--jobs` flag, to see how threads change the CPU time.
The summary shows the counters, the top self-time symbols, and the syscall counts.
The `profile-<run id>` artifact holds the full reports and a flame graph (`.svg`) per tool.

## Results

The [`results` branch](https://github.com/reuben-ssg/benchmarks/tree/results) holds every dataset the `bench` workflow publishes; see "Published datasets" above.
The runs below were made by hand, before the workflow published anything.

`results/2026-11-21/` is the Reuben lean branch, the work planned for 0.2.0, against Hugo and Zola.
`results/2026-11-20/` is the first run made with these scripts: the lean spike against Hugo and Zola.
`results/2026-11-19/` holds the runs before this repository existed:

- `hugo-zola.md`: Reuben 0.1.1 against Hugo and Zola.
- `astro-starlight.md`: Reuben 0.1.1 against Astro and Starlight.
- `lean-investigation.md`: where Reuben's time, memory and bytes went, and what to change.
- `lean-spike.md`: an unreleased build with those changes, against Hugo and Zola.

These runs were made with scripts that this repository's scripts were cleaned up from, so file paths inside them point at the original scratch folders.

Made with love by [@nickvigilante](https://github.com/nickvigilante).

## License

Licensed under either of

- Apache License, Version 2.0 ([LICENSE-APACHE](LICENSE-APACHE) or <http://www.apache.org/licenses/LICENSE-2.0>)
- MIT license ([LICENSE-MIT](LICENSE-MIT) or <http://opensource.org/licenses/MIT>)

at your option.

### Contribution

Unless you explicitly state otherwise, any contribution intentionally submitted for inclusion in the work by you, as defined in the Apache-2.0 license, shall be dual licensed as above, without any additional terms or conditions.
