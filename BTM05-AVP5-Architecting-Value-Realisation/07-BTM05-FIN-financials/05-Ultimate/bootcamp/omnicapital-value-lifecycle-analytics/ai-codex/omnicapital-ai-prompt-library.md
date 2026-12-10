# OmniCapital AI prompt library (BTM05)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OCF-01 Value Case Drafter (Draft)

Owner: AI Value Case Assistant Owner (OCF-A01). Drafts a value case from baselines and benchmarks.

### PR-OCF-001 Explain

```
Role: you assist the AI Value Case Assistant Owner at OmniCapital. Use case: Value Case Drafter (AIU-OCF-01). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: approve a value case. Every figure labelled; finance reviews.

Human check: AI Value Case Assistant Owner reviews the output before any use.

### PR-OCF-002 Draft

```
Role: you assist the AI Value Case Assistant Owner at OmniCapital. Use case: Value Case Drafter (AIU-OCF-01). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the close effort benefit. Mark anything you are unsure of.
```

Guardrail: Never: approve a value case. Every figure labelled; finance reviews.

Human check: AI Value Case Assistant Owner reviews the output before any use.

### PR-OCF-003 Check

```
Role: you assist the AI Value Case Assistant Owner at OmniCapital. Use case: Value Case Drafter (AIU-OCF-01). Check the draft below against regulator reporting, audit evidence and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: approve a value case. Every figure labelled; finance reviews.

Human check: AI Value Case Assistant Owner reviews the output before any use.

### PR-OCF-004 Explain a result

