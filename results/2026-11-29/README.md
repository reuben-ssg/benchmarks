# 2026-11-29: Reuben 0.5.0 against 0.4.0 and every other tool

The first run after the 0.5.0 release, and the first with all thirteen cases.

- `reuben` is the released 0.5.0, reuben-ssg/reuben at `a4f830b` (tag `v0.5.0`).
- `reuben baseline` is the released 0.4.0, at `8b9dce2` (tag `v0.4.0`).
  Its output is byte-identical to 0.5.0 at every size, which the table can't show because both builds share a case folder.
- Both were built with `cargo build --release --locked` on rustc 1.100.1.
- Every other tool is at the version the `bench` workflow pins (see `versions.txt`).

## Machine: not comparable with the earlier runs

This run was made in a cloud container (4 vCPUs of an Intel Xeon at 2.10 GHz, 16 GiB, Ubuntu 24.04), not on the Apple M3 Pro behind `../2026-11-20/` and `../2026-11-21/`.
Its absolute times are several times slower than the laptop's and much noisier, so don't compare its numbers with those runs.
The comparison within this run is still fair: every case ran on the same machine in the same hyperfine run.

The noise is visible in the 1,000-page table.
Load rose to 4.7 during that size (`conditions-1000.txt`), and the Reuben rows come out in an impossible order: turning footnote back-links off made the build slower.
The 10,000-page times also grow much faster than the page count on this machine, for every tool, which points at the container's filesystem rather than the generators.

## 0.5.0 against 0.4.0

To check the main run's 1,000-page gap between the two Reuben builds, `ab-1000.json` and `ab-10000.json` time only those two, back to back, with 0.4.0 run a second time as a control:

| Pages | 0.4.0 | 0.5.0 | 0.4.0 again | Peak memory |
| --- | --- | --- | --- | --- |
| 1,000 (30 runs) | 78.0 ± 9.5 ms | 83.8 ± 10.6 ms | 83.1 ± 7.3 ms | 18 MiB each |
| 10,000 (10 runs) | 3.08 ± 0.39 s | 2.93 ± 0.22 s | 2.97 ± 0.11 s | 46 MiB each |

0.5.0 is within noise of 0.4.0 in time, and the same in memory and output bytes.
The two 0.4.0 runs differ from each other by as much as 0.5.0 differs from either.

## Against the other tools

At 10,000 pages, bare layout, median of 5 interleaved runs:

| Tool | Time | Peak memory | Output |
| --- | --- | --- | --- |
| Reuben 0.5.0 | 3.85 s | 46 MiB | 19,442,709 bytes |
| Reuben 0.5.0, every check on | 4.40 s | 78 MiB | 19,442,709 bytes |
| Zola, highlighting off | 3.82 s | 209 MiB | 17,592,777 bytes |
| Hugo, highlighting off | 7.40 s | 729 MiB | 19,428,757 bytes |
| Eleventy | 14.7 s | 444 MiB | 18,288,724 bytes |
| Astro, highlighting off | 29.0 s | 1,713 MiB | 20,198,707 bytes |
| Jekyll, highlighting off | 30.3 s | 161 MiB | 19,904,707 bytes |
| Starlight, defaults | 106 s | 3,384 MiB | 261,726,585 bytes |
| mdBook | 114 s | 354 MiB | 25,124,366 bytes |

Reuben and Zola (highlighting off) tie on time at this size on this machine; Reuben uses under a quarter of Zola's memory.
`table.md` has every size.
