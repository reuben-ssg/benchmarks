# Scenarios

A scenario is a feature workload built on the same generated pages as the bare cases.
The pages stay the same and each tool gets the layouts, templates or scripts that make it do one more job, so a scenario's times minus the bare times are what that job costs.

Each scenario lives in `scenarios/<name>/`, where `<name>` uses lowercase letters, digits and underscores (no hyphens):

- `cases.sh` defines `<name>_setup <N>`, which builds `cases/<name>-<tool>-<N>/` for each tool, and `<name>_cmds <N>`, which adds each tool's build command to the hyperfine run.
- `README.md` says what the scenario measures, which tools take part, and how each tool does the job.
- One folder per tool holds its templates.

`scripts/setup.sh` and `scripts/run.sh` run every scenario unless `SCENARIOS` names some (`SCENARIOS=listing`) or is empty (`SCENARIOS=`).
Each scenario is its own interleaved hyperfine run per size, written to `results/latest/<name>-<size>.json`, and its rows carry its name in the `scenario` column of `rows.csv` and `results/history.csv`.

A tool takes part only when it can do the job with its own features, the way its documentation suggests.
A tool that would need a plugin or a hand-written workaround sits the scenario out, and the scenario's README says why.

## Scenarios

| Scenario | What it measures | Tools |
| --- | --- | --- |
| [`listing`](listing/README.md) | Collections: a sorted "more in this collection" sidebar on every page, and an index page per collection | Reuben, Hugo, Zola, Eleventy, Astro, Jekyll |

## Planned

One scenario per Reuben feature, where other tools have an equivalent:

| Reuben feature | Equivalents to compare |
| --- | --- |
| Data files and data scripts (`data/`) | Hugo `data/`, Zola `load_data`, Eleventy global data, Jekyll `_data`, Astro imports |
| Includes with parameters | Hugo shortcodes and partials, Zola shortcodes, Eleventy shortcodes, Jekyll includes, Astro components |
| Modules (shared Rhai functions) | Hugo partials returning values, Zola macros, Eleventy filters, Jekyll filters (Liquid only), Astro utility imports |
| Sidecar scripts | Hugo page resources and partials, Eleventy computed data, Astro frontmatter scripts |
| Source links (`@/page.md`) | Hugo `ref`, Zola `@/` links, Eleventy `inputPathToUrl`, Jekyll `link` |
| Per-folder layouts (`_dir.toml`) | Hugo section layouts and cascade, Zola section templates, Eleventy directory data, Jekyll front matter defaults |
| Table of contents and dates (`page.toc`, `format_date`) | Hugo `.TableOfContents` and `time.Format`, Zola `page.toc` and `date`, Astro `headings` |
| Sitemap, math and code highlighting | Each tool's built-in sitemap, KaTeX or MathJax output, and highlighter |
