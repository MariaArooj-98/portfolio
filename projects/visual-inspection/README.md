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

## Case study

### Problem

A manufacturing inspection line needs a way to spot surface defects without rejecting too many undamaged parts.

### Approach

Render controlled synthetic surfaces and apply a Sobel gradient filter so changes can be inspected against the input image.

### What to evaluate

Switch between clean, scratched, and pitted surfaces. A production evaluation would report defect recall and false rejection rate on independently labeled parts.

### Review errors

Test texture, lighting, and finish changes separately. Record which clean images produce strong edges.
