# Hospital ESG Intelligence

Enterprise case study · synthetic demo

Consolidate consumption, waste, age demographics, emissions, and social and governance indicators across hospitals and countries.

## Workflow

1. **Ingest and validate** — Stage hospital submissions, check units and reporting periods, and preserve an audit trail. Store age only as aggregate bands.
2. **Build comparable measures** — Publish a hospital-month SQL grain. Keep absolute totals and rates per occupied bed-day side by side.
3. **Forecast and prioritize** — Compare observed trends by group using forward-in-time validation. Give leaders the forecast alongside data coverage and investigation priorities.

## Try it

[Project page](https://mariaarooj-98.github.io/portfolio/projects/hospital-esg/)

- [Illustrative hospital-month SQL schema](https://github.com/MariaArooj-98/portfolio/blob/main/projects/hospital-esg/reporting.sql)
- [Interactive demo source](https://github.com/MariaArooj-98/portfolio/blob/main/projects/hospital-esg/demo.js)

## Case study

### Problem

Cross-country hospital reports can use different units, reporting windows, and facility denominators. Those differences can hide whether a change reflects performance or reporting coverage.

### Approach

Consolidate hospital-month submissions in SQL. Track energy, water, waste, emissions, aggregated age bands, and social and governance measures. Publish comparable totals and intensities.

### What to evaluate

Use the synthetic forecast to see how a stakeholder might compare hospital groups. For deployment, test forecasts on future months and report errors, missing coverage, and uncertainty alongside trends.

### Application review

Compare dashboard signals with submission coverage and source batches before escalating a facility or requesting a corrective plan.
