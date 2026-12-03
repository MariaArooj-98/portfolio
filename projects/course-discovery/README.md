# Course Discovery Engine

Interactive prototype

Explore a sample course catalog ranked against different learning goals.

## Workflow

1. **Encode course topics** — Represent each course and target learning goal as a small topic vector.
2. **Rank candidate courses** — Compute cosine similarity and return the top three candidates.
3. **Evaluate recommendations** — With real interactions, compare held-out ranking quality and catalog coverage against a popularity baseline.

## Try it

[Project page](https://mariaarooj-98.github.io/portfolio/projects/course-discovery/)

- [Interactive demo source](https://github.com/MariaArooj-98/portfolio/blob/main/projects/course-discovery/demo.js)

## Case study

### Problem

Learners can struggle to find relevant courses when a large catalog uses overlapping subject labels.

### Approach

Represent the sample catalog and learner goals as topic vectors. Use cosine similarity to rerank the same catalog for different goals.

### What to evaluate

Try Computer vision, Data analytics, or Language AI and inspect the top-three results. A real evaluation would compare ranking quality and catalog coverage with a popularity baseline.

### Review recommendations

Check the top results against the stated goal and inspect whether the ranking repeatedly favors the same courses.