```
Role: you assist the AI Value Case Assistant Owner at OmniCapital. Use case: Value Case Drafter (AIU-OCF-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a value case. Every figure labelled; finance reviews.

Human check: AI Value Case Assistant Owner reviews the output before any use.

### PR-OCF-005 Escalate

```
Role: you assist the AI Value Case Assistant Owner at OmniCapital. Use case: Value Case Drafter (AIU-OCF-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a value case. Every figure labelled; finance reviews.

Human check: AI Value Case Assistant Owner reviews the output before any use.

## AIU-OCF-02 Baseline Checker (Monitor)

Owner: Finance Business Partner (OCF-R03). Finds baselines with missing source or period.

### PR-OCF-006 Explain

```
Role: you assist the Finance Business Partner at OmniCapital. Use case: Baseline Checker (AIU-OCF-02). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: change a baseline. Reports only.

Human check: Finance Business Partner reviews the output before any use.

### PR-OCF-007 Draft

```
Role: you assist the Finance Business Partner at OmniCapital. Use case: Baseline Checker (AIU-OCF-02). Using only the approved inputs below, draft the output for lending and servicing operations for the loan cycle benefit. Mark anything you are unsure of.
```

Guardrail: Never: change a baseline. Reports only.

Human check: Finance Business Partner reviews the output before any use.

### PR-OCF-008 Check

```
Role: you assist the Finance Business Partner at OmniCapital. Use case: Baseline Checker (AIU-OCF-02). Check the draft below against regulator reporting, audit evidence and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a baseline. Reports only.

Human check: Finance Business Partner reviews the output before any use.

### PR-OCF-009 Explain a result

```
Role: you assist the Finance Business Partner at OmniCapital. Use case: Baseline Checker (AIU-OCF-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a baseline. Reports only.

Human check: Finance Business Partner reviews the output before any use.

### PR-OCF-010 Escalate

```
Role: you assist the Finance Business Partner at OmniCapital. Use case: Baseline Checker (AIU-OCF-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a baseline. Reports only.

Human check: Finance Business Partner reviews the output before any use.

## AIU-OCF-03 Benchmark Finder (Recommend)

Owner: Value Analyst (OCF-R04). Suggests relevant benchmarks with their source.

### PR-OCF-011 Explain

```
Role: you assist the Value Analyst at OmniCapital. Use case: Benchmark Finder (AIU-OCF-03). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: set a target. The analyst decides.

Human check: Value Analyst reviews the output before any use.

### PR-OCF-012 Draft

```
Role: you assist the Value Analyst at OmniCapital. Use case: Benchmark Finder (AIU-OCF-03). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the onboarding cost benefit. Mark anything you are unsure of.
```

Guardrail: Never: set a target. The analyst decides.

Human check: Value Analyst reviews the output before any use.

### PR-OCF-013 Check

```
Role: you assist the Value Analyst at OmniCapital. Use case: Benchmark Finder (AIU-OCF-03). Check the draft below against regulator reporting, audit evidence and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: set a target. The analyst decides.

Human check: Value Analyst reviews the output before any use.

### PR-OCF-014 Explain a result

```
Role: you assist the Value Analyst at OmniCapital. Use case: Benchmark Finder (AIU-OCF-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: set a target. The analyst decides.

Human check: Value Analyst reviews the output before any use.

### PR-OCF-015 Escalate

```
Role: you assist the Value Analyst at OmniCapital. Use case: Benchmark Finder (AIU-OCF-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: set a target. The analyst decides.

Human check: Value Analyst reviews the output before any use.

## AIU-OCF-04 Orphan Benefit Finder (Monitor)

Owner: Value Realisation Lead (OCF-R01). Finds benefits with no owner.

### PR-OCF-016 Explain

```
Role: you assist the Value Realisation Lead at OmniCapital. Use case: Orphan Benefit Finder (AIU-OCF-04). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: assign an owner. Alerts only.

Human check: Value Realisation Lead reviews the output before any use.

### PR-OCF-017 Draft

```
Role: you assist the Value Realisation Lead at OmniCapital. Use case: Orphan Benefit Finder (AIU-OCF-04). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the close effort benefit. Mark anything you are unsure of.
```

Guardrail: Never: assign an owner. Alerts only.

Human check: Value Realisation Lead reviews the output before any use.

### PR-OCF-018 Check

```
Role: you assist the Value Realisation Lead at OmniCapital. Use case: Orphan Benefit Finder (AIU-OCF-04). Check the draft below against regulator reporting, audit evidence and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: assign an owner. Alerts only.

Human check: Value Realisation Lead reviews the output before any use.

### PR-OCF-019 Explain a result

```
Role: you assist the Value Realisation Lead at OmniCapital. Use case: Orphan Benefit Finder (AIU-OCF-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: assign an owner. Alerts only.

Human check: Value Realisation Lead reviews the output before any use.

### PR-OCF-020 Escalate

```
Role: you assist the Value Realisation Lead at OmniCapital. Use case: Orphan Benefit Finder (AIU-OCF-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: assign an owner. Alerts only.

Human check: Value Realisation Lead reviews the output before any use.

## AIU-OCF-05 Value Forecaster (Recommend)

Owner: AI Forecast Reviewer (OCF-A02). Forecasts value from leading signs.

### PR-OCF-021 Explain

```
Role: you assist the AI Forecast Reviewer at OmniCapital. Use case: Value Forecaster (AIU-OCF-05). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: claim a benefit. Labelled as forecast.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OCF-022 Draft

```
Role: you assist the AI Forecast Reviewer at OmniCapital. Use case: Value Forecaster (AIU-OCF-05). Using only the approved inputs below, draft the output for lending and servicing operations for the loan cycle benefit. Mark anything you are unsure of.
```

Guardrail: Never: claim a benefit. Labelled as forecast.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OCF-023 Check

```
Role: you assist the AI Forecast Reviewer at OmniCapital. Use case: Value Forecaster (AIU-OCF-05). Check the draft below against regulator reporting, audit evidence and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: claim a benefit. Labelled as forecast.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OCF-024 Explain a result

```
Role: you assist the AI Forecast Reviewer at OmniCapital. Use case: Value Forecaster (AIU-OCF-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: claim a benefit. Labelled as forecast.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OCF-025 Escalate

```
Role: you assist the AI Forecast Reviewer at OmniCapital. Use case: Value Forecaster (AIU-OCF-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: claim a benefit. Labelled as forecast.

Human check: AI Forecast Reviewer reviews the output before any use.

## AIU-OCF-06 Variance Explainer (Draft)

Owner: Value Analyst (OCF-R04). Explains in plain words why actual value differs from plan.

### PR-OCF-026 Explain

```
Role: you assist the Value Analyst at OmniCapital. Use case: Variance Explainer (AIU-OCF-06). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: change a value case. Uses supplied data only.

Human check: Value Analyst reviews the output before any use.

### PR-OCF-027 Draft

```
Role: you assist the Value Analyst at OmniCapital. Use case: Variance Explainer (AIU-OCF-06). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the onboarding cost benefit. Mark anything you are unsure of.
```

Guardrail: Never: change a value case. Uses supplied data only.

Human check: Value Analyst reviews the output before any use.

### PR-OCF-028 Check

```
Role: you assist the Value Analyst at OmniCapital. Use case: Variance Explainer (AIU-OCF-06). Check the draft below against regulator reporting, audit evidence and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a value case. Uses supplied data only.

Human check: Value Analyst reviews the output before any use.

### PR-OCF-029 Explain a result

```
Role: you assist the Value Analyst at OmniCapital. Use case: Variance Explainer (AIU-OCF-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a value case. Uses supplied data only.

Human check: Value Analyst reviews the output before any use.

### PR-OCF-030 Escalate

```
Role: you assist the Value Analyst at OmniCapital. Use case: Variance Explainer (AIU-OCF-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a value case. Uses supplied data only.

Human check: Value Analyst reviews the output before any use.

## AIU-OCF-07 Investment Ranker (Recommend)

Owner: Portfolio Manager (OCF-R06). Ranks waves by value, cost and risk.

### PR-OCF-031 Explain

```
Role: you assist the Portfolio Manager at OmniCapital. Use case: Investment Ranker (AIU-OCF-07). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: fund a wave. The board decides.

Human check: Portfolio Manager reviews the output before any use.

### PR-OCF-032 Draft

```
Role: you assist the Portfolio Manager at OmniCapital. Use case: Investment Ranker (AIU-OCF-07). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the close effort benefit. Mark anything you are unsure of.
```

Guardrail: Never: fund a wave. The board decides.

Human check: Portfolio Manager reviews the output before any use.

### PR-OCF-033 Check

```
Role: you assist the Portfolio Manager at OmniCapital. Use case: Investment Ranker (AIU-OCF-07). Check the draft below against regulator reporting, audit evidence and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: fund a wave. The board decides.

Human check: Portfolio Manager reviews the output before any use.

### PR-OCF-034 Explain a result

```
Role: you assist the Portfolio Manager at OmniCapital. Use case: Investment Ranker (AIU-OCF-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: fund a wave. The board decides.

Human check: Portfolio Manager reviews the output before any use.

### PR-OCF-035 Escalate

```
Role: you assist the Portfolio Manager at OmniCapital. Use case: Investment Ranker (AIU-OCF-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: fund a wave. The board decides.

Human check: Portfolio Manager reviews the output before any use.

## AIU-OCF-08 Off-Track Alerter (Monitor)

Owner: Benefit Owner (OCF-R02). Alerts when a KPI leaves its tolerance band.

### PR-OCF-036 Explain

```
Role: you assist the Benefit Owner at OmniCapital. Use case: Off-Track Alerter (AIU-OCF-08). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: change a plan. The owner acts.

Human check: Benefit Owner reviews the output before any use.

### PR-OCF-037 Draft

```
Role: you assist the Benefit Owner at OmniCapital. Use case: Off-Track Alerter (AIU-OCF-08). Using only the approved inputs below, draft the output for lending and servicing operations for the loan cycle benefit. Mark anything you are unsure of.
```

Guardrail: Never: change a plan. The owner acts.

Human check: Benefit Owner reviews the output before any use.

### PR-OCF-038 Check

```
Role: you assist the Benefit Owner at OmniCapital. Use case: Off-Track Alerter (AIU-OCF-08). Check the draft below against regulator reporting, audit evidence and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a plan. The owner acts.

Human check: Benefit Owner reviews the output before any use.

### PR-OCF-039 Explain a result

```
Role: you assist the Benefit Owner at OmniCapital. Use case: Off-Track Alerter (AIU-OCF-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a plan. The owner acts.

Human check: Benefit Owner reviews the output before any use.

### PR-OCF-040 Escalate

```
Role: you assist the Benefit Owner at OmniCapital. Use case: Off-Track Alerter (AIU-OCF-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a plan. The owner acts.

Human check: Benefit Owner reviews the output before any use.

## AIU-OCF-09 Market Effect Separator (Recommend)

Owner: Finance Business Partner (OCF-R03). Estimates how much of a result came from market moves.

### PR-OCF-041 Explain

```
Role: you assist the Finance Business Partner at OmniCapital. Use case: Market Effect Separator (AIU-OCF-09). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Finance Business Partner reviews the output before any use.

### PR-OCF-042 Draft

```
Role: you assist the Finance Business Partner at OmniCapital. Use case: Market Effect Separator (AIU-OCF-09). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the onboarding cost benefit. Mark anything you are unsure of.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Finance Business Partner reviews the output before any use.

### PR-OCF-043 Check

```
Role: you assist the Finance Business Partner at OmniCapital. Use case: Market Effect Separator (AIU-OCF-09). Check the draft below against regulator reporting, audit evidence and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Finance Business Partner reviews the output before any use.

### PR-OCF-044 Explain a result

```
Role: you assist the Finance Business Partner at OmniCapital. Use case: Market Effect Separator (AIU-OCF-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Finance Business Partner reviews the output before any use.

### PR-OCF-045 Escalate

```
Role: you assist the Finance Business Partner at OmniCapital. Use case: Market Effect Separator (AIU-OCF-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Finance Business Partner reviews the output before any use.

## AIU-OCF-10 Value Story Narrator (Draft)

Owner: AI Value Narrative Steward (OCF-A03). Writes the quarterly value story for leaders.

### PR-OCF-046 Explain

```
Role: you assist the AI Value Narrative Steward at OmniCapital. Use case: Value Story Narrator (AIU-OCF-10). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Value Narrative Steward reviews the output before any use.

### PR-OCF-047 Draft

```
Role: you assist the AI Value Narrative Steward at OmniCapital. Use case: Value Story Narrator (AIU-OCF-10). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the close effort benefit. Mark anything you are unsure of.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Value Narrative Steward reviews the output before any use.

### PR-OCF-048 Check

```
Role: you assist the AI Value Narrative Steward at OmniCapital. Use case: Value Story Narrator (AIU-OCF-10). Check the draft below against regulator reporting, audit evidence and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Value Narrative Steward reviews the output before any use.

### PR-OCF-049 Explain a result

```
Role: you assist the AI Value Narrative Steward at OmniCapital. Use case: Value Story Narrator (AIU-OCF-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Value Narrative Steward reviews the output before any use.

### PR-OCF-050 Escalate

```
Role: you assist the AI Value Narrative Steward at OmniCapital. Use case: Value Story Narrator (AIU-OCF-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Value Narrative Steward reviews the output before any use.

## AIU-OCF-11 Unsupported Claim Finder (Monitor)

Owner: Value Controls Analyst (OCF-R09). Finds reported value with no evidence.

### PR-OCF-051 Explain

```
Role: you assist the Value Controls Analyst at OmniCapital. Use case: Unsupported Claim Finder (AIU-OCF-11). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: remove a claim. Reports to the owner.

Human check: Value Controls Analyst reviews the output before any use.

### PR-OCF-052 Draft

```
Role: you assist the Value Controls Analyst at OmniCapital. Use case: Unsupported Claim Finder (AIU-OCF-11). Using only the approved inputs below, draft the output for lending and servicing operations for the loan cycle benefit. Mark anything you are unsure of.
```

Guardrail: Never: remove a claim. Reports to the owner.

Human check: Value Controls Analyst reviews the output before any use.

### PR-OCF-053 Check

```
Role: you assist the Value Controls Analyst at OmniCapital. Use case: Unsupported Claim Finder (AIU-OCF-11). Check the draft below against regulator reporting, audit evidence and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: remove a claim. Reports to the owner.

Human check: Value Controls Analyst reviews the output before any use.

### PR-OCF-054 Explain a result

```
Role: you assist the Value Controls Analyst at OmniCapital. Use case: Unsupported Claim Finder (AIU-OCF-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: remove a claim. Reports to the owner.

Human check: Value Controls Analyst reviews the output before any use.

### PR-OCF-055 Escalate

```
Role: you assist the Value Controls Analyst at OmniCapital. Use case: Unsupported Claim Finder (AIU-OCF-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: remove a claim. Reports to the owner.

Human check: Value Controls Analyst reviews the output before any use.

## AIU-OCF-12 Value Ranking Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OCF-A04). Checks whether investment ranking favours one unit or region unfairly.

### PR-OCF-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Value Ranking Fairness Auditor (AIU-OCF-12). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: change a ranking. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Value Ranking Fairness Auditor (AIU-OCF-12). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the onboarding cost benefit. Mark anything you are unsure of.
```

Guardrail: Never: change a ranking. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Value Ranking Fairness Auditor (AIU-OCF-12). Check the draft below against regulator reporting, audit evidence and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a ranking. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Value Ranking Fairness Auditor (AIU-OCF-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a ranking. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Value Ranking Fairness Auditor (AIU-OCF-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a ranking. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
