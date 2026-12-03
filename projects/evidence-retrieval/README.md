# Evidence Retrieval Workbench

Interactive prototype

Retrieve source-labeled policy passages from a sample corpus.

## Workflow

1. **Prepare the corpus** — Split documents into passages and retain a stable source label.
2. **Rank passages** — Score exact query terms by frequency, rarity, and passage length using BM25.
3. **Evaluate retrieval** — Measure recall@3 on labeled queries and include no-answer examples to track irrelevant retrievals.

## Try it

[Project page](https://mariaarooj-98.github.io/portfolio/projects/evidence-retrieval/)

- [Interactive demo source](https://github.com/MariaArooj-98/portfolio/blob/main/projects/evidence-retrieval/demo.js)

## Case study

### Problem

A reviewer needs to locate the exact passage behind a policy question so that the answer can be checked.

### Approach

Index a small sample corpus with stable source labels and rank passages using BM25.

### What to evaluate

Try “vendor privacy controls” and compare it with a query unrelated to the corpus. On labeled queries, track recall at three and the rate of irrelevant results on no-answer queries.

### Review evidence

Check the source label and surrounding text before using a retrieved passage to support a decision.
