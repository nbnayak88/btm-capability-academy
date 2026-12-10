# OmniGrid AI prompt library (BTM10)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OGU-01 Ask-the-Data Assistant (Draft)

Owner: AI Insight Assistant Owner (OGU-A01). Answers plain-language questions with a chart from governed data.

### PR-OGU-001 Explain

```
Role: you assist the AI Insight Assistant Owner at OmniGrid. Use case: Ask-the-Data Assistant (AIU-OGU-01). Explain in plain words what this use case does for work and asset management, and list what it must never do.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OGU-002 Draft

```
Role: you assist the AI Insight Assistant Owner at OmniGrid. Use case: Ask-the-Data Assistant (AIU-OGU-01). Using only the approved inputs below, draft the output for capital programme delivery for the rate base view. Mark anything you are unsure of.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OGU-003 Check

```
Role: you assist the AI Insight Assistant Owner at OmniGrid. Use case: Ask-the-Data Assistant (AIU-OGU-01). Check the draft below against regulator reporting, customer data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OGU-004 Explain a result

```
Role: you assist the AI Insight Assistant Owner at OmniGrid. Use case: Ask-the-Data Assistant (AIU-OGU-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OGU-005 Escalate

```
Role: you assist the AI Insight Assistant Owner at OmniGrid. Use case: Ask-the-Data Assistant (AIU-OGU-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

## AIU-OGU-02 Forecast Suggester (Recommend)

Owner: AI Forecast Reviewer (OGU-A02). Suggests a forecast with a range.

### PR-OGU-006 Explain

```
Role: you assist the AI Forecast Reviewer at OmniGrid. Use case: Forecast Suggester (AIU-OGU-02). Explain in plain words what this use case does for meter-to-cash, and list what it must never do.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OGU-007 Draft

```
Role: you assist the AI Forecast Reviewer at OmniGrid. Use case: Forecast Suggester (AIU-OGU-02). Using only the approved inputs below, draft the output for work and asset management for the load forecast model. Mark anything you are unsure of.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OGU-008 Check

```
Role: you assist the AI Forecast Reviewer at OmniGrid. Use case: Forecast Suggester (AIU-OGU-02). Check the draft below against regulator reporting, customer data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OGU-009 Explain a result

```
Role: you assist the AI Forecast Reviewer at OmniGrid. Use case: Forecast Suggester (AIU-OGU-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OGU-010 Escalate

```
Role: you assist the AI Forecast Reviewer at OmniGrid. Use case: Forecast Suggester (AIU-OGU-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

## AIU-OGU-03 Change Explainer (Draft)

Owner: AI Data Narrative Steward (OGU-A03). Explains in plain words why a measure moved.

### PR-OGU-011 Explain

```
Role: you assist the AI Data Narrative Steward at OmniGrid. Use case: Change Explainer (AIU-OGU-03). Explain in plain words what this use case does for capital programme delivery, and list what it must never do.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OGU-012 Draft

```
Role: you assist the AI Data Narrative Steward at OmniGrid. Use case: Change Explainer (AIU-OGU-03). Using only the approved inputs below, draft the output for meter-to-cash for the outage performance dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OGU-013 Check

```
Role: you assist the AI Data Narrative Steward at OmniGrid. Use case: Change Explainer (AIU-OGU-03). Check the draft below against regulator reporting, customer data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OGU-014 Explain a result

```
Role: you assist the AI Data Narrative Steward at OmniGrid. Use case: Change Explainer (AIU-OGU-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OGU-015 Escalate

```
Role: you assist the AI Data Narrative Steward at OmniGrid. Use case: Change Explainer (AIU-OGU-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

## AIU-OGU-04 Duplicate Measure Finder (Monitor)

Owner: Analytics Architect (OGU-R03). Finds measures with the same name but different logic.

### PR-OGU-016 Explain

```
Role: you assist the Analytics Architect at OmniGrid. Use case: Duplicate Measure Finder (AIU-OGU-04). Explain in plain words what this use case does for work and asset management, and list what it must never do.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OGU-017 Draft

```
Role: you assist the Analytics Architect at OmniGrid. Use case: Duplicate Measure Finder (AIU-OGU-04). Using only the approved inputs below, draft the output for capital programme delivery for the rate base view. Mark anything you are unsure of.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OGU-018 Check

```
Role: you assist the Analytics Architect at OmniGrid. Use case: Duplicate Measure Finder (AIU-OGU-04). Check the draft below against regulator reporting, customer data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OGU-019 Explain a result

```
Role: you assist the Analytics Architect at OmniGrid. Use case: Duplicate Measure Finder (AIU-OGU-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OGU-020 Escalate

```
Role: you assist the Analytics Architect at OmniGrid. Use case: Duplicate Measure Finder (AIU-OGU-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

## AIU-OGU-05 Quality Gate Watcher (Monitor)

Owner: Data Product Owner (OGU-R04). Finds refreshes that fail quality checks.

### PR-OGU-021 Explain

```
Role: you assist the Data Product Owner at OmniGrid. Use case: Quality Gate Watcher (AIU-OGU-05). Explain in plain words what this use case does for meter-to-cash, and list what it must never do.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OGU-022 Draft

```
Role: you assist the Data Product Owner at OmniGrid. Use case: Quality Gate Watcher (AIU-OGU-05). Using only the approved inputs below, draft the output for work and asset management for the load forecast model. Mark anything you are unsure of.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OGU-023 Check

```
Role: you assist the Data Product Owner at OmniGrid. Use case: Quality Gate Watcher (AIU-OGU-05). Check the draft below against regulator reporting, customer data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OGU-024 Explain a result

```
Role: you assist the Data Product Owner at OmniGrid. Use case: Quality Gate Watcher (AIU-OGU-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OGU-025 Escalate

```
Role: you assist the Data Product Owner at OmniGrid. Use case: Quality Gate Watcher (AIU-OGU-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

## AIU-OGU-06 Lineage Gap Finder (Monitor)

Owner: Data Engineer (OGU-R05). Finds measures with no traceable source.

### PR-OGU-026 Explain

```
Role: you assist the Data Engineer at OmniGrid. Use case: Lineage Gap Finder (AIU-OGU-06). Explain in plain words what this use case does for capital programme delivery, and list what it must never do.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OGU-027 Draft

```
Role: you assist the Data Engineer at OmniGrid. Use case: Lineage Gap Finder (AIU-OGU-06). Using only the approved inputs below, draft the output for meter-to-cash for the outage performance dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OGU-028 Check

```
Role: you assist the Data Engineer at OmniGrid. Use case: Lineage Gap Finder (AIU-OGU-06). Check the draft below against regulator reporting, customer data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OGU-029 Explain a result

```
Role: you assist the Data Engineer at OmniGrid. Use case: Lineage Gap Finder (AIU-OGU-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OGU-030 Escalate

```
Role: you assist the Data Engineer at OmniGrid. Use case: Lineage Gap Finder (AIU-OGU-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

## AIU-OGU-07 Unused Dashboard Finder (Monitor)

Owner: Analytics Adoption Lead (OGU-R09). Finds dashboards no one has opened in 90 days.

### PR-OGU-031 Explain

```
Role: you assist the Analytics Adoption Lead at OmniGrid. Use case: Unused Dashboard Finder (AIU-OGU-07). Explain in plain words what this use case does for work and asset management, and list what it must never do.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OGU-032 Draft

```
Role: you assist the Analytics Adoption Lead at OmniGrid. Use case: Unused Dashboard Finder (AIU-OGU-07). Using only the approved inputs below, draft the output for capital programme delivery for the rate base view. Mark anything you are unsure of.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OGU-033 Check

```
Role: you assist the Analytics Adoption Lead at OmniGrid. Use case: Unused Dashboard Finder (AIU-OGU-07). Check the draft below against regulator reporting, customer data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OGU-034 Explain a result

```
Role: you assist the Analytics Adoption Lead at OmniGrid. Use case: Unused Dashboard Finder (AIU-OGU-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OGU-035 Escalate

```
Role: you assist the Analytics Adoption Lead at OmniGrid. Use case: Unused Dashboard Finder (AIU-OGU-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

## AIU-OGU-08 Anomaly Spotter (Monitor)

Owner: Measure Owner (OGU-R02). Finds unusual movement in a key measure.

### PR-OGU-036 Explain

```
Role: you assist the Measure Owner at OmniGrid. Use case: Anomaly Spotter (AIU-OGU-08). Explain in plain words what this use case does for meter-to-cash, and list what it must never do.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OGU-037 Draft

```
Role: you assist the Measure Owner at OmniGrid. Use case: Anomaly Spotter (AIU-OGU-08). Using only the approved inputs below, draft the output for work and asset management for the load forecast model. Mark anything you are unsure of.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OGU-038 Check

```
Role: you assist the Measure Owner at OmniGrid. Use case: Anomaly Spotter (AIU-OGU-08). Check the draft below against regulator reporting, customer data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OGU-039 Explain a result

```
Role: you assist the Measure Owner at OmniGrid. Use case: Anomaly Spotter (AIU-OGU-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OGU-040 Escalate

```
Role: you assist the Measure Owner at OmniGrid. Use case: Anomaly Spotter (AIU-OGU-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

## AIU-OGU-09 Model Drift Watcher (Monitor)

Owner: Data Scientist (OGU-R08). Finds models whose accuracy has dropped.

### PR-OGU-041 Explain

```
Role: you assist the Data Scientist at OmniGrid. Use case: Model Drift Watcher (AIU-OGU-09). Explain in plain words what this use case does for capital programme delivery, and list what it must never do.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OGU-042 Draft

```
Role: you assist the Data Scientist at OmniGrid. Use case: Model Drift Watcher (AIU-OGU-09). Using only the approved inputs below, draft the output for meter-to-cash for the outage performance dashboard. Mark anything you are unsure of.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OGU-043 Check

```
Role: you assist the Data Scientist at OmniGrid. Use case: Model Drift Watcher (AIU-OGU-09). Check the draft below against regulator reporting, customer data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OGU-044 Explain a result

```
Role: you assist the Data Scientist at OmniGrid. Use case: Model Drift Watcher (AIU-OGU-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OGU-045 Escalate

```
Role: you assist the Data Scientist at OmniGrid. Use case: Model Drift Watcher (AIU-OGU-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

## AIU-OGU-10 Pipeline Code Drafter (Draft)

Owner: Data Engineer (OGU-R05). Drafts pipeline code from a description.

### PR-OGU-046 Explain

```
Role: you assist the Data Engineer at OmniGrid. Use case: Pipeline Code Drafter (AIU-OGU-10). Explain in plain words what this use case does for work and asset management, and list what it must never do.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OGU-047 Draft

```
Role: you assist the Data Engineer at OmniGrid. Use case: Pipeline Code Drafter (AIU-OGU-10). Using only the approved inputs below, draft the output for capital programme delivery for the rate base view. Mark anything you are unsure of.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OGU-048 Check

```
Role: you assist the Data Engineer at OmniGrid. Use case: Pipeline Code Drafter (AIU-OGU-10). Check the draft below against regulator reporting, customer data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OGU-049 Explain a result

```
Role: you assist the Data Engineer at OmniGrid. Use case: Pipeline Code Drafter (AIU-OGU-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OGU-050 Escalate

```
Role: you assist the Data Engineer at OmniGrid. Use case: Pipeline Code Drafter (AIU-OGU-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

## AIU-OGU-11 Access Excess Finder (Monitor)

Owner: Analytics Controls Analyst (OGU-R10). Finds users seeing data beyond their role.

### PR-OGU-051 Explain

```
Role: you assist the Analytics Controls Analyst at OmniGrid. Use case: Access Excess Finder (AIU-OGU-11). Explain in plain words what this use case does for meter-to-cash, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OGU-052 Draft

```
Role: you assist the Analytics Controls Analyst at OmniGrid. Use case: Access Excess Finder (AIU-OGU-11). Using only the approved inputs below, draft the output for work and asset management for the load forecast model. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OGU-053 Check

```
Role: you assist the Analytics Controls Analyst at OmniGrid. Use case: Access Excess Finder (AIU-OGU-11). Check the draft below against regulator reporting, customer data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OGU-054 Explain a result

```
Role: you assist the Analytics Controls Analyst at OmniGrid. Use case: Access Excess Finder (AIU-OGU-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OGU-055 Escalate

```
Role: you assist the Analytics Controls Analyst at OmniGrid. Use case: Access Excess Finder (AIU-OGU-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

## AIU-OGU-12 Model Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OGU-A04). Checks whether predictions are worse for some customer groups or regions.

### PR-OGU-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniGrid. Use case: Model Fairness Auditor (AIU-OGU-12). Explain in plain words what this use case does for capital programme delivery, and list what it must never do.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OGU-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniGrid. Use case: Model Fairness Auditor (AIU-OGU-12). Using only the approved inputs below, draft the output for meter-to-cash for the outage performance dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OGU-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniGrid. Use case: Model Fairness Auditor (AIU-OGU-12). Check the draft below against regulator reporting, customer data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OGU-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniGrid. Use case: Model Fairness Auditor (AIU-OGU-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OGU-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniGrid. Use case: Model Fairness Auditor (AIU-OGU-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
