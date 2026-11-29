# 2026-11-29: reuben 0.5.0 against reuben 0.4.0

Published by the `bench` workflow (manual run): https://github.com/reuben-ssg/benchmarks/actions/runs/46276800640

- `reuben` is `v0.5.0` at `a4f830b`, which reports `reuben 0.5.0`.
- `reuben baseline` is `v0.4.0` at `8b9dce2`, which reports `reuben 0.4.0`. It builds the same case folder, so the table shows no output bytes for it.
- Every other tool is at the version the workflow pins; each platform's `versions.txt` lists them.

Each platform ran every case interleaved in one hyperfine run per size, on a shared GitHub-hosted runner.
Compare cases within a platform, and the same platform across datasets; times from different platforms are different machines.
Every row is also in `../history.csv`.

| Platform | Machine | Runner |
| --- | --- | --- |
| [linux](linux/table.md) | Intel(R) Xeon(R) 6975P-C, 4 cores, 15 GiB, Ubuntu 24.04.5 LTS | github-actions, Linux X64, image ubuntu24 20261122.23.1 |
| [macos](macos/table.md) | Apple M1 (Virtual), 7 GiB, macOS 15.8.2 | github-actions, macOS ARM64, image macos15 20261123.0558.1 |
| [windows](windows/table.md) | AMD EPYC 9V45 96-Core Processor, 4 cores, 16 GiB, Microsoft Windows Server 2025 Datacenter | github-actions, Windows X64, image win25-vs2026 20261123.321.1 |

## linux, 10000 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 486.6 | 484.4 | 1669 | 47 |  |
| reuben, bare | 491.6 | 485.6 | 1685 | 47 | 19,442,709 |
| reuben, bare, footnote back-links off | 489.3 | 488.3 | 1692 | 48 | 18,842,709 |
| reuben, bare + checks | 878.8 | 877.4 | 2833 | 79 | 19,442,709 |
| hugo, bare, highlighting on | 2874.0 | 2869.7 | 10087 | 983 | 26,248,757 |
| hugo, bare, highlighting off | 1713.8 | 1613.2 | 5475 | 822 | 19,428,757 |
| zola, bare, highlighting on | 1851.8 | 1806.9 | 3446 | 244 | 22,812,777 |
| zola, bare, highlighting off | 560.0 | 549.7 | 1296 | 211 | 17,592,777 |
| eleventy, bare | 5614.8 | 5563.6 | 7546 | 529 | 18,288,724 |
| astro, bare, highlighting off | 9349.0 | 9260.1 | 11705 | 1865 | 20,198,707 |
| starlight, defaults | 49464.2 | 49046.5 | 70062 | 3455 | 261,725,856 |
| jekyll, bare, highlighting off | 15700.2 | 15162.5 | 15678 | 164 | 19,904,707 |
| mdbook, bare | 64793.9 | 63993.7 | 64787 | 355 | 25,124,366 |

## macos, 10000 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 1875.6 | 1756.6 | 3697 | 53 |  |
| reuben, bare | 1547.2 | 1343.9 | 2768 | 53 | 19,442,709 |
| reuben, bare, footnote back-links off | 1572.5 | 1477.9 | 2479 | 55 | 18,842,709 |
| reuben, bare + checks | 2277.1 | 1880.1 | 3755 | 79 | 19,442,709 |
| hugo, bare, highlighting on | 4473.4 | 3637.0 | 10389 | 869 | 26,248,757 |
| hugo, bare, highlighting off | 2828.8 | 2416.6 | 5802 | 711 | 19,428,757 |
| zola, bare, highlighting on | 2229.2 | 2194.7 | 3687 | 273 | 22,812,777 |
| zola, bare, highlighting off | 1228.8 | 1183.9 | 2117 | 239 | 17,592,777 |
| eleventy, bare | 8172.1 | 8097.5 | 8955 | 521 | 18,288,724 |
| astro, bare, highlighting off | 10724.3 | 10489.7 | 12419 | 2796 | 20,198,707 |
| starlight, defaults | 71454.8 | 40799.2 | 85231 | 3557 | 261,724,708 |
| jekyll, bare, highlighting off | 12315.4 | 11880.5 | 12136 | 189 | 19,904,707 |
| mdbook, bare | 107118.2 | 104579.2 | 106078 | 403 | 25,124,366 |

## windows, 10000 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 1721.5 | 1677.8 | 4813 |  |  |
| reuben, bare | 1718.1 | 1654.1 | 4578 |  | 19,442,709 |
| reuben, bare, footnote back-links off | 1711.4 | 1649.3 | 4625 |  | 18,842,709 |
| reuben, bare + checks | 2542.0 | 2519.2 | 6344 |  | 19,442,709 |
| hugo, bare, highlighting on | 4715.3 | 4649.3 | 14109 |  | 26,248,757 |
| hugo, bare, highlighting off | 3571.9 | 3438.8 | 9109 |  | 19,428,757 |
| zola, bare, highlighting on | 3393.0 | 3244.8 | 6250 |  | 22,812,780 |
| zola, bare, highlighting off | 2062.0 | 1997.3 | 3984 |  | 17,592,780 |
| eleventy, bare | 7694.9 | 7656.7 | 9313 |  | 18,288,724 |
| astro, bare, highlighting off | 9342.2 | 9204.0 | 11375 |  | 20,198,707 |
| starlight, defaults | 44354.2 | 43332.9 | 67453 |  | 261,578,142 |
| jekyll, bare, highlighting off | 19636.2 | 18855.1 | 19203 |  | 19,904,707 |
| mdbook, bare | 160976.6 | 125473.8 | 160250 |  | 25,124,366 |
