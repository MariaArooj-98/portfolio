# Customer Segment Explorer

Interactive prototype

Explore how customer groups change with the cluster count on 72 simulated observations.

## Workflow

1. **Represent behavior** — Use normalized order frequency and average spending as two clustering features.
2. **Fit centroids** — Assign each point to its closest centroid and update centers until the fixed iteration budget is reached.
3. **Inspect stability** — Compare group sizes and test whether clusters persist across another time window before putting them to use.

## Try it

[Project page](https://mariaarooj-98.github.io/portfolio/projects/customer-segments/)

- [Interactive demo source](https://github.com/MariaArooj-98/portfolio/blob/main/projects/customer-segments/demo.js)

## Case study

### Problem

A single average can obscure shifts between frequent buyers, high-value orders, and occasional customers.

### Approach

Fit k-means to normalized frequency and spending features. Plot the assignments and centroids so changes in group count are visible.

### What to evaluate

Compare groups and sizes for two, three, and four clusters. Before using a segment commercially, check whether its profile persists on a later dataset.

### Validate segments

Repeat on a held-out time window and compare centroid movement and group sizes. Review small groups before labeling them.
