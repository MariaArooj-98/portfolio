# Reporting Drift Monitor

Interactive prototype

Flag missing reporting batches and abnormal record-count spikes against a baseline.

## Workflow

1. **Establish a baseline** — Retain historical batch counts and compute the median and median absolute deviation.
2. **Score incoming counts** — Flag large deviations and show which records or batches need investigation.
3. **Review incidents** — Validate thresholds against known reporting delays and duplicate incidents before alerting operators.

## Try it

[Project page](https://mariaarooj-98.github.io/portfolio/projects/reporting-drift/)

- [Interactive demo source](https://github.com/MariaArooj-98/portfolio/blob/main/projects/reporting-drift/demo.js)
