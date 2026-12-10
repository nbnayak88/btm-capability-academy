# OmniDaily AI prompt library (BTM10)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-ODG-01 Ask-the-Data Assistant (Draft)

Owner: AI Insight Assistant Owner (ODG-A01). Answers plain-language questions with a chart from governed data.

### PR-ODG-001 Explain

```
Role: you assist the AI Insight Assistant Owner at OmniDaily. Use case: Ask-the-Data Assistant (AIU-ODG-01). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-ODG-002 Draft

```
Role: you assist the AI Insight Assistant Owner at OmniDaily. Use case: Ask-the-Data Assistant (AIU-ODG-01). Using only the approved inputs below, draft the output for quality, recall and food safety for the customer profit view. Mark anything you are unsure of.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-ODG-003 Check

```
Role: you assist the AI Insight Assistant Owner at OmniDaily. Use case: Ask-the-Data Assistant (AIU-ODG-01). Check the draft below against retailer data agreements, food safety records and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-ODG-004 Explain a result

```
Role: you assist the AI Insight Assistant Owner at OmniDaily. Use case: Ask-the-Data Assistant (AIU-ODG-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-ODG-005 Escalate

```
Role: you assist the AI Insight Assistant Owner at OmniDaily. Use case: Ask-the-Data Assistant (AIU-ODG-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

## AIU-ODG-02 Forecast Suggester (Recommend)

Owner: AI Forecast Reviewer (ODG-A02). Suggests a forecast with a range.

### PR-ODG-006 Explain

```
Role: you assist the AI Forecast Reviewer at OmniDaily. Use case: Forecast Suggester (AIU-ODG-02). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-ODG-007 Draft

```
Role: you assist the AI Forecast Reviewer at OmniDaily. Use case: Forecast Suggester (AIU-ODG-02). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for the demand forecast model. Mark anything you are unsure of.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-ODG-008 Check

```
Role: you assist the AI Forecast Reviewer at OmniDaily. Use case: Forecast Suggester (AIU-ODG-02). Check the draft below against retailer data agreements, food safety records and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-ODG-009 Explain a result

```
Role: you assist the AI Forecast Reviewer at OmniDaily. Use case: Forecast Suggester (AIU-ODG-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-ODG-010 Escalate

```
Role: you assist the AI Forecast Reviewer at OmniDaily. Use case: Forecast Suggester (AIU-ODG-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

## AIU-ODG-03 Change Explainer (Draft)

Owner: AI Data Narrative Steward (ODG-A03). Explains in plain words why a measure moved.

### PR-ODG-011 Explain

```
Role: you assist the AI Data Narrative Steward at OmniDaily. Use case: Change Explainer (AIU-ODG-03). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-ODG-012 Draft

```
Role: you assist the AI Data Narrative Steward at OmniDaily. Use case: Change Explainer (AIU-ODG-03). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for the promotion return dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-ODG-013 Check

```
Role: you assist the AI Data Narrative Steward at OmniDaily. Use case: Change Explainer (AIU-ODG-03). Check the draft below against retailer data agreements, food safety records and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-ODG-014 Explain a result

```
Role: you assist the AI Data Narrative Steward at OmniDaily. Use case: Change Explainer (AIU-ODG-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-ODG-015 Escalate

```
Role: you assist the AI Data Narrative Steward at OmniDaily. Use case: Change Explainer (AIU-ODG-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

## AIU-ODG-04 Duplicate Measure Finder (Monitor)

Owner: Analytics Architect (ODG-R03). Finds measures with the same name but different logic.

### PR-ODG-016 Explain

```
Role: you assist the Analytics Architect at OmniDaily. Use case: Duplicate Measure Finder (AIU-ODG-04). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-ODG-017 Draft

```
Role: you assist the Analytics Architect at OmniDaily. Use case: Duplicate Measure Finder (AIU-ODG-04). Using only the approved inputs below, draft the output for quality, recall and food safety for the customer profit view. Mark anything you are unsure of.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-ODG-018 Check

```
Role: you assist the Analytics Architect at OmniDaily. Use case: Duplicate Measure Finder (AIU-ODG-04). Check the draft below against retailer data agreements, food safety records and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-ODG-019 Explain a result

```
Role: you assist the Analytics Architect at OmniDaily. Use case: Duplicate Measure Finder (AIU-ODG-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-ODG-020 Escalate

```
Role: you assist the Analytics Architect at OmniDaily. Use case: Duplicate Measure Finder (AIU-ODG-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

## AIU-ODG-05 Quality Gate Watcher (Monitor)

Owner: Data Product Owner (ODG-R04). Finds refreshes that fail quality checks.

### PR-ODG-021 Explain

```
Role: you assist the Data Product Owner at OmniDaily. Use case: Quality Gate Watcher (AIU-ODG-05). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-ODG-022 Draft

```
Role: you assist the Data Product Owner at OmniDaily. Use case: Quality Gate Watcher (AIU-ODG-05). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for the demand forecast model. Mark anything you are unsure of.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-ODG-023 Check

```
Role: you assist the Data Product Owner at OmniDaily. Use case: Quality Gate Watcher (AIU-ODG-05). Check the draft below against retailer data agreements, food safety records and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-ODG-024 Explain a result

```
Role: you assist the Data Product Owner at OmniDaily. Use case: Quality Gate Watcher (AIU-ODG-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-ODG-025 Escalate

```
Role: you assist the Data Product Owner at OmniDaily. Use case: Quality Gate Watcher (AIU-ODG-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

## AIU-ODG-06 Lineage Gap Finder (Monitor)

Owner: Data Engineer (ODG-R05). Finds measures with no traceable source.

### PR-ODG-026 Explain

```
Role: you assist the Data Engineer at OmniDaily. Use case: Lineage Gap Finder (AIU-ODG-06). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-ODG-027 Draft

```
Role: you assist the Data Engineer at OmniDaily. Use case: Lineage Gap Finder (AIU-ODG-06). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for the promotion return dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-ODG-028 Check

```
Role: you assist the Data Engineer at OmniDaily. Use case: Lineage Gap Finder (AIU-ODG-06). Check the draft below against retailer data agreements, food safety records and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-ODG-029 Explain a result

```
Role: you assist the Data Engineer at OmniDaily. Use case: Lineage Gap Finder (AIU-ODG-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-ODG-030 Escalate

```
Role: you assist the Data Engineer at OmniDaily. Use case: Lineage Gap Finder (AIU-ODG-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

## AIU-ODG-07 Unused Dashboard Finder (Monitor)

Owner: Analytics Adoption Lead (ODG-R09). Finds dashboards no one has opened in 90 days.

### PR-ODG-031 Explain

```
Role: you assist the Analytics Adoption Lead at OmniDaily. Use case: Unused Dashboard Finder (AIU-ODG-07). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-ODG-032 Draft

```
Role: you assist the Analytics Adoption Lead at OmniDaily. Use case: Unused Dashboard Finder (AIU-ODG-07). Using only the approved inputs below, draft the output for quality, recall and food safety for the customer profit view. Mark anything you are unsure of.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-ODG-033 Check

```
Role: you assist the Analytics Adoption Lead at OmniDaily. Use case: Unused Dashboard Finder (AIU-ODG-07). Check the draft below against retailer data agreements, food safety records and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-ODG-034 Explain a result

```
Role: you assist the Analytics Adoption Lead at OmniDaily. Use case: Unused Dashboard Finder (AIU-ODG-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-ODG-035 Escalate

```
Role: you assist the Analytics Adoption Lead at OmniDaily. Use case: Unused Dashboard Finder (AIU-ODG-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

## AIU-ODG-08 Anomaly Spotter (Monitor)

Owner: Measure Owner (ODG-R02). Finds unusual movement in a key measure.

### PR-ODG-036 Explain

```
Role: you assist the Measure Owner at OmniDaily. Use case: Anomaly Spotter (AIU-ODG-08). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-ODG-037 Draft

```
Role: you assist the Measure Owner at OmniDaily. Use case: Anomaly Spotter (AIU-ODG-08). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for the demand forecast model. Mark anything you are unsure of.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-ODG-038 Check

```
Role: you assist the Measure Owner at OmniDaily. Use case: Anomaly Spotter (AIU-ODG-08). Check the draft below against retailer data agreements, food safety records and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-ODG-039 Explain a result

```
Role: you assist the Measure Owner at OmniDaily. Use case: Anomaly Spotter (AIU-ODG-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-ODG-040 Escalate

```
Role: you assist the Measure Owner at OmniDaily. Use case: Anomaly Spotter (AIU-ODG-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

## AIU-ODG-09 Model Drift Watcher (Monitor)

Owner: Data Scientist (ODG-R08). Finds models whose accuracy has dropped.

### PR-ODG-041 Explain

```
Role: you assist the Data Scientist at OmniDaily. Use case: Model Drift Watcher (AIU-ODG-09). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-ODG-042 Draft

```
Role: you assist the Data Scientist at OmniDaily. Use case: Model Drift Watcher (AIU-ODG-09). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for the promotion return dashboard. Mark anything you are unsure of.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-ODG-043 Check

```
Role: you assist the Data Scientist at OmniDaily. Use case: Model Drift Watcher (AIU-ODG-09). Check the draft below against retailer data agreements, food safety records and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-ODG-044 Explain a result

```
Role: you assist the Data Scientist at OmniDaily. Use case: Model Drift Watcher (AIU-ODG-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-ODG-045 Escalate

```
Role: you assist the Data Scientist at OmniDaily. Use case: Model Drift Watcher (AIU-ODG-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

## AIU-ODG-10 Pipeline Code Drafter (Draft)

Owner: Data Engineer (ODG-R05). Drafts pipeline code from a description.

### PR-ODG-046 Explain

```
Role: you assist the Data Engineer at OmniDaily. Use case: Pipeline Code Drafter (AIU-ODG-10). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-ODG-047 Draft

```
Role: you assist the Data Engineer at OmniDaily. Use case: Pipeline Code Drafter (AIU-ODG-10). Using only the approved inputs below, draft the output for quality, recall and food safety for the customer profit view. Mark anything you are unsure of.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-ODG-048 Check

```
Role: you assist the Data Engineer at OmniDaily. Use case: Pipeline Code Drafter (AIU-ODG-10). Check the draft below against retailer data agreements, food safety records and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-ODG-049 Explain a result

```
Role: you assist the Data Engineer at OmniDaily. Use case: Pipeline Code Drafter (AIU-ODG-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-ODG-050 Escalate

```
Role: you assist the Data Engineer at OmniDaily. Use case: Pipeline Code Drafter (AIU-ODG-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

## AIU-ODG-11 Access Excess Finder (Monitor)

Owner: Analytics Controls Analyst (ODG-R10). Finds users seeing data beyond their role.

### PR-ODG-051 Explain

```
Role: you assist the Analytics Controls Analyst at OmniDaily. Use case: Access Excess Finder (AIU-ODG-11). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-ODG-052 Draft

```
Role: you assist the Analytics Controls Analyst at OmniDaily. Use case: Access Excess Finder (AIU-ODG-11). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for the demand forecast model. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-ODG-053 Check

```
Role: you assist the Analytics Controls Analyst at OmniDaily. Use case: Access Excess Finder (AIU-ODG-11). Check the draft below against retailer data agreements, food safety records and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-ODG-054 Explain a result

```
Role: you assist the Analytics Controls Analyst at OmniDaily. Use case: Access Excess Finder (AIU-ODG-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-ODG-055 Escalate

```
Role: you assist the Analytics Controls Analyst at OmniDaily. Use case: Access Excess Finder (AIU-ODG-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

## AIU-ODG-12 Model Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (ODG-A04). Checks whether predictions are worse for some customer groups or regions.

### PR-ODG-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Model Fairness Auditor (AIU-ODG-12). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Model Fairness Auditor (AIU-ODG-12). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for the promotion return dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Model Fairness Auditor (AIU-ODG-12). Check the draft below against retailer data agreements, food safety records and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Model Fairness Auditor (AIU-ODG-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Model Fairness Auditor (AIU-ODG-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
