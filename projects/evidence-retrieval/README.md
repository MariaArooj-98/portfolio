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
