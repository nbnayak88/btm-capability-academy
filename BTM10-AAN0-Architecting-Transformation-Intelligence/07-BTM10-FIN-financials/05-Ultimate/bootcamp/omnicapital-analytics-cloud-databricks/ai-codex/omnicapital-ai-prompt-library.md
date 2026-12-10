# OmniCapital AI prompt library (BTM10)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OCF-01 Ask-the-Data Assistant (Draft)

Owner: AI Insight Assistant Owner (OCF-A01). Answers plain-language questions with a chart from governed data.

### PR-OCF-001 Explain

```
Role: you assist the AI Insight Assistant Owner at OmniCapital. Use case: Ask-the-Data Assistant (AIU-OCF-01). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OCF-002 Draft

```
Role: you assist the AI Insight Assistant Owner at OmniCapital. Use case: Ask-the-Data Assistant (AIU-OCF-01). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the regulatory capital view. Mark anything you are unsure of.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OCF-003 Check

```
Role: you assist the AI Insight Assistant Owner at OmniCapital. Use case: Ask-the-Data Assistant (AIU-OCF-01). Check the draft below against regulatory reporting, model risk rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OCF-004 Explain a result

```
Role: you assist the AI Insight Assistant Owner at OmniCapital. Use case: Ask-the-Data Assistant (AIU-OCF-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OCF-005 Escalate

```
Role: you assist the AI Insight Assistant Owner at OmniCapital. Use case: Ask-the-Data Assistant (AIU-OCF-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

## AIU-OCF-02 Forecast Suggester (Recommend)

Owner: AI Forecast Reviewer (OCF-A02). Suggests a forecast with a range.

### PR-OCF-006 Explain

```
Role: you assist the AI Forecast Reviewer at OmniCapital. Use case: Forecast Suggester (AIU-OCF-02). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OCF-007 Draft

```
Role: you assist the AI Forecast Reviewer at OmniCapital. Use case: Forecast Suggester (AIU-OCF-02). Using only the approved inputs below, draft the output for lending and servicing operations for the credit risk model. Mark anything you are unsure of.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OCF-008 Check

```
Role: you assist the AI Forecast Reviewer at OmniCapital. Use case: Forecast Suggester (AIU-OCF-02). Check the draft below against regulatory reporting, model risk rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OCF-009 Explain a result

```
Role: you assist the AI Forecast Reviewer at OmniCapital. Use case: Forecast Suggester (AIU-OCF-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OCF-010 Escalate

```
Role: you assist the AI Forecast Reviewer at OmniCapital. Use case: Forecast Suggester (AIU-OCF-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

## AIU-OCF-03 Change Explainer (Draft)

Owner: AI Data Narrative Steward (OCF-A03). Explains in plain words why a measure moved.

### PR-OCF-011 Explain

```
Role: you assist the AI Data Narrative Steward at OmniCapital. Use case: Change Explainer (AIU-OCF-03). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OCF-012 Draft

```
Role: you assist the AI Data Narrative Steward at OmniCapital. Use case: Change Explainer (AIU-OCF-03). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the profitability dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OCF-013 Check

```
Role: you assist the AI Data Narrative Steward at OmniCapital. Use case: Change Explainer (AIU-OCF-03). Check the draft below against regulatory reporting, model risk rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OCF-014 Explain a result

```
Role: you assist the AI Data Narrative Steward at OmniCapital. Use case: Change Explainer (AIU-OCF-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OCF-015 Escalate

```
Role: you assist the AI Data Narrative Steward at OmniCapital. Use case: Change Explainer (AIU-OCF-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

## AIU-OCF-04 Duplicate Measure Finder (Monitor)

Owner: Analytics Architect (OCF-R03). Finds measures with the same name but different logic.

### PR-OCF-016 Explain

```
Role: you assist the Analytics Architect at OmniCapital. Use case: Duplicate Measure Finder (AIU-OCF-04). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OCF-017 Draft

```
Role: you assist the Analytics Architect at OmniCapital. Use case: Duplicate Measure Finder (AIU-OCF-04). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the regulatory capital view. Mark anything you are unsure of.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OCF-018 Check

```
Role: you assist the Analytics Architect at OmniCapital. Use case: Duplicate Measure Finder (AIU-OCF-04). Check the draft below against regulatory reporting, model risk rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OCF-019 Explain a result

```
Role: you assist the Analytics Architect at OmniCapital. Use case: Duplicate Measure Finder (AIU-OCF-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OCF-020 Escalate

```
Role: you assist the Analytics Architect at OmniCapital. Use case: Duplicate Measure Finder (AIU-OCF-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

## AIU-OCF-05 Quality Gate Watcher (Monitor)

Owner: Data Product Owner (OCF-R04). Finds refreshes that fail quality checks.

### PR-OCF-021 Explain

```
Role: you assist the Data Product Owner at OmniCapital. Use case: Quality Gate Watcher (AIU-OCF-05). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OCF-022 Draft

```
Role: you assist the Data Product Owner at OmniCapital. Use case: Quality Gate Watcher (AIU-OCF-05). Using only the approved inputs below, draft the output for lending and servicing operations for the credit risk model. Mark anything you are unsure of.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OCF-023 Check

```
Role: you assist the Data Product Owner at OmniCapital. Use case: Quality Gate Watcher (AIU-OCF-05). Check the draft below against regulatory reporting, model risk rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OCF-024 Explain a result

```
Role: you assist the Data Product Owner at OmniCapital. Use case: Quality Gate Watcher (AIU-OCF-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OCF-025 Escalate

```
Role: you assist the Data Product Owner at OmniCapital. Use case: Quality Gate Watcher (AIU-OCF-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

## AIU-OCF-06 Lineage Gap Finder (Monitor)

Owner: Data Engineer (OCF-R05). Finds measures with no traceable source.

### PR-OCF-026 Explain

```
Role: you assist the Data Engineer at OmniCapital. Use case: Lineage Gap Finder (AIU-OCF-06). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OCF-027 Draft

```
Role: you assist the Data Engineer at OmniCapital. Use case: Lineage Gap Finder (AIU-OCF-06). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the profitability dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OCF-028 Check

```
Role: you assist the Data Engineer at OmniCapital. Use case: Lineage Gap Finder (AIU-OCF-06). Check the draft below against regulatory reporting, model risk rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OCF-029 Explain a result

```
Role: you assist the Data Engineer at OmniCapital. Use case: Lineage Gap Finder (AIU-OCF-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OCF-030 Escalate

```
Role: you assist the Data Engineer at OmniCapital. Use case: Lineage Gap Finder (AIU-OCF-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

## AIU-OCF-07 Unused Dashboard Finder (Monitor)

Owner: Analytics Adoption Lead (OCF-R09). Finds dashboards no one has opened in 90 days.

### PR-OCF-031 Explain

```
Role: you assist the Analytics Adoption Lead at OmniCapital. Use case: Unused Dashboard Finder (AIU-OCF-07). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OCF-032 Draft

```
Role: you assist the Analytics Adoption Lead at OmniCapital. Use case: Unused Dashboard Finder (AIU-OCF-07). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the regulatory capital view. Mark anything you are unsure of.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OCF-033 Check

```
Role: you assist the Analytics Adoption Lead at OmniCapital. Use case: Unused Dashboard Finder (AIU-OCF-07). Check the draft below against regulatory reporting, model risk rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OCF-034 Explain a result

```
Role: you assist the Analytics Adoption Lead at OmniCapital. Use case: Unused Dashboard Finder (AIU-OCF-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OCF-035 Escalate

```
Role: you assist the Analytics Adoption Lead at OmniCapital. Use case: Unused Dashboard Finder (AIU-OCF-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

## AIU-OCF-08 Anomaly Spotter (Monitor)

Owner: Measure Owner (OCF-R02). Finds unusual movement in a key measure.

### PR-OCF-036 Explain

```
Role: you assist the Measure Owner at OmniCapital. Use case: Anomaly Spotter (AIU-OCF-08). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OCF-037 Draft

```
Role: you assist the Measure Owner at OmniCapital. Use case: Anomaly Spotter (AIU-OCF-08). Using only the approved inputs below, draft the output for lending and servicing operations for the credit risk model. Mark anything you are unsure of.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OCF-038 Check

```
Role: you assist the Measure Owner at OmniCapital. Use case: Anomaly Spotter (AIU-OCF-08). Check the draft below against regulatory reporting, model risk rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OCF-039 Explain a result

```
Role: you assist the Measure Owner at OmniCapital. Use case: Anomaly Spotter (AIU-OCF-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OCF-040 Escalate

```
Role: you assist the Measure Owner at OmniCapital. Use case: Anomaly Spotter (AIU-OCF-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

## AIU-OCF-09 Model Drift Watcher (Monitor)

Owner: Data Scientist (OCF-R08). Finds models whose accuracy has dropped.

### PR-OCF-041 Explain

```
Role: you assist the Data Scientist at OmniCapital. Use case: Model Drift Watcher (AIU-OCF-09). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OCF-042 Draft

```
Role: you assist the Data Scientist at OmniCapital. Use case: Model Drift Watcher (AIU-OCF-09). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the profitability dashboard. Mark anything you are unsure of.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OCF-043 Check

```
Role: you assist the Data Scientist at OmniCapital. Use case: Model Drift Watcher (AIU-OCF-09). Check the draft below against regulatory reporting, model risk rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OCF-044 Explain a result

```
Role: you assist the Data Scientist at OmniCapital. Use case: Model Drift Watcher (AIU-OCF-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OCF-045 Escalate

```
Role: you assist the Data Scientist at OmniCapital. Use case: Model Drift Watcher (AIU-OCF-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

## AIU-OCF-10 Pipeline Code Drafter (Draft)

Owner: Data Engineer (OCF-R05). Drafts pipeline code from a description.

### PR-OCF-046 Explain

```
Role: you assist the Data Engineer at OmniCapital. Use case: Pipeline Code Drafter (AIU-OCF-10). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OCF-047 Draft

```
Role: you assist the Data Engineer at OmniCapital. Use case: Pipeline Code Drafter (AIU-OCF-10). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the regulatory capital view. Mark anything you are unsure of.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OCF-048 Check

```
Role: you assist the Data Engineer at OmniCapital. Use case: Pipeline Code Drafter (AIU-OCF-10). Check the draft below against regulatory reporting, model risk rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OCF-049 Explain a result

```
Role: you assist the Data Engineer at OmniCapital. Use case: Pipeline Code Drafter (AIU-OCF-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OCF-050 Escalate

```
Role: you assist the Data Engineer at OmniCapital. Use case: Pipeline Code Drafter (AIU-OCF-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

## AIU-OCF-11 Access Excess Finder (Monitor)

Owner: Analytics Controls Analyst (OCF-R10). Finds users seeing data beyond their role.

### PR-OCF-051 Explain

```
Role: you assist the Analytics Controls Analyst at OmniCapital. Use case: Access Excess Finder (AIU-OCF-11). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OCF-052 Draft

```
Role: you assist the Analytics Controls Analyst at OmniCapital. Use case: Access Excess Finder (AIU-OCF-11). Using only the approved inputs below, draft the output for lending and servicing operations for the credit risk model. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OCF-053 Check

```
Role: you assist the Analytics Controls Analyst at OmniCapital. Use case: Access Excess Finder (AIU-OCF-11). Check the draft below against regulatory reporting, model risk rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OCF-054 Explain a result

```
Role: you assist the Analytics Controls Analyst at OmniCapital. Use case: Access Excess Finder (AIU-OCF-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OCF-055 Escalate

```
Role: you assist the Analytics Controls Analyst at OmniCapital. Use case: Access Excess Finder (AIU-OCF-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

## AIU-OCF-12 Model Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OCF-A04). Checks whether predictions are worse for some customer groups or regions.

### PR-OCF-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Model Fairness Auditor (AIU-OCF-12). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Model Fairness Auditor (AIU-OCF-12). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the profitability dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Model Fairness Auditor (AIU-OCF-12). Check the draft below against regulatory reporting, model risk rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Model Fairness Auditor (AIU-OCF-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Model Fairness Auditor (AIU-OCF-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
