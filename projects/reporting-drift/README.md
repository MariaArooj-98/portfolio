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

## Case study

### Problem

Missing submissions and duplicate batches can make a dashboard appear to show a real change.

### Approach

Use historical report counts as a baseline and score new batches using the median and median absolute deviation.

### What to evaluate

Compare missing, duplicate, and stable scenarios. Validate the alert threshold against past incidents and seasonal reporting patterns before rollout.

### Triage alerts

Compare the flagged batch with freshness logs and source IDs to distinguish a late submission from duplicate records.
