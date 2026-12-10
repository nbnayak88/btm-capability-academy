# OmniVibe AI prompt library (BTM10)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OVC-01 Ask-the-Data Assistant (Draft)

Owner: AI Insight Assistant Owner (OVC-A01). Answers plain-language questions with a chart from governed data.

### PR-OVC-001 Explain

```
Role: you assist the AI Insight Assistant Owner at OmniVibe. Use case: Ask-the-Data Assistant (AIU-OVC-01). Explain in plain words what this use case does for omnichannel order-to-cash, and list what it must never do.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OVC-002 Draft

```
Role: you assist the AI Insight Assistant Owner at OmniVibe. Use case: Ask-the-Data Assistant (AIU-OVC-01). Using only the approved inputs below, draft the output for store operations and returns for the channel profit view. Mark anything you are unsure of.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OVC-003 Check

```
Role: you assist the AI Insight Assistant Owner at OmniVibe. Use case: Ask-the-Data Assistant (AIU-OVC-01). Check the draft below against consumer privacy, payment data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OVC-004 Explain a result

```
Role: you assist the AI Insight Assistant Owner at OmniVibe. Use case: Ask-the-Data Assistant (AIU-OVC-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OVC-005 Escalate

```
Role: you assist the AI Insight Assistant Owner at OmniVibe. Use case: Ask-the-Data Assistant (AIU-OVC-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

## AIU-OVC-02 Forecast Suggester (Recommend)

Owner: AI Forecast Reviewer (OVC-A02). Suggests a forecast with a range.

### PR-OVC-006 Explain

```
Role: you assist the AI Forecast Reviewer at OmniVibe. Use case: Forecast Suggester (AIU-OVC-02). Explain in plain words what this use case does for merchandise planning and buying, and list what it must never do.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OVC-007 Draft

```
Role: you assist the AI Forecast Reviewer at OmniVibe. Use case: Forecast Suggester (AIU-OVC-02). Using only the approved inputs below, draft the output for omnichannel order-to-cash for the markdown model. Mark anything you are unsure of.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OVC-008 Check

```
Role: you assist the AI Forecast Reviewer at OmniVibe. Use case: Forecast Suggester (AIU-OVC-02). Check the draft below against consumer privacy, payment data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OVC-009 Explain a result

```
Role: you assist the AI Forecast Reviewer at OmniVibe. Use case: Forecast Suggester (AIU-OVC-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OVC-010 Escalate

```
Role: you assist the AI Forecast Reviewer at OmniVibe. Use case: Forecast Suggester (AIU-OVC-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

## AIU-OVC-03 Change Explainer (Draft)

Owner: AI Data Narrative Steward (OVC-A03). Explains in plain words why a measure moved.

### PR-OVC-011 Explain

```
Role: you assist the AI Data Narrative Steward at OmniVibe. Use case: Change Explainer (AIU-OVC-03). Explain in plain words what this use case does for store operations and returns, and list what it must never do.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OVC-012 Draft

```
Role: you assist the AI Data Narrative Steward at OmniVibe. Use case: Change Explainer (AIU-OVC-03). Using only the approved inputs below, draft the output for merchandise planning and buying for the sell-through dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OVC-013 Check

```
Role: you assist the AI Data Narrative Steward at OmniVibe. Use case: Change Explainer (AIU-OVC-03). Check the draft below against consumer privacy, payment data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OVC-014 Explain a result

```
Role: you assist the AI Data Narrative Steward at OmniVibe. Use case: Change Explainer (AIU-OVC-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OVC-015 Escalate

```
Role: you assist the AI Data Narrative Steward at OmniVibe. Use case: Change Explainer (AIU-OVC-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

## AIU-OVC-04 Duplicate Measure Finder (Monitor)

Owner: Analytics Architect (OVC-R03). Finds measures with the same name but different logic.

### PR-OVC-016 Explain

```
Role: you assist the Analytics Architect at OmniVibe. Use case: Duplicate Measure Finder (AIU-OVC-04). Explain in plain words what this use case does for omnichannel order-to-cash, and list what it must never do.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OVC-017 Draft

```
Role: you assist the Analytics Architect at OmniVibe. Use case: Duplicate Measure Finder (AIU-OVC-04). Using only the approved inputs below, draft the output for store operations and returns for the channel profit view. Mark anything you are unsure of.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OVC-018 Check

```
Role: you assist the Analytics Architect at OmniVibe. Use case: Duplicate Measure Finder (AIU-OVC-04). Check the draft below against consumer privacy, payment data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OVC-019 Explain a result

```
Role: you assist the Analytics Architect at OmniVibe. Use case: Duplicate Measure Finder (AIU-OVC-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OVC-020 Escalate

```
Role: you assist the Analytics Architect at OmniVibe. Use case: Duplicate Measure Finder (AIU-OVC-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

## AIU-OVC-05 Quality Gate Watcher (Monitor)

Owner: Data Product Owner (OVC-R04). Finds refreshes that fail quality checks.

### PR-OVC-021 Explain

```
Role: you assist the Data Product Owner at OmniVibe. Use case: Quality Gate Watcher (AIU-OVC-05). Explain in plain words what this use case does for merchandise planning and buying, and list what it must never do.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OVC-022 Draft

```
Role: you assist the Data Product Owner at OmniVibe. Use case: Quality Gate Watcher (AIU-OVC-05). Using only the approved inputs below, draft the output for omnichannel order-to-cash for the markdown model. Mark anything you are unsure of.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OVC-023 Check

```
Role: you assist the Data Product Owner at OmniVibe. Use case: Quality Gate Watcher (AIU-OVC-05). Check the draft below against consumer privacy, payment data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OVC-024 Explain a result

```
Role: you assist the Data Product Owner at OmniVibe. Use case: Quality Gate Watcher (AIU-OVC-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OVC-025 Escalate

```
Role: you assist the Data Product Owner at OmniVibe. Use case: Quality Gate Watcher (AIU-OVC-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

## AIU-OVC-06 Lineage Gap Finder (Monitor)

Owner: Data Engineer (OVC-R05). Finds measures with no traceable source.

### PR-OVC-026 Explain

```
Role: you assist the Data Engineer at OmniVibe. Use case: Lineage Gap Finder (AIU-OVC-06). Explain in plain words what this use case does for store operations and returns, and list what it must never do.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OVC-027 Draft

```
Role: you assist the Data Engineer at OmniVibe. Use case: Lineage Gap Finder (AIU-OVC-06). Using only the approved inputs below, draft the output for merchandise planning and buying for the sell-through dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OVC-028 Check

```
Role: you assist the Data Engineer at OmniVibe. Use case: Lineage Gap Finder (AIU-OVC-06). Check the draft below against consumer privacy, payment data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OVC-029 Explain a result

```
Role: you assist the Data Engineer at OmniVibe. Use case: Lineage Gap Finder (AIU-OVC-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OVC-030 Escalate

```
Role: you assist the Data Engineer at OmniVibe. Use case: Lineage Gap Finder (AIU-OVC-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

## AIU-OVC-07 Unused Dashboard Finder (Monitor)

Owner: Analytics Adoption Lead (OVC-R09). Finds dashboards no one has opened in 90 days.

### PR-OVC-031 Explain

```
Role: you assist the Analytics Adoption Lead at OmniVibe. Use case: Unused Dashboard Finder (AIU-OVC-07). Explain in plain words what this use case does for omnichannel order-to-cash, and list what it must never do.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OVC-032 Draft

```
Role: you assist the Analytics Adoption Lead at OmniVibe. Use case: Unused Dashboard Finder (AIU-OVC-07). Using only the approved inputs below, draft the output for store operations and returns for the channel profit view. Mark anything you are unsure of.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OVC-033 Check

```
Role: you assist the Analytics Adoption Lead at OmniVibe. Use case: Unused Dashboard Finder (AIU-OVC-07). Check the draft below against consumer privacy, payment data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OVC-034 Explain a result

```
Role: you assist the Analytics Adoption Lead at OmniVibe. Use case: Unused Dashboard Finder (AIU-OVC-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OVC-035 Escalate

```
Role: you assist the Analytics Adoption Lead at OmniVibe. Use case: Unused Dashboard Finder (AIU-OVC-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

## AIU-OVC-08 Anomaly Spotter (Monitor)

Owner: Measure Owner (OVC-R02). Finds unusual movement in a key measure.

### PR-OVC-036 Explain

```
Role: you assist the Measure Owner at OmniVibe. Use case: Anomaly Spotter (AIU-OVC-08). Explain in plain words what this use case does for merchandise planning and buying, and list what it must never do.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OVC-037 Draft

```
Role: you assist the Measure Owner at OmniVibe. Use case: Anomaly Spotter (AIU-OVC-08). Using only the approved inputs below, draft the output for omnichannel order-to-cash for the markdown model. Mark anything you are unsure of.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OVC-038 Check

```
Role: you assist the Measure Owner at OmniVibe. Use case: Anomaly Spotter (AIU-OVC-08). Check the draft below against consumer privacy, payment data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OVC-039 Explain a result

```
Role: you assist the Measure Owner at OmniVibe. Use case: Anomaly Spotter (AIU-OVC-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OVC-040 Escalate

```
Role: you assist the Measure Owner at OmniVibe. Use case: Anomaly Spotter (AIU-OVC-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

## AIU-OVC-09 Model Drift Watcher (Monitor)

Owner: Data Scientist (OVC-R08). Finds models whose accuracy has dropped.

### PR-OVC-041 Explain

```
Role: you assist the Data Scientist at OmniVibe. Use case: Model Drift Watcher (AIU-OVC-09). Explain in plain words what this use case does for store operations and returns, and list what it must never do.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OVC-042 Draft

```
Role: you assist the Data Scientist at OmniVibe. Use case: Model Drift Watcher (AIU-OVC-09). Using only the approved inputs below, draft the output for merchandise planning and buying for the sell-through dashboard. Mark anything you are unsure of.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OVC-043 Check

```
Role: you assist the Data Scientist at OmniVibe. Use case: Model Drift Watcher (AIU-OVC-09). Check the draft below against consumer privacy, payment data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OVC-044 Explain a result

```
Role: you assist the Data Scientist at OmniVibe. Use case: Model Drift Watcher (AIU-OVC-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OVC-045 Escalate

```
Role: you assist the Data Scientist at OmniVibe. Use case: Model Drift Watcher (AIU-OVC-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

## AIU-OVC-10 Pipeline Code Drafter (Draft)

Owner: Data Engineer (OVC-R05). Drafts pipeline code from a description.

### PR-OVC-046 Explain

```
Role: you assist the Data Engineer at OmniVibe. Use case: Pipeline Code Drafter (AIU-OVC-10). Explain in plain words what this use case does for omnichannel order-to-cash, and list what it must never do.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OVC-047 Draft

```
Role: you assist the Data Engineer at OmniVibe. Use case: Pipeline Code Drafter (AIU-OVC-10). Using only the approved inputs below, draft the output for store operations and returns for the channel profit view. Mark anything you are unsure of.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OVC-048 Check

```
Role: you assist the Data Engineer at OmniVibe. Use case: Pipeline Code Drafter (AIU-OVC-10). Check the draft below against consumer privacy, payment data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OVC-049 Explain a result

```
Role: you assist the Data Engineer at OmniVibe. Use case: Pipeline Code Drafter (AIU-OVC-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OVC-050 Escalate

```
Role: you assist the Data Engineer at OmniVibe. Use case: Pipeline Code Drafter (AIU-OVC-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

## AIU-OVC-11 Access Excess Finder (Monitor)

Owner: Analytics Controls Analyst (OVC-R10). Finds users seeing data beyond their role.

### PR-OVC-051 Explain

```
Role: you assist the Analytics Controls Analyst at OmniVibe. Use case: Access Excess Finder (AIU-OVC-11). Explain in plain words what this use case does for merchandise planning and buying, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OVC-052 Draft

```
Role: you assist the Analytics Controls Analyst at OmniVibe. Use case: Access Excess Finder (AIU-OVC-11). Using only the approved inputs below, draft the output for omnichannel order-to-cash for the markdown model. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OVC-053 Check

```
Role: you assist the Analytics Controls Analyst at OmniVibe. Use case: Access Excess Finder (AIU-OVC-11). Check the draft below against consumer privacy, payment data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OVC-054 Explain a result

```
Role: you assist the Analytics Controls Analyst at OmniVibe. Use case: Access Excess Finder (AIU-OVC-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OVC-055 Escalate

```
Role: you assist the Analytics Controls Analyst at OmniVibe. Use case: Access Excess Finder (AIU-OVC-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

## AIU-OVC-12 Model Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OVC-A04). Checks whether predictions are worse for some customer groups or regions.

### PR-OVC-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Model Fairness Auditor (AIU-OVC-12). Explain in plain words what this use case does for store operations and returns, and list what it must never do.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVC-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Model Fairness Auditor (AIU-OVC-12). Using only the approved inputs below, draft the output for merchandise planning and buying for the sell-through dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVC-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Model Fairness Auditor (AIU-OVC-12). Check the draft below against consumer privacy, payment data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVC-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Model Fairness Auditor (AIU-OVC-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVC-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Model Fairness Auditor (AIU-OVC-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
