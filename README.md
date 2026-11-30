# Reuben benchmark datasets

This branch holds the datasets that the `bench` workflow on `main` publishes, one commit per run.
The scripts, the scenarios and the explanation of every case live on [`main`](https://github.com/reuben-ssg/benchmarks/tree/main).

- `results/<date>/` is one run: a README with the refs, commits and runner images, and a folder per platform with hyperfine's raw JSON, `table.md`, `rows.csv`, `versions.txt` and the machine load.
- `results/history.csv` has one row per dataset, platform, scenario, size and case, so the whole series loads in one go.

Only the workflow writes here.
It commits through GitHub's API, so every commit after the first is signed by GitHub, and the branch only moves forward.
Datasets live here rather than on `main` so that `main` can require pull requests and signed commits with no exception for a bot, and so that `main`'s history doesn't grow with every release.

Compare cases within one platform, and one platform across datasets; different platforms are different machines.
A dataset whose `versions.txt` has no `corpus:` line was built from the earlier, uniform pages, so compare it with later datasets only by ratios within the dataset.
