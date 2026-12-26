# AI Transformation Business Case

[**Explore the live interactive investment case**](https://liamwjeyre.github.io/ai-transformation-business-case/)

An independent, AI-assisted portfolio prototype by Liam Worthington-Eyre. This fictional executive investment case demonstrates AI portfolio prioritisation, commercial modelling, adoption sensitivity, governance dependency, benefit ownership and evidence-led decision-making. No employer data, actual investments, validated ROI or savings are represented.

## Personal project case study

[Read the full case study](https://liamwjeyre.github.io/ai-transformation-business-case/case-study.html) · [Open the interactive prototype](https://liamwjeyre.github.io/ai-transformation-business-case/)

**Make AI investment decisions that stand up to scrutiny.**

- **Business problem:** AI proposals often translate theoretical time saved directly into cash savings. Without adoption, recurring costs, ownership and quality checks, an attractive headline ROI may hide implementation risk or benefit double counting.
- **Experience informing the design:** Developing internal AI-enabled tools at Shopify has given me practical insight into repetitive operational effort, coaching preparation and knowledge access. That experience, combined with postgraduate digital transformation and operational leadership studies, informs my commercial thinking. I have not claimed P&L or investment-budget ownership; this is a demonstration of how I would approach investment appraisal with finance and delivery partners.
- **Solution decision:** I built separate cash-convertible and noncash capacity assumptions and made adoption, effectiveness, eligibility, cost and conversion editable. Expected, downside and upside scenarios expose sensitivity. An evidence ledger separates forecast from observed results, while funding, governance, quality and finance checks remain independent of positive NPV.
- **Enterprise implementation proposal:** Agree distinct workstream baselines, owners, eligible task definitions, cost estimates and quality guardrails with operations, technology and finance. Pilot on a narrow scope and measure adoption, effectiveness, net time and service quality; validate assumptions and ensure benefits are not counted twice. Ask finance to confirm any realised budget-line reduction, agree how remaining capacity will be reinvested and review the investment at explicit go/no-go milestones.
- **Success measures:** Net capacity, Cash realisation, Commercial return, Quality and adoption.

**Prototype evidence (not production results):** In the fictional expected case, the three-year NPV is €92,684, undiscounted cash ROI is 25.8% and modelled payback is 27.1 months. Downside NPV is negative. Finance and quality gates remain pending. These are arithmetic scenario outputs, not actual investment approval, realised savings or professional financial advice.

## What it does

- Four distinct AI workstreams (knowledge assistant, workflow orchestration, customer onboarding and assurance), three included by default.
- Three-year editable model: eligible tasks, minutes saved, loaded labour cost, effectiveness, adoption by year, cash conversion, setup and annual cost, growth and inflation.
- Expected, downside and upside assumptions, applied consistently across the same portfolio.
- Cash-convertible benefits **separate from noncash capacity**. ROI/NPV never include noncash value.
- Setup and recurring spend limits, explicit governance prerequisite, model review gates and default pending finance/quality evidence.
- Workstream benefit ledger with fictional period actuals, sample evidence references and simulated owner review; does not alter forecast.
- Download current executive brief (Markdown), cash forecast CSV, benefit ledger CSV or print a PDF.

## Reproducible reference scenario

| Metric | Downside | Expected | Upside |
|---|---:|---:|---:|
| Initial setup | €270,250 | €235,000 | €223,250 |
| 3-year cash-convertible potential | €274,288 | €781,447 | €1,111,798 |
| NPV | −€420,018 | €92,684 | €399,633 |
| Undiscounted cash ROI | −61.6% | 25.8% | 88.3% |
| Interpolated payback | Not reached | 27.1 months | 17.0 months |

All figures are arithmetic outputs from synthetic assumptions. Upfront budget €250,000; annual run budget €150,000; discount rate 8%; annual eligible volume growth 2%; recurring cost inflation 3%. Default expected model has positive NPV but **requires review**: finance and quality validation gates are intentionally pending. The downside case breaches funding/annual run caps and has negative NPV. A simulated gate does not grant real approval.

## Calculation method

For each included initiative and year:

- Eligible annual tasks = base task volume × scenario volume multiplier × (1 + annual growth)^(year−1).
- Adoption, effectiveness and cash-conversion fraction = entered assumptions × relevant scenario multiplier, clamped to 0–1.
- Released hours = eligible tasks × minutes potentially saved ÷ 60 × adoption × effectiveness.
- Gross capacity proxy = released hours × assumed loaded labour rate.
- Hypothetical cash-convertible benefit = gross capacity proxy × cash-conversion fraction. Non-cash capacity = gross capacity proxy − cash benefit. They are mutually exclusive.
- Year 0 setup = setup cost × scenario setup multiplier, paid immediately.
- Recurring spend = initial yearly opex × scenario opex multiplier × (1 + cost inflation)^(year−1).
- Annual net cash flow = cash-convertible benefit − recurring spend.
- NPV = −initial setup + sum of annual net cash flows discounted at the entered year-end rate.
- Undiscounted cash ROI = (cash benefits − setup − all recurring spend) ÷ (setup + all recurring spend), undefined when cost is zero.
- Payback is the first point cumulative nominal net cash turns non-negative, linearly interpolated inside that year. Year 0 investment is immediate, no extrapolation beyond 36 months. Interpolation does not imply actual monthly accrual; initial zero cost pays back immediately by definition.
- Annual spending gate uses the highest recurring year. Every other included workstream requires the governance scope.

No terminal value, depreciation, tax, financing, revenue uplift or residual value is modelled. Task volumes are disjoint by definition in the illustration; independent validation is required to establish non-overlap and actual attributable outcome. Cash-conversion fraction is a conditional proxy for budget-line changes, not necessarily actual cash and not a staffing recommendation. No headcount is scored, ranked or decided.

### Scenario factors

| Assumption multiplier | Downside | Expected | Upside |
|---|---:|---:|---:|
| Eligible volume | .90 | 1 | 1.05 |
| Adoption | .75 | 1 | 1.12 |
| Effectiveness | .80 | 1 | 1.10 |
| Cash conversion | .65 | 1 | 1.10 |
| Setup | 1.15 | 1 | .95 |
| Recurring cost | 1.15 | 1 | .95 |

Factors are analyst-selected illustrative sensitivities, **not probabilities** or statistical confidence bands.

## Benefits realisation and review

Each initiative has a distinct owner, KPI, measurement and control gate. Establish a pre-pilot comparison period, comparable case mix, quality measures, adoption and exceptions. Finance should approve a documented budget-line reduction before labelling any benefit realised. Any remaining time is capacity for reinvestment, not cash profit. Check double counting across initiatives. Review quality, privacy, security, access and governance independently of NPV. The fictional ledger accepts sample entries but does not verify references or store them after reload. CSV export separates forecast and practice entries. Never enter employer or personal data.

## Run locally

Zero dependencies, no APIs and no credentials. Open index.html directly, or serve this directory.

```bash
node build.js
node test.js
```

Files: model.js (pure deterministic model and exports), app.js (browser UI and ledger), template.html (responsive design), index.html (built static app), build.js, test.js and README.md. Executable tests verify arithmetic, scenario direction, zero-cost/cash cases, governance and review prerequisites, budget gates, assumption clamps and exports. Browser interactivity is separate from formula tests.

This is educational commercial planning, not financial advice, actual procurement, regulated investment guidance or production AI deployment.

## Visual assets

Project-specific vector artwork, SVG navigation icons, favicons and social preview graphics are maintained in the central [portfolio assets directory](https://github.com/liamwjeyre/liamwjeyre.github.io/tree/main/assets). The published project uses the sibling <code>../assets/</code> path on GitHub Pages; for a fully offline visual preview, place that directory alongside the cloned project folder (the application logic remains independent of the artwork).
