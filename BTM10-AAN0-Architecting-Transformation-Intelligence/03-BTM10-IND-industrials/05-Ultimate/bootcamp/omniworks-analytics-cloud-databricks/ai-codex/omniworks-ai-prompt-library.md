# OmniWorks AI prompt library (BTM10)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OW-01 Ask-the-Data Assistant (Draft)

Owner: AI Insight Assistant Owner (OW-A01). Answers plain-language questions with a chart from governed data.

### PR-OW-001 Explain

```
Role: you assist the AI Insight Assistant Owner at OmniWorks. Use case: Ask-the-Data Assistant (AIU-OW-01). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OW-002 Draft

```
Role: you assist the AI Insight Assistant Owner at OmniWorks. Use case: Ask-the-Data Assistant (AIU-OW-01). Using only the approved inputs below, draft the output for field service and spare parts for the service demand model. Mark anything you are unsure of.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OW-003 Check

```
Role: you assist the AI Insight Assistant Owner at OmniWorks. Use case: Ask-the-Data Assistant (AIU-OW-01). Check the draft below against contract accounting, export data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OW-004 Explain a result

```
Role: you assist the AI Insight Assistant Owner at OmniWorks. Use case: Ask-the-Data Assistant (AIU-OW-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OW-005 Escalate

```
Role: you assist the AI Insight Assistant Owner at OmniWorks. Use case: Ask-the-Data Assistant (AIU-OW-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

## AIU-OW-02 Forecast Suggester (Recommend)

Owner: AI Forecast Reviewer (OW-A02). Suggests a forecast with a range.

### PR-OW-006 Explain

```
Role: you assist the AI Forecast Reviewer at OmniWorks. Use case: Forecast Suggester (AIU-OW-02). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OW-007 Draft

```
Role: you assist the AI Forecast Reviewer at OmniWorks. Use case: Forecast Suggester (AIU-OW-02). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for the project margin view. Mark anything you are unsure of.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OW-008 Check

```
Role: you assist the AI Forecast Reviewer at OmniWorks. Use case: Forecast Suggester (AIU-OW-02). Check the draft below against contract accounting, export data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OW-009 Explain a result

```
Role: you assist the AI Forecast Reviewer at OmniWorks. Use case: Forecast Suggester (AIU-OW-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OW-010 Escalate

```
Role: you assist the AI Forecast Reviewer at OmniWorks. Use case: Forecast Suggester (AIU-OW-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

## AIU-OW-03 Change Explainer (Draft)

Owner: AI Data Narrative Steward (OW-A03). Explains in plain words why a measure moved.

### PR-OW-011 Explain

```
Role: you assist the AI Data Narrative Steward at OmniWorks. Use case: Change Explainer (AIU-OW-03). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OW-012 Draft

```
Role: you assist the AI Data Narrative Steward at OmniWorks. Use case: Change Explainer (AIU-OW-03). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for the order backlog dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OW-013 Check

```
Role: you assist the AI Data Narrative Steward at OmniWorks. Use case: Change Explainer (AIU-OW-03). Check the draft below against contract accounting, export data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OW-014 Explain a result

```
Role: you assist the AI Data Narrative Steward at OmniWorks. Use case: Change Explainer (AIU-OW-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OW-015 Escalate

```
Role: you assist the AI Data Narrative Steward at OmniWorks. Use case: Change Explainer (AIU-OW-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

## AIU-OW-04 Duplicate Measure Finder (Monitor)

Owner: Analytics Architect (OW-R03). Finds measures with the same name but different logic.

### PR-OW-016 Explain

```
Role: you assist the Analytics Architect at OmniWorks. Use case: Duplicate Measure Finder (AIU-OW-04). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OW-017 Draft

```
Role: you assist the Analytics Architect at OmniWorks. Use case: Duplicate Measure Finder (AIU-OW-04). Using only the approved inputs below, draft the output for field service and spare parts for the service demand model. Mark anything you are unsure of.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OW-018 Check

```
Role: you assist the Analytics Architect at OmniWorks. Use case: Duplicate Measure Finder (AIU-OW-04). Check the draft below against contract accounting, export data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OW-019 Explain a result

```
Role: you assist the Analytics Architect at OmniWorks. Use case: Duplicate Measure Finder (AIU-OW-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OW-020 Escalate

```
Role: you assist the Analytics Architect at OmniWorks. Use case: Duplicate Measure Finder (AIU-OW-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

## AIU-OW-05 Quality Gate Watcher (Monitor)

Owner: Data Product Owner (OW-R04). Finds refreshes that fail quality checks.

### PR-OW-021 Explain

```
Role: you assist the Data Product Owner at OmniWorks. Use case: Quality Gate Watcher (AIU-OW-05). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OW-022 Draft

```
Role: you assist the Data Product Owner at OmniWorks. Use case: Quality Gate Watcher (AIU-OW-05). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for the project margin view. Mark anything you are unsure of.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OW-023 Check

```
Role: you assist the Data Product Owner at OmniWorks. Use case: Quality Gate Watcher (AIU-OW-05). Check the draft below against contract accounting, export data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OW-024 Explain a result

```
Role: you assist the Data Product Owner at OmniWorks. Use case: Quality Gate Watcher (AIU-OW-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OW-025 Escalate

```
Role: you assist the Data Product Owner at OmniWorks. Use case: Quality Gate Watcher (AIU-OW-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

## AIU-OW-06 Lineage Gap Finder (Monitor)

Owner: Data Engineer (OW-R05). Finds measures with no traceable source.

### PR-OW-026 Explain

```
Role: you assist the Data Engineer at OmniWorks. Use case: Lineage Gap Finder (AIU-OW-06). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OW-027 Draft

```
Role: you assist the Data Engineer at OmniWorks. Use case: Lineage Gap Finder (AIU-OW-06). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for the order backlog dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OW-028 Check

```
Role: you assist the Data Engineer at OmniWorks. Use case: Lineage Gap Finder (AIU-OW-06). Check the draft below against contract accounting, export data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OW-029 Explain a result

```
Role: you assist the Data Engineer at OmniWorks. Use case: Lineage Gap Finder (AIU-OW-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OW-030 Escalate

```
Role: you assist the Data Engineer at OmniWorks. Use case: Lineage Gap Finder (AIU-OW-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

## AIU-OW-07 Unused Dashboard Finder (Monitor)

Owner: Analytics Adoption Lead (OW-R09). Finds dashboards no one has opened in 90 days.

### PR-OW-031 Explain

```
Role: you assist the Analytics Adoption Lead at OmniWorks. Use case: Unused Dashboard Finder (AIU-OW-07). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OW-032 Draft

```
Role: you assist the Analytics Adoption Lead at OmniWorks. Use case: Unused Dashboard Finder (AIU-OW-07). Using only the approved inputs below, draft the output for field service and spare parts for the service demand model. Mark anything you are unsure of.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OW-033 Check

```
Role: you assist the Analytics Adoption Lead at OmniWorks. Use case: Unused Dashboard Finder (AIU-OW-07). Check the draft below against contract accounting, export data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OW-034 Explain a result

```
Role: you assist the Analytics Adoption Lead at OmniWorks. Use case: Unused Dashboard Finder (AIU-OW-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OW-035 Escalate

```
Role: you assist the Analytics Adoption Lead at OmniWorks. Use case: Unused Dashboard Finder (AIU-OW-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

## AIU-OW-08 Anomaly Spotter (Monitor)

Owner: Measure Owner (OW-R02). Finds unusual movement in a key measure.

### PR-OW-036 Explain

```
Role: you assist the Measure Owner at OmniWorks. Use case: Anomaly Spotter (AIU-OW-08). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OW-037 Draft

```
Role: you assist the Measure Owner at OmniWorks. Use case: Anomaly Spotter (AIU-OW-08). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for the project margin view. Mark anything you are unsure of.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OW-038 Check

```
Role: you assist the Measure Owner at OmniWorks. Use case: Anomaly Spotter (AIU-OW-08). Check the draft below against contract accounting, export data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OW-039 Explain a result

```
Role: you assist the Measure Owner at OmniWorks. Use case: Anomaly Spotter (AIU-OW-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OW-040 Escalate

```
Role: you assist the Measure Owner at OmniWorks. Use case: Anomaly Spotter (AIU-OW-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

## AIU-OW-09 Model Drift Watcher (Monitor)

Owner: Data Scientist (OW-R08). Finds models whose accuracy has dropped.

### PR-OW-041 Explain

```
Role: you assist the Data Scientist at OmniWorks. Use case: Model Drift Watcher (AIU-OW-09). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OW-042 Draft

```
Role: you assist the Data Scientist at OmniWorks. Use case: Model Drift Watcher (AIU-OW-09). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for the order backlog dashboard. Mark anything you are unsure of.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OW-043 Check

```
Role: you assist the Data Scientist at OmniWorks. Use case: Model Drift Watcher (AIU-OW-09). Check the draft below against contract accounting, export data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OW-044 Explain a result

```
Role: you assist the Data Scientist at OmniWorks. Use case: Model Drift Watcher (AIU-OW-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OW-045 Escalate

```
Role: you assist the Data Scientist at OmniWorks. Use case: Model Drift Watcher (AIU-OW-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

## AIU-OW-10 Pipeline Code Drafter (Draft)

Owner: Data Engineer (OW-R05). Drafts pipeline code from a description.

### PR-OW-046 Explain

```
Role: you assist the Data Engineer at OmniWorks. Use case: Pipeline Code Drafter (AIU-OW-10). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OW-047 Draft

```
Role: you assist the Data Engineer at OmniWorks. Use case: Pipeline Code Drafter (AIU-OW-10). Using only the approved inputs below, draft the output for field service and spare parts for the service demand model. Mark anything you are unsure of.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OW-048 Check

```
Role: you assist the Data Engineer at OmniWorks. Use case: Pipeline Code Drafter (AIU-OW-10). Check the draft below against contract accounting, export data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OW-049 Explain a result

```
Role: you assist the Data Engineer at OmniWorks. Use case: Pipeline Code Drafter (AIU-OW-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OW-050 Escalate

```
Role: you assist the Data Engineer at OmniWorks. Use case: Pipeline Code Drafter (AIU-OW-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

## AIU-OW-11 Access Excess Finder (Monitor)

Owner: Analytics Controls Analyst (OW-R10). Finds users seeing data beyond their role.

### PR-OW-051 Explain

```
Role: you assist the Analytics Controls Analyst at OmniWorks. Use case: Access Excess Finder (AIU-OW-11). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OW-052 Draft

```
Role: you assist the Analytics Controls Analyst at OmniWorks. Use case: Access Excess Finder (AIU-OW-11). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for the project margin view. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OW-053 Check

```
Role: you assist the Analytics Controls Analyst at OmniWorks. Use case: Access Excess Finder (AIU-OW-11). Check the draft below against contract accounting, export data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OW-054 Explain a result

```
Role: you assist the Analytics Controls Analyst at OmniWorks. Use case: Access Excess Finder (AIU-OW-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OW-055 Escalate

```
Role: you assist the Analytics Controls Analyst at OmniWorks. Use case: Access Excess Finder (AIU-OW-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

## AIU-OW-12 Model Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OW-A04). Checks whether predictions are worse for some customer groups or regions.

### PR-OW-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Model Fairness Auditor (AIU-OW-12). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Model Fairness Auditor (AIU-OW-12). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for the order backlog dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Model Fairness Auditor (AIU-OW-12). Check the draft below against contract accounting, export data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Model Fairness Auditor (AIU-OW-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Model Fairness Auditor (AIU-OW-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
