# Text Matching & Sequence Alignment

Public Python exercises

Explore edit-distance, spelling, and sequence-alignment exercises in Maria’s NLP repository.

## Workflow

1. **Prepare input strings** — Treat words or symbol sequences as inputs for pairwise comparison.
2. **Compute alignments** — Use dynamic programming to measure edit costs or find a global alignment.
3. **Inspect operations** — Compare the basic and weighted edit-distance scripts and the operation traceback files.

## Try it

[Project page](https://mariaarooj-98.github.io/portfolio/projects/text-matching/)

- [Minimum edit distance](https://github.com/MariaArooj-98/nlp/blob/main/assignment_4/minimum_edit_distance.py)
- [Weighted edit distance](https://github.com/MariaArooj-98/nlp/blob/main/assignment_4/weighted_editdistance.py)
- [Needleman–Wunsch alignment](https://github.com/MariaArooj-98/nlp/blob/main/assignment_4/Needleman-Wunsch.py)

## Case study

### Problem

Typos and mismatched strings are difficult to handle with exact matching alone.

### Approach

Use the Python exercises to inspect unweighted and weighted edit distance and global sequence alignment.

### What to evaluate

Compare how the score changes when an input contains a substitution, insertion, or deletion. Review the traceback for examples with several possible alignments.

### Compare edge cases

Try equal strings, empty strings, and equally scored edits to understand the expected output.
