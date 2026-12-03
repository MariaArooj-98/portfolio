# Visual Defect Inspection

Interactive prototype

Compare clean, scratched, and pitted synthetic surfaces and inspect their edge maps.

## Workflow

1. **Render a test surface** — Generate a textured grid and inject one controlled defect to create a known comparison.
2. **Calculate gradients** — Apply a Sobel filter in two directions and combine both responses to visualize sharp edges.
3. **Assess the baseline** — On labeled production images, measure detection recall and false rejects before introducing a learned model.

## Try it

[Project page](https://mariaarooj-98.github.io/portfolio/projects/visual-inspection/)

- [Interactive demo source](https://github.com/MariaArooj-98/portfolio/blob/main/projects/visual-inspection/demo.js)
