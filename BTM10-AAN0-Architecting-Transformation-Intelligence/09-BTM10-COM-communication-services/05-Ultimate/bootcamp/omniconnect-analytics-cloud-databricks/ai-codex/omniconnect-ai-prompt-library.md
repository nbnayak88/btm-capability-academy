# OmniConnect AI prompt library (BTM10)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OCN-01 Ask-the-Data Assistant (Draft)

Owner: AI Insight Assistant Owner (OCN-A01). Answers plain-language questions with a chart from governed data.

### PR-OCN-001 Explain

```
Role: you assist the AI Insight Assistant Owner at OmniConnect. Use case: Ask-the-Data Assistant (AIU-OCN-01). Explain in plain words what this use case does for network build and operations, and list what it must never do.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OCN-002 Draft

```
Role: you assist the AI Insight Assistant Owner at OmniConnect. Use case: Ask-the-Data Assistant (AIU-OCN-01). Using only the approved inputs below, draft the output for billing, collections and care for the network cost view. Mark anything you are unsure of.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OCN-003 Check

```
Role: you assist the AI Insight Assistant Owner at OmniConnect. Use case: Ask-the-Data Assistant (AIU-OCN-01). Check the draft below against subscriber protection, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OCN-004 Explain a result

```
Role: you assist the AI Insight Assistant Owner at OmniConnect. Use case: Ask-the-Data Assistant (AIU-OCN-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OCN-005 Escalate

```
Role: you assist the AI Insight Assistant Owner at OmniConnect. Use case: Ask-the-Data Assistant (AIU-OCN-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

## AIU-OCN-02 Forecast Suggester (Recommend)

Owner: AI Forecast Reviewer (OCN-A02). Suggests a forecast with a range.

### PR-OCN-006 Explain

```
Role: you assist the AI Forecast Reviewer at OmniConnect. Use case: Forecast Suggester (AIU-OCN-02). Explain in plain words what this use case does for order-to-activate for subscribers, and list what it must never do.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OCN-007 Draft

```
Role: you assist the AI Forecast Reviewer at OmniConnect. Use case: Forecast Suggester (AIU-OCN-02). Using only the approved inputs below, draft the output for network build and operations for the churn model. Mark anything you are unsure of.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OCN-008 Check

```
Role: you assist the AI Forecast Reviewer at OmniConnect. Use case: Forecast Suggester (AIU-OCN-02). Check the draft below against subscriber protection, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OCN-009 Explain a result

```
Role: you assist the AI Forecast Reviewer at OmniConnect. Use case: Forecast Suggester (AIU-OCN-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OCN-010 Escalate

```
Role: you assist the AI Forecast Reviewer at OmniConnect. Use case: Forecast Suggester (AIU-OCN-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

## AIU-OCN-03 Change Explainer (Draft)

Owner: AI Data Narrative Steward (OCN-A03). Explains in plain words why a measure moved.

### PR-OCN-011 Explain

```
Role: you assist the AI Data Narrative Steward at OmniConnect. Use case: Change Explainer (AIU-OCN-03). Explain in plain words what this use case does for billing, collections and care, and list what it must never do.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OCN-012 Draft

```
Role: you assist the AI Data Narrative Steward at OmniConnect. Use case: Change Explainer (AIU-OCN-03). Using only the approved inputs below, draft the output for order-to-activate for subscribers for the subscriber value dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OCN-013 Check

```
Role: you assist the AI Data Narrative Steward at OmniConnect. Use case: Change Explainer (AIU-OCN-03). Check the draft below against subscriber protection, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OCN-014 Explain a result

```
Role: you assist the AI Data Narrative Steward at OmniConnect. Use case: Change Explainer (AIU-OCN-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OCN-015 Escalate

```
Role: you assist the AI Data Narrative Steward at OmniConnect. Use case: Change Explainer (AIU-OCN-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

## AIU-OCN-04 Duplicate Measure Finder (Monitor)

Owner: Analytics Architect (OCN-R03). Finds measures with the same name but different logic.

### PR-OCN-016 Explain

```
Role: you assist the Analytics Architect at OmniConnect. Use case: Duplicate Measure Finder (AIU-OCN-04). Explain in plain words what this use case does for network build and operations, and list what it must never do.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OCN-017 Draft

```
Role: you assist the Analytics Architect at OmniConnect. Use case: Duplicate Measure Finder (AIU-OCN-04). Using only the approved inputs below, draft the output for billing, collections and care for the network cost view. Mark anything you are unsure of.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OCN-018 Check

```
Role: you assist the Analytics Architect at OmniConnect. Use case: Duplicate Measure Finder (AIU-OCN-04). Check the draft below against subscriber protection, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OCN-019 Explain a result

```
Role: you assist the Analytics Architect at OmniConnect. Use case: Duplicate Measure Finder (AIU-OCN-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OCN-020 Escalate

```
Role: you assist the Analytics Architect at OmniConnect. Use case: Duplicate Measure Finder (AIU-OCN-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

## AIU-OCN-05 Quality Gate Watcher (Monitor)

Owner: Data Product Owner (OCN-R04). Finds refreshes that fail quality checks.

### PR-OCN-021 Explain

```
Role: you assist the Data Product Owner at OmniConnect. Use case: Quality Gate Watcher (AIU-OCN-05). Explain in plain words what this use case does for order-to-activate for subscribers, and list what it must never do.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OCN-022 Draft

```
Role: you assist the Data Product Owner at OmniConnect. Use case: Quality Gate Watcher (AIU-OCN-05). Using only the approved inputs below, draft the output for network build and operations for the churn model. Mark anything you are unsure of.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OCN-023 Check

```
Role: you assist the Data Product Owner at OmniConnect. Use case: Quality Gate Watcher (AIU-OCN-05). Check the draft below against subscriber protection, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OCN-024 Explain a result

```
Role: you assist the Data Product Owner at OmniConnect. Use case: Quality Gate Watcher (AIU-OCN-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OCN-025 Escalate

```
Role: you assist the Data Product Owner at OmniConnect. Use case: Quality Gate Watcher (AIU-OCN-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

## AIU-OCN-06 Lineage Gap Finder (Monitor)

Owner: Data Engineer (OCN-R05). Finds measures with no traceable source.

### PR-OCN-026 Explain

```
Role: you assist the Data Engineer at OmniConnect. Use case: Lineage Gap Finder (AIU-OCN-06). Explain in plain words what this use case does for billing, collections and care, and list what it must never do.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OCN-027 Draft

```
Role: you assist the Data Engineer at OmniConnect. Use case: Lineage Gap Finder (AIU-OCN-06). Using only the approved inputs below, draft the output for order-to-activate for subscribers for the subscriber value dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OCN-028 Check

```
Role: you assist the Data Engineer at OmniConnect. Use case: Lineage Gap Finder (AIU-OCN-06). Check the draft below against subscriber protection, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OCN-029 Explain a result

```
Role: you assist the Data Engineer at OmniConnect. Use case: Lineage Gap Finder (AIU-OCN-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OCN-030 Escalate

```
Role: you assist the Data Engineer at OmniConnect. Use case: Lineage Gap Finder (AIU-OCN-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

## AIU-OCN-07 Unused Dashboard Finder (Monitor)

Owner: Analytics Adoption Lead (OCN-R09). Finds dashboards no one has opened in 90 days.

### PR-OCN-031 Explain

```
Role: you assist the Analytics Adoption Lead at OmniConnect. Use case: Unused Dashboard Finder (AIU-OCN-07). Explain in plain words what this use case does for network build and operations, and list what it must never do.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OCN-032 Draft

```
Role: you assist the Analytics Adoption Lead at OmniConnect. Use case: Unused Dashboard Finder (AIU-OCN-07). Using only the approved inputs below, draft the output for billing, collections and care for the network cost view. Mark anything you are unsure of.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OCN-033 Check

```
Role: you assist the Analytics Adoption Lead at OmniConnect. Use case: Unused Dashboard Finder (AIU-OCN-07). Check the draft below against subscriber protection, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OCN-034 Explain a result

```
Role: you assist the Analytics Adoption Lead at OmniConnect. Use case: Unused Dashboard Finder (AIU-OCN-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OCN-035 Escalate

```
Role: you assist the Analytics Adoption Lead at OmniConnect. Use case: Unused Dashboard Finder (AIU-OCN-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

## AIU-OCN-08 Anomaly Spotter (Monitor)

Owner: Measure Owner (OCN-R02). Finds unusual movement in a key measure.

### PR-OCN-036 Explain

```
Role: you assist the Measure Owner at OmniConnect. Use case: Anomaly Spotter (AIU-OCN-08). Explain in plain words what this use case does for order-to-activate for subscribers, and list what it must never do.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OCN-037 Draft

```
Role: you assist the Measure Owner at OmniConnect. Use case: Anomaly Spotter (AIU-OCN-08). Using only the approved inputs below, draft the output for network build and operations for the churn model. Mark anything you are unsure of.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OCN-038 Check

```
Role: you assist the Measure Owner at OmniConnect. Use case: Anomaly Spotter (AIU-OCN-08). Check the draft below against subscriber protection, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OCN-039 Explain a result

```
Role: you assist the Measure Owner at OmniConnect. Use case: Anomaly Spotter (AIU-OCN-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OCN-040 Escalate

```
Role: you assist the Measure Owner at OmniConnect. Use case: Anomaly Spotter (AIU-OCN-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

## AIU-OCN-09 Model Drift Watcher (Monitor)

Owner: Data Scientist (OCN-R08). Finds models whose accuracy has dropped.

### PR-OCN-041 Explain

```
Role: you assist the Data Scientist at OmniConnect. Use case: Model Drift Watcher (AIU-OCN-09). Explain in plain words what this use case does for billing, collections and care, and list what it must never do.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OCN-042 Draft

```
Role: you assist the Data Scientist at OmniConnect. Use case: Model Drift Watcher (AIU-OCN-09). Using only the approved inputs below, draft the output for order-to-activate for subscribers for the subscriber value dashboard. Mark anything you are unsure of.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OCN-043 Check

```
Role: you assist the Data Scientist at OmniConnect. Use case: Model Drift Watcher (AIU-OCN-09). Check the draft below against subscriber protection, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OCN-044 Explain a result

```
Role: you assist the Data Scientist at OmniConnect. Use case: Model Drift Watcher (AIU-OCN-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OCN-045 Escalate

```
Role: you assist the Data Scientist at OmniConnect. Use case: Model Drift Watcher (AIU-OCN-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

## AIU-OCN-10 Pipeline Code Drafter (Draft)

Owner: Data Engineer (OCN-R05). Drafts pipeline code from a description.

### PR-OCN-046 Explain

```
Role: you assist the Data Engineer at OmniConnect. Use case: Pipeline Code Drafter (AIU-OCN-10). Explain in plain words what this use case does for network build and operations, and list what it must never do.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OCN-047 Draft

```
Role: you assist the Data Engineer at OmniConnect. Use case: Pipeline Code Drafter (AIU-OCN-10). Using only the approved inputs below, draft the output for billing, collections and care for the network cost view. Mark anything you are unsure of.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OCN-048 Check

```
Role: you assist the Data Engineer at OmniConnect. Use case: Pipeline Code Drafter (AIU-OCN-10). Check the draft below against subscriber protection, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OCN-049 Explain a result

```
Role: you assist the Data Engineer at OmniConnect. Use case: Pipeline Code Drafter (AIU-OCN-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OCN-050 Escalate

```
Role: you assist the Data Engineer at OmniConnect. Use case: Pipeline Code Drafter (AIU-OCN-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

## AIU-OCN-11 Access Excess Finder (Monitor)

Owner: Analytics Controls Analyst (OCN-R10). Finds users seeing data beyond their role.

### PR-OCN-051 Explain

```
Role: you assist the Analytics Controls Analyst at OmniConnect. Use case: Access Excess Finder (AIU-OCN-11). Explain in plain words what this use case does for order-to-activate for subscribers, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OCN-052 Draft

```
Role: you assist the Analytics Controls Analyst at OmniConnect. Use case: Access Excess Finder (AIU-OCN-11). Using only the approved inputs below, draft the output for network build and operations for the churn model. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OCN-053 Check

```
Role: you assist the Analytics Controls Analyst at OmniConnect. Use case: Access Excess Finder (AIU-OCN-11). Check the draft below against subscriber protection, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OCN-054 Explain a result

```
Role: you assist the Analytics Controls Analyst at OmniConnect. Use case: Access Excess Finder (AIU-OCN-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OCN-055 Escalate

```
Role: you assist the Analytics Controls Analyst at OmniConnect. Use case: Access Excess Finder (AIU-OCN-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

## AIU-OCN-12 Model Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OCN-A04). Checks whether predictions are worse for some customer groups or regions.

### PR-OCN-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Model Fairness Auditor (AIU-OCN-12). Explain in plain words what this use case does for billing, collections and care, and list what it must never do.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCN-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Model Fairness Auditor (AIU-OCN-12). Using only the approved inputs below, draft the output for order-to-activate for subscribers for the subscriber value dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCN-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Model Fairness Auditor (AIU-OCN-12). Check the draft below against subscriber protection, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCN-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Model Fairness Auditor (AIU-OCN-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCN-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Model Fairness Auditor (AIU-OCN-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
