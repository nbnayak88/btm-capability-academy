# OmniForge AI prompt library (BTM05)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OMF-01 Value Case Drafter (Draft)

Owner: AI Value Case Assistant Owner (OMF-A01). Drafts a value case from baselines and benchmarks.

### PR-OMF-001 Explain

```
Role: you assist the AI Value Case Assistant Owner at OmniForge. Use case: Value Case Drafter (AIU-OMF-01). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: approve a value case. Every figure labelled; finance reviews.

Human check: AI Value Case Assistant Owner reviews the output before any use.

### PR-OMF-002 Draft

```
Role: you assist the AI Value Case Assistant Owner at OmniForge. Use case: Value Case Drafter (AIU-OMF-01). Using only the approved inputs below, draft the output for plant maintenance and energy use for the dealer credit benefit. Mark anything you are unsure of.
```

Guardrail: Never: approve a value case. Every figure labelled; finance reviews.

Human check: AI Value Case Assistant Owner reviews the output before any use.

### PR-OMF-003 Check

```
Role: you assist the AI Value Case Assistant Owner at OmniForge. Use case: Value Case Drafter (AIU-OMF-01). Check the draft below against emissions reporting, dealer contract terms and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: approve a value case. Every figure labelled; finance reviews.

Human check: AI Value Case Assistant Owner reviews the output before any use.

### PR-OMF-004 Explain a result

