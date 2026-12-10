# OmniGrid AI prompt library (BTM05)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OGU-01 Value Case Drafter (Draft)

Owner: AI Value Case Assistant Owner (OGU-A01). Drafts a value case from baselines and benchmarks.

### PR-OGU-001 Explain

```
Role: you assist the AI Value Case Assistant Owner at OmniGrid. Use case: Value Case Drafter (AIU-OGU-01). Explain in plain words what this use case does for work and asset management, and list what it must never do.
```

Guardrail: Never: approve a value case. Every figure labelled; finance reviews.

Human check: AI Value Case Assistant Owner reviews the output before any use.

### PR-OGU-002 Draft

```
Role: you assist the AI Value Case Assistant Owner at OmniGrid. Use case: Value Case Drafter (AIU-OGU-01). Using only the approved inputs below, draft the output for capital programme delivery for the capital efficiency benefit. Mark anything you are unsure of.
```

Guardrail: Never: approve a value case. Every figure labelled; finance reviews.

Human check: AI Value Case Assistant Owner reviews the output before any use.

### PR-OGU-003 Check

```
Role: you assist the AI Value Case Assistant Owner at OmniGrid. Use case: Value Case Drafter (AIU-OGU-01). Check the draft below against regulator allowed-cost rules, customer protection and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: approve a value case. Every figure labelled; finance reviews.

Human check: AI Value Case Assistant Owner reviews the output before any use.

### PR-OGU-004 Explain a result

```
Role: you assist the AI Value Case Assistant Owner at OmniGrid. Use case: Value Case Drafter (AIU-OGU-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a value case. Every figure labelled; finance reviews.

Human check: AI Value Case Assistant Owner reviews the output before any use.

### PR-OGU-005 Escalate

```
Role: you assist the AI Value Case Assistant Owner at OmniGrid. Use case: Value Case Drafter (AIU-OGU-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a value case. Every figure labelled; finance reviews.

Human check: AI Value Case Assistant Owner reviews the output before any use.

## AIU-OGU-02 Baseline Checker (Monitor)

Owner: Finance Business Partner (OGU-R03). Finds baselines with missing source or period.

### PR-OGU-006 Explain

```
Role: you assist the Finance Business Partner at OmniGrid. Use case: Baseline Checker (AIU-OGU-02). Explain in plain words what this use case does for meter-to-cash, and list what it must never do.
```

Guardrail: Never: change a baseline. Reports only.

Human check: Finance Business Partner reviews the output before any use.

### PR-OGU-007 Draft

```
Role: you assist the Finance Business Partner at OmniGrid. Use case: Baseline Checker (AIU-OGU-02). Using only the approved inputs below, draft the output for work and asset management for the work order productivity benefit. Mark anything you are unsure of.
```

Guardrail: Never: change a baseline. Reports only.

Human check: Finance Business Partner reviews the output before any use.

### PR-OGU-008 Check

```
Role: you assist the Finance Business Partner at OmniGrid. Use case: Baseline Checker (AIU-OGU-02). Check the draft below against regulator allowed-cost rules, customer protection and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a baseline. Reports only.

Human check: Finance Business Partner reviews the output before any use.

### PR-OGU-009 Explain a result

```
Role: you assist the Finance Business Partner at OmniGrid. Use case: Baseline Checker (AIU-OGU-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a baseline. Reports only.

Human check: Finance Business Partner reviews the output before any use.

### PR-OGU-010 Escalate

```
Role: you assist the Finance Business Partner at OmniGrid. Use case: Baseline Checker (AIU-OGU-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a baseline. Reports only.

Human check: Finance Business Partner reviews the output before any use.

## AIU-OGU-03 Benchmark Finder (Recommend)

Owner: Value Analyst (OGU-R04). Suggests relevant benchmarks with their source.

### PR-OGU-011 Explain

```
Role: you assist the Value Analyst at OmniGrid. Use case: Benchmark Finder (AIU-OGU-03). Explain in plain words what this use case does for capital programme delivery, and list what it must never do.
```

Guardrail: Never: set a target. The analyst decides.

Human check: Value Analyst reviews the output before any use.

### PR-OGU-012 Draft

```
Role: you assist the Value Analyst at OmniGrid. Use case: Benchmark Finder (AIU-OGU-03). Using only the approved inputs below, draft the output for meter-to-cash for the billing accuracy benefit. Mark anything you are unsure of.
```

Guardrail: Never: set a target. The analyst decides.

Human check: Value Analyst reviews the output before any use.

### PR-OGU-013 Check

```
Role: you assist the Value Analyst at OmniGrid. Use case: Benchmark Finder (AIU-OGU-03). Check the draft below against regulator allowed-cost rules, customer protection and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: set a target. The analyst decides.

Human check: Value Analyst reviews the output before any use.

### PR-OGU-014 Explain a result

```
Role: you assist the Value Analyst at OmniGrid. Use case: Benchmark Finder (AIU-OGU-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: set a target. The analyst decides.

Human check: Value Analyst reviews the output before any use.

### PR-OGU-015 Escalate

```
Role: you assist the Value Analyst at OmniGrid. Use case: Benchmark Finder (AIU-OGU-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: set a target. The analyst decides.

Human check: Value Analyst reviews the output before any use.

## AIU-OGU-04 Orphan Benefit Finder (Monitor)

Owner: Value Realisation Lead (OGU-R01). Finds benefits with no owner.

### PR-OGU-016 Explain

```
Role: you assist the Value Realisation Lead at OmniGrid. Use case: Orphan Benefit Finder (AIU-OGU-04). Explain in plain words what this use case does for work and asset management, and list what it must never do.
```

Guardrail: Never: assign an owner. Alerts only.

Human check: Value Realisation Lead reviews the output before any use.

### PR-OGU-017 Draft

```
Role: you assist the Value Realisation Lead at OmniGrid. Use case: Orphan Benefit Finder (AIU-OGU-04). Using only the approved inputs below, draft the output for capital programme delivery for the capital efficiency benefit. Mark anything you are unsure of.
```

Guardrail: Never: assign an owner. Alerts only.

Human check: Value Realisation Lead reviews the output before any use.

### PR-OGU-018 Check

```
Role: you assist the Value Realisation Lead at OmniGrid. Use case: Orphan Benefit Finder (AIU-OGU-04). Check the draft below against regulator allowed-cost rules, customer protection and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: assign an owner. Alerts only.

Human check: Value Realisation Lead reviews the output before any use.

### PR-OGU-019 Explain a result

```
Role: you assist the Value Realisation Lead at OmniGrid. Use case: Orphan Benefit Finder (AIU-OGU-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: assign an owner. Alerts only.

Human check: Value Realisation Lead reviews the output before any use.

### PR-OGU-020 Escalate

```
Role: you assist the Value Realisation Lead at OmniGrid. Use case: Orphan Benefit Finder (AIU-OGU-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: assign an owner. Alerts only.

Human check: Value Realisation Lead reviews the output before any use.

## AIU-OGU-05 Value Forecaster (Recommend)

Owner: AI Forecast Reviewer (OGU-A02). Forecasts value from leading signs.

### PR-OGU-021 Explain

```
Role: you assist the AI Forecast Reviewer at OmniGrid. Use case: Value Forecaster (AIU-OGU-05). Explain in plain words what this use case does for meter-to-cash, and list what it must never do.
```

Guardrail: Never: claim a benefit. Labelled as forecast.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OGU-022 Draft

```
Role: you assist the AI Forecast Reviewer at OmniGrid. Use case: Value Forecaster (AIU-OGU-05). Using only the approved inputs below, draft the output for work and asset management for the work order productivity benefit. Mark anything you are unsure of.
```

Guardrail: Never: claim a benefit. Labelled as forecast.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OGU-023 Check

```
Role: you assist the AI Forecast Reviewer at OmniGrid. Use case: Value Forecaster (AIU-OGU-05). Check the draft below against regulator allowed-cost rules, customer protection and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: claim a benefit. Labelled as forecast.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OGU-024 Explain a result

```
Role: you assist the AI Forecast Reviewer at OmniGrid. Use case: Value Forecaster (AIU-OGU-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: claim a benefit. Labelled as forecast.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OGU-025 Escalate

```
Role: you assist the AI Forecast Reviewer at OmniGrid. Use case: Value Forecaster (AIU-OGU-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: claim a benefit. Labelled as forecast.

Human check: AI Forecast Reviewer reviews the output before any use.

## AIU-OGU-06 Variance Explainer (Draft)

Owner: Value Analyst (OGU-R04). Explains in plain words why actual value differs from plan.

### PR-OGU-026 Explain

```
Role: you assist the Value Analyst at OmniGrid. Use case: Variance Explainer (AIU-OGU-06). Explain in plain words what this use case does for capital programme delivery, and list what it must never do.
```

Guardrail: Never: change a value case. Uses supplied data only.

Human check: Value Analyst reviews the output before any use.

### PR-OGU-027 Draft

```
Role: you assist the Value Analyst at OmniGrid. Use case: Variance Explainer (AIU-OGU-06). Using only the approved inputs below, draft the output for meter-to-cash for the billing accuracy benefit. Mark anything you are unsure of.
```

Guardrail: Never: change a value case. Uses supplied data only.

Human check: Value Analyst reviews the output before any use.

### PR-OGU-028 Check

```
Role: you assist the Value Analyst at OmniGrid. Use case: Variance Explainer (AIU-OGU-06). Check the draft below against regulator allowed-cost rules, customer protection and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a value case. Uses supplied data only.

Human check: Value Analyst reviews the output before any use.

### PR-OGU-029 Explain a result

```
Role: you assist the Value Analyst at OmniGrid. Use case: Variance Explainer (AIU-OGU-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a value case. Uses supplied data only.

Human check: Value Analyst reviews the output before any use.

### PR-OGU-030 Escalate

```
Role: you assist the Value Analyst at OmniGrid. Use case: Variance Explainer (AIU-OGU-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a value case. Uses supplied data only.

Human check: Value Analyst reviews the output before any use.

## AIU-OGU-07 Investment Ranker (Recommend)

Owner: Portfolio Manager (OGU-R06). Ranks waves by value, cost and risk.

### PR-OGU-031 Explain

```
Role: you assist the Portfolio Manager at OmniGrid. Use case: Investment Ranker (AIU-OGU-07). Explain in plain words what this use case does for work and asset management, and list what it must never do.
```

Guardrail: Never: fund a wave. The board decides.

Human check: Portfolio Manager reviews the output before any use.

### PR-OGU-032 Draft

```
Role: you assist the Portfolio Manager at OmniGrid. Use case: Investment Ranker (AIU-OGU-07). Using only the approved inputs below, draft the output for capital programme delivery for the capital efficiency benefit. Mark anything you are unsure of.
```

Guardrail: Never: fund a wave. The board decides.

Human check: Portfolio Manager reviews the output before any use.

### PR-OGU-033 Check

```
Role: you assist the Portfolio Manager at OmniGrid. Use case: Investment Ranker (AIU-OGU-07). Check the draft below against regulator allowed-cost rules, customer protection and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: fund a wave. The board decides.

Human check: Portfolio Manager reviews the output before any use.

### PR-OGU-034 Explain a result

```
Role: you assist the Portfolio Manager at OmniGrid. Use case: Investment Ranker (AIU-OGU-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: fund a wave. The board decides.

Human check: Portfolio Manager reviews the output before any use.

### PR-OGU-035 Escalate

```
Role: you assist the Portfolio Manager at OmniGrid. Use case: Investment Ranker (AIU-OGU-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: fund a wave. The board decides.

Human check: Portfolio Manager reviews the output before any use.

## AIU-OGU-08 Off-Track Alerter (Monitor)

Owner: Benefit Owner (OGU-R02). Alerts when a KPI leaves its tolerance band.

### PR-OGU-036 Explain

```
Role: you assist the Benefit Owner at OmniGrid. Use case: Off-Track Alerter (AIU-OGU-08). Explain in plain words what this use case does for meter-to-cash, and list what it must never do.
```

Guardrail: Never: change a plan. The owner acts.

Human check: Benefit Owner reviews the output before any use.

### PR-OGU-037 Draft

```
Role: you assist the Benefit Owner at OmniGrid. Use case: Off-Track Alerter (AIU-OGU-08). Using only the approved inputs below, draft the output for work and asset management for the work order productivity benefit. Mark anything you are unsure of.
```

Guardrail: Never: change a plan. The owner acts.

Human check: Benefit Owner reviews the output before any use.

### PR-OGU-038 Check

```
Role: you assist the Benefit Owner at OmniGrid. Use case: Off-Track Alerter (AIU-OGU-08). Check the draft below against regulator allowed-cost rules, customer protection and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a plan. The owner acts.

Human check: Benefit Owner reviews the output before any use.

### PR-OGU-039 Explain a result

```
Role: you assist the Benefit Owner at OmniGrid. Use case: Off-Track Alerter (AIU-OGU-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a plan. The owner acts.

Human check: Benefit Owner reviews the output before any use.

### PR-OGU-040 Escalate

```
Role: you assist the Benefit Owner at OmniGrid. Use case: Off-Track Alerter (AIU-OGU-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a plan. The owner acts.

Human check: Benefit Owner reviews the output before any use.

## AIU-OGU-09 Market Effect Separator (Recommend)

Owner: Finance Business Partner (OGU-R03). Estimates how much of a result came from market moves.

### PR-OGU-041 Explain

```
Role: you assist the Finance Business Partner at OmniGrid. Use case: Market Effect Separator (AIU-OGU-09). Explain in plain words what this use case does for capital programme delivery, and list what it must never do.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Finance Business Partner reviews the output before any use.

### PR-OGU-042 Draft

```
Role: you assist the Finance Business Partner at OmniGrid. Use case: Market Effect Separator (AIU-OGU-09). Using only the approved inputs below, draft the output for meter-to-cash for the billing accuracy benefit. Mark anything you are unsure of.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Finance Business Partner reviews the output before any use.

### PR-OGU-043 Check

```
Role: you assist the Finance Business Partner at OmniGrid. Use case: Market Effect Separator (AIU-OGU-09). Check the draft below against regulator allowed-cost rules, customer protection and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Finance Business Partner reviews the output before any use.

### PR-OGU-044 Explain a result

```
Role: you assist the Finance Business Partner at OmniGrid. Use case: Market Effect Separator (AIU-OGU-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Finance Business Partner reviews the output before any use.

### PR-OGU-045 Escalate

```
Role: you assist the Finance Business Partner at OmniGrid. Use case: Market Effect Separator (AIU-OGU-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Finance Business Partner reviews the output before any use.

## AIU-OGU-10 Value Story Narrator (Draft)

Owner: AI Value Narrative Steward (OGU-A03). Writes the quarterly value story for leaders.

### PR-OGU-046 Explain

```
Role: you assist the AI Value Narrative Steward at OmniGrid. Use case: Value Story Narrator (AIU-OGU-10). Explain in plain words what this use case does for work and asset management, and list what it must never do.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Value Narrative Steward reviews the output before any use.

### PR-OGU-047 Draft

```
Role: you assist the AI Value Narrative Steward at OmniGrid. Use case: Value Story Narrator (AIU-OGU-10). Using only the approved inputs below, draft the output for capital programme delivery for the capital efficiency benefit. Mark anything you are unsure of.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Value Narrative Steward reviews the output before any use.

### PR-OGU-048 Check

```
Role: you assist the AI Value Narrative Steward at OmniGrid. Use case: Value Story Narrator (AIU-OGU-10). Check the draft below against regulator allowed-cost rules, customer protection and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Value Narrative Steward reviews the output before any use.

### PR-OGU-049 Explain a result

```
Role: you assist the AI Value Narrative Steward at OmniGrid. Use case: Value Story Narrator (AIU-OGU-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Value Narrative Steward reviews the output before any use.

### PR-OGU-050 Escalate

```
Role: you assist the AI Value Narrative Steward at OmniGrid. Use case: Value Story Narrator (AIU-OGU-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Value Narrative Steward reviews the output before any use.

## AIU-OGU-11 Unsupported Claim Finder (Monitor)

Owner: Value Controls Analyst (OGU-R09). Finds reported value with no evidence.

### PR-OGU-051 Explain

```
Role: you assist the Value Controls Analyst at OmniGrid. Use case: Unsupported Claim Finder (AIU-OGU-11). Explain in plain words what this use case does for meter-to-cash, and list what it must never do.
```

Guardrail: Never: remove a claim. Reports to the owner.

Human check: Value Controls Analyst reviews the output before any use.

### PR-OGU-052 Draft

```
Role: you assist the Value Controls Analyst at OmniGrid. Use case: Unsupported Claim Finder (AIU-OGU-11). Using only the approved inputs below, draft the output for work and asset management for the work order productivity benefit. Mark anything you are unsure of.
```

Guardrail: Never: remove a claim. Reports to the owner.

Human check: Value Controls Analyst reviews the output before any use.

### PR-OGU-053 Check

```
Role: you assist the Value Controls Analyst at OmniGrid. Use case: Unsupported Claim Finder (AIU-OGU-11). Check the draft below against regulator allowed-cost rules, customer protection and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: remove a claim. Reports to the owner.

Human check: Value Controls Analyst reviews the output before any use.

### PR-OGU-054 Explain a result

```
Role: you assist the Value Controls Analyst at OmniGrid. Use case: Unsupported Claim Finder (AIU-OGU-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: remove a claim. Reports to the owner.

Human check: Value Controls Analyst reviews the output before any use.

### PR-OGU-055 Escalate

```
Role: you assist the Value Controls Analyst at OmniGrid. Use case: Unsupported Claim Finder (AIU-OGU-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: remove a claim. Reports to the owner.

Human check: Value Controls Analyst reviews the output before any use.

## AIU-OGU-12 Value Ranking Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OGU-A04). Checks whether investment ranking favours one unit or region unfairly.

### PR-OGU-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniGrid. Use case: Value Ranking Fairness Auditor (AIU-OGU-12). Explain in plain words what this use case does for capital programme delivery, and list what it must never do.
```

Guardrail: Never: change a ranking. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OGU-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniGrid. Use case: Value Ranking Fairness Auditor (AIU-OGU-12). Using only the approved inputs below, draft the output for meter-to-cash for the billing accuracy benefit. Mark anything you are unsure of.
```

Guardrail: Never: change a ranking. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OGU-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniGrid. Use case: Value Ranking Fairness Auditor (AIU-OGU-12). Check the draft below against regulator allowed-cost rules, customer protection and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a ranking. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OGU-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniGrid. Use case: Value Ranking Fairness Auditor (AIU-OGU-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a ranking. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OGU-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniGrid. Use case: Value Ranking Fairness Auditor (AIU-OGU-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a ranking. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