```
Role: you assist the AI Value Case Assistant Owner at OmniForge. Use case: Value Case Drafter (AIU-OMF-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a value case. Every figure labelled; finance reviews.

Human check: AI Value Case Assistant Owner reviews the output before any use.

### PR-OMF-005 Escalate

```
Role: you assist the AI Value Case Assistant Owner at OmniForge. Use case: Value Case Drafter (AIU-OMF-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a value case. Every figure labelled; finance reviews.

Human check: AI Value Case Assistant Owner reviews the output before any use.

## AIU-OMF-02 Baseline Checker (Monitor)

Owner: Finance Business Partner (OMF-R03). Finds baselines with missing source or period.

### PR-OMF-006 Explain

```
Role: you assist the Finance Business Partner at OmniForge. Use case: Baseline Checker (AIU-OMF-02). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: change a baseline. Reports only.

Human check: Finance Business Partner reviews the output before any use.

### PR-OMF-007 Draft

```
Role: you assist the Finance Business Partner at OmniForge. Use case: Baseline Checker (AIU-OMF-02). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for the energy use benefit. Mark anything you are unsure of.
```

Guardrail: Never: change a baseline. Reports only.

Human check: Finance Business Partner reviews the output before any use.

### PR-OMF-008 Check

```
Role: you assist the Finance Business Partner at OmniForge. Use case: Baseline Checker (AIU-OMF-02). Check the draft below against emissions reporting, dealer contract terms and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a baseline. Reports only.

Human check: Finance Business Partner reviews the output before any use.

### PR-OMF-009 Explain a result

```
Role: you assist the Finance Business Partner at OmniForge. Use case: Baseline Checker (AIU-OMF-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a baseline. Reports only.

Human check: Finance Business Partner reviews the output before any use.

### PR-OMF-010 Escalate

```
Role: you assist the Finance Business Partner at OmniForge. Use case: Baseline Checker (AIU-OMF-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a baseline. Reports only.

Human check: Finance Business Partner reviews the output before any use.

## AIU-OMF-03 Benchmark Finder (Recommend)

Owner: Value Analyst (OMF-R04). Suggests relevant benchmarks with their source.

### PR-OMF-011 Explain

```
Role: you assist the Value Analyst at OmniForge. Use case: Benchmark Finder (AIU-OMF-03). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: set a target. The analyst decides.

Human check: Value Analyst reviews the output before any use.

### PR-OMF-012 Draft

```
Role: you assist the Value Analyst at OmniForge. Use case: Benchmark Finder (AIU-OMF-03). Using only the approved inputs below, draft the output for quarry-to-kiln production for the dispatch cost benefit. Mark anything you are unsure of.
```

Guardrail: Never: set a target. The analyst decides.

Human check: Value Analyst reviews the output before any use.

### PR-OMF-013 Check

```
Role: you assist the Value Analyst at OmniForge. Use case: Benchmark Finder (AIU-OMF-03). Check the draft below against emissions reporting, dealer contract terms and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: set a target. The analyst decides.

Human check: Value Analyst reviews the output before any use.

### PR-OMF-014 Explain a result

```
Role: you assist the Value Analyst at OmniForge. Use case: Benchmark Finder (AIU-OMF-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: set a target. The analyst decides.

Human check: Value Analyst reviews the output before any use.

### PR-OMF-015 Escalate

```
Role: you assist the Value Analyst at OmniForge. Use case: Benchmark Finder (AIU-OMF-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: set a target. The analyst decides.

Human check: Value Analyst reviews the output before any use.

## AIU-OMF-04 Orphan Benefit Finder (Monitor)

Owner: Value Realisation Lead (OMF-R01). Finds benefits with no owner.

### PR-OMF-016 Explain

```
Role: you assist the Value Realisation Lead at OmniForge. Use case: Orphan Benefit Finder (AIU-OMF-04). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: assign an owner. Alerts only.

Human check: Value Realisation Lead reviews the output before any use.

### PR-OMF-017 Draft

```
Role: you assist the Value Realisation Lead at OmniForge. Use case: Orphan Benefit Finder (AIU-OMF-04). Using only the approved inputs below, draft the output for plant maintenance and energy use for the dealer credit benefit. Mark anything you are unsure of.
```

Guardrail: Never: assign an owner. Alerts only.

Human check: Value Realisation Lead reviews the output before any use.

### PR-OMF-018 Check

```
Role: you assist the Value Realisation Lead at OmniForge. Use case: Orphan Benefit Finder (AIU-OMF-04). Check the draft below against emissions reporting, dealer contract terms and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: assign an owner. Alerts only.

Human check: Value Realisation Lead reviews the output before any use.

### PR-OMF-019 Explain a result

```
Role: you assist the Value Realisation Lead at OmniForge. Use case: Orphan Benefit Finder (AIU-OMF-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: assign an owner. Alerts only.

Human check: Value Realisation Lead reviews the output before any use.

### PR-OMF-020 Escalate

```
Role: you assist the Value Realisation Lead at OmniForge. Use case: Orphan Benefit Finder (AIU-OMF-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: assign an owner. Alerts only.

Human check: Value Realisation Lead reviews the output before any use.

## AIU-OMF-05 Value Forecaster (Recommend)

Owner: AI Forecast Reviewer (OMF-A02). Forecasts value from leading signs.

### PR-OMF-021 Explain

```
Role: you assist the AI Forecast Reviewer at OmniForge. Use case: Value Forecaster (AIU-OMF-05). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: claim a benefit. Labelled as forecast.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OMF-022 Draft

```
Role: you assist the AI Forecast Reviewer at OmniForge. Use case: Value Forecaster (AIU-OMF-05). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for the energy use benefit. Mark anything you are unsure of.
```

Guardrail: Never: claim a benefit. Labelled as forecast.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OMF-023 Check

```
Role: you assist the AI Forecast Reviewer at OmniForge. Use case: Value Forecaster (AIU-OMF-05). Check the draft below against emissions reporting, dealer contract terms and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: claim a benefit. Labelled as forecast.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OMF-024 Explain a result

```
Role: you assist the AI Forecast Reviewer at OmniForge. Use case: Value Forecaster (AIU-OMF-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: claim a benefit. Labelled as forecast.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OMF-025 Escalate

```
Role: you assist the AI Forecast Reviewer at OmniForge. Use case: Value Forecaster (AIU-OMF-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: claim a benefit. Labelled as forecast.

Human check: AI Forecast Reviewer reviews the output before any use.

## AIU-OMF-06 Variance Explainer (Draft)

Owner: Value Analyst (OMF-R04). Explains in plain words why actual value differs from plan.

### PR-OMF-026 Explain

```
Role: you assist the Value Analyst at OmniForge. Use case: Variance Explainer (AIU-OMF-06). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: change a value case. Uses supplied data only.

Human check: Value Analyst reviews the output before any use.

### PR-OMF-027 Draft

```
Role: you assist the Value Analyst at OmniForge. Use case: Variance Explainer (AIU-OMF-06). Using only the approved inputs below, draft the output for quarry-to-kiln production for the dispatch cost benefit. Mark anything you are unsure of.
```

Guardrail: Never: change a value case. Uses supplied data only.

Human check: Value Analyst reviews the output before any use.

### PR-OMF-028 Check

```
Role: you assist the Value Analyst at OmniForge. Use case: Variance Explainer (AIU-OMF-06). Check the draft below against emissions reporting, dealer contract terms and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a value case. Uses supplied data only.

Human check: Value Analyst reviews the output before any use.

### PR-OMF-029 Explain a result

```
Role: you assist the Value Analyst at OmniForge. Use case: Variance Explainer (AIU-OMF-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a value case. Uses supplied data only.

Human check: Value Analyst reviews the output before any use.

### PR-OMF-030 Escalate

```
Role: you assist the Value Analyst at OmniForge. Use case: Variance Explainer (AIU-OMF-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a value case. Uses supplied data only.

Human check: Value Analyst reviews the output before any use.

## AIU-OMF-07 Investment Ranker (Recommend)

Owner: Portfolio Manager (OMF-R06). Ranks waves by value, cost and risk.

### PR-OMF-031 Explain

```
Role: you assist the Portfolio Manager at OmniForge. Use case: Investment Ranker (AIU-OMF-07). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: fund a wave. The board decides.

Human check: Portfolio Manager reviews the output before any use.

### PR-OMF-032 Draft

```
Role: you assist the Portfolio Manager at OmniForge. Use case: Investment Ranker (AIU-OMF-07). Using only the approved inputs below, draft the output for plant maintenance and energy use for the dealer credit benefit. Mark anything you are unsure of.
```

Guardrail: Never: fund a wave. The board decides.

Human check: Portfolio Manager reviews the output before any use.

### PR-OMF-033 Check

```
Role: you assist the Portfolio Manager at OmniForge. Use case: Investment Ranker (AIU-OMF-07). Check the draft below against emissions reporting, dealer contract terms and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: fund a wave. The board decides.

Human check: Portfolio Manager reviews the output before any use.

### PR-OMF-034 Explain a result

```
Role: you assist the Portfolio Manager at OmniForge. Use case: Investment Ranker (AIU-OMF-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: fund a wave. The board decides.

Human check: Portfolio Manager reviews the output before any use.

### PR-OMF-035 Escalate

```
Role: you assist the Portfolio Manager at OmniForge. Use case: Investment Ranker (AIU-OMF-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: fund a wave. The board decides.

Human check: Portfolio Manager reviews the output before any use.

## AIU-OMF-08 Off-Track Alerter (Monitor)

Owner: Benefit Owner (OMF-R02). Alerts when a KPI leaves its tolerance band.

### PR-OMF-036 Explain

```
Role: you assist the Benefit Owner at OmniForge. Use case: Off-Track Alerter (AIU-OMF-08). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: change a plan. The owner acts.

Human check: Benefit Owner reviews the output before any use.

### PR-OMF-037 Draft

```
Role: you assist the Benefit Owner at OmniForge. Use case: Off-Track Alerter (AIU-OMF-08). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for the energy use benefit. Mark anything you are unsure of.
```

Guardrail: Never: change a plan. The owner acts.

Human check: Benefit Owner reviews the output before any use.

### PR-OMF-038 Check

```
Role: you assist the Benefit Owner at OmniForge. Use case: Off-Track Alerter (AIU-OMF-08). Check the draft below against emissions reporting, dealer contract terms and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a plan. The owner acts.

Human check: Benefit Owner reviews the output before any use.

### PR-OMF-039 Explain a result

```
Role: you assist the Benefit Owner at OmniForge. Use case: Off-Track Alerter (AIU-OMF-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a plan. The owner acts.

Human check: Benefit Owner reviews the output before any use.

### PR-OMF-040 Escalate

```
Role: you assist the Benefit Owner at OmniForge. Use case: Off-Track Alerter (AIU-OMF-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a plan. The owner acts.

Human check: Benefit Owner reviews the output before any use.

## AIU-OMF-09 Market Effect Separator (Recommend)

Owner: Finance Business Partner (OMF-R03). Estimates how much of a result came from market moves.

### PR-OMF-041 Explain

```
Role: you assist the Finance Business Partner at OmniForge. Use case: Market Effect Separator (AIU-OMF-09). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Finance Business Partner reviews the output before any use.

### PR-OMF-042 Draft

```
Role: you assist the Finance Business Partner at OmniForge. Use case: Market Effect Separator (AIU-OMF-09). Using only the approved inputs below, draft the output for quarry-to-kiln production for the dispatch cost benefit. Mark anything you are unsure of.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Finance Business Partner reviews the output before any use.

### PR-OMF-043 Check

```
Role: you assist the Finance Business Partner at OmniForge. Use case: Market Effect Separator (AIU-OMF-09). Check the draft below against emissions reporting, dealer contract terms and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Finance Business Partner reviews the output before any use.

### PR-OMF-044 Explain a result

```
Role: you assist the Finance Business Partner at OmniForge. Use case: Market Effect Separator (AIU-OMF-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Finance Business Partner reviews the output before any use.

### PR-OMF-045 Escalate

```
Role: you assist the Finance Business Partner at OmniForge. Use case: Market Effect Separator (AIU-OMF-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Finance Business Partner reviews the output before any use.

## AIU-OMF-10 Value Story Narrator (Draft)

Owner: AI Value Narrative Steward (OMF-A03). Writes the quarterly value story for leaders.

### PR-OMF-046 Explain

```
Role: you assist the AI Value Narrative Steward at OmniForge. Use case: Value Story Narrator (AIU-OMF-10). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Value Narrative Steward reviews the output before any use.

### PR-OMF-047 Draft

```
Role: you assist the AI Value Narrative Steward at OmniForge. Use case: Value Story Narrator (AIU-OMF-10). Using only the approved inputs below, draft the output for plant maintenance and energy use for the dealer credit benefit. Mark anything you are unsure of.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Value Narrative Steward reviews the output before any use.

### PR-OMF-048 Check

```
Role: you assist the AI Value Narrative Steward at OmniForge. Use case: Value Story Narrator (AIU-OMF-10). Check the draft below against emissions reporting, dealer contract terms and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Value Narrative Steward reviews the output before any use.

### PR-OMF-049 Explain a result

```
Role: you assist the AI Value Narrative Steward at OmniForge. Use case: Value Story Narrator (AIU-OMF-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Value Narrative Steward reviews the output before any use.

### PR-OMF-050 Escalate

```
Role: you assist the AI Value Narrative Steward at OmniForge. Use case: Value Story Narrator (AIU-OMF-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Value Narrative Steward reviews the output before any use.

## AIU-OMF-11 Unsupported Claim Finder (Monitor)

Owner: Value Controls Analyst (OMF-R09). Finds reported value with no evidence.

### PR-OMF-051 Explain

```
Role: you assist the Value Controls Analyst at OmniForge. Use case: Unsupported Claim Finder (AIU-OMF-11). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: remove a claim. Reports to the owner.

Human check: Value Controls Analyst reviews the output before any use.

### PR-OMF-052 Draft

```
Role: you assist the Value Controls Analyst at OmniForge. Use case: Unsupported Claim Finder (AIU-OMF-11). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for the energy use benefit. Mark anything you are unsure of.
```

Guardrail: Never: remove a claim. Reports to the owner.

Human check: Value Controls Analyst reviews the output before any use.

### PR-OMF-053 Check

```
Role: you assist the Value Controls Analyst at OmniForge. Use case: Unsupported Claim Finder (AIU-OMF-11). Check the draft below against emissions reporting, dealer contract terms and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: remove a claim. Reports to the owner.

Human check: Value Controls Analyst reviews the output before any use.

### PR-OMF-054 Explain a result

```
Role: you assist the Value Controls Analyst at OmniForge. Use case: Unsupported Claim Finder (AIU-OMF-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: remove a claim. Reports to the owner.

Human check: Value Controls Analyst reviews the output before any use.

### PR-OMF-055 Escalate

```
Role: you assist the Value Controls Analyst at OmniForge. Use case: Unsupported Claim Finder (AIU-OMF-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: remove a claim. Reports to the owner.

Human check: Value Controls Analyst reviews the output before any use.

## AIU-OMF-12 Value Ranking Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OMF-A04). Checks whether investment ranking favours one unit or region unfairly.

### PR-OMF-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Value Ranking Fairness Auditor (AIU-OMF-12). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: change a ranking. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Value Ranking Fairness Auditor (AIU-OMF-12). Using only the approved inputs below, draft the output for quarry-to-kiln production for the dispatch cost benefit. Mark anything you are unsure of.
```

Guardrail: Never: change a ranking. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Value Ranking Fairness Auditor (AIU-OMF-12). Check the draft below against emissions reporting, dealer contract terms and the value reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a ranking. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Value Ranking Fairness Auditor (AIU-OMF-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a ranking. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Value Ranking Fairness Auditor (AIU-OMF-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a ranking. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
