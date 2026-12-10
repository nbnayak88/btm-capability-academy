# OmniSpace AI prompt library (BTM10)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OSP-01 Ask-the-Data Assistant (Draft)

Owner: AI Insight Assistant Owner (OSP-A01). Answers plain-language questions with a chart from governed data.

### PR-OSP-001 Explain

```
Role: you assist the AI Insight Assistant Owner at OmniSpace. Use case: Ask-the-Data Assistant (AIU-OSP-01). Explain in plain words what this use case does for development and construction delivery, and list what it must never do.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OSP-002 Draft

```
Role: you assist the AI Insight Assistant Owner at OmniSpace. Use case: Ask-the-Data Assistant (AIU-OSP-01). Using only the approved inputs below, draft the output for facilities and service management for the building energy view. Mark anything you are unsure of.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OSP-003 Check

```
Role: you assist the AI Insight Assistant Owner at OmniSpace. Use case: Ask-the-Data Assistant (AIU-OSP-01). Check the draft below against lease accounting, tenant data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OSP-004 Explain a result

```
Role: you assist the AI Insight Assistant Owner at OmniSpace. Use case: Ask-the-Data Assistant (AIU-OSP-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OSP-005 Escalate

```
Role: you assist the AI Insight Assistant Owner at OmniSpace. Use case: Ask-the-Data Assistant (AIU-OSP-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

## AIU-OSP-02 Forecast Suggester (Recommend)

Owner: AI Forecast Reviewer (OSP-A02). Suggests a forecast with a range.

### PR-OSP-006 Explain

```
Role: you assist the AI Forecast Reviewer at OmniSpace. Use case: Forecast Suggester (AIU-OSP-02). Explain in plain words what this use case does for lease-to-cash, and list what it must never do.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OSP-007 Draft

```
Role: you assist the AI Forecast Reviewer at OmniSpace. Use case: Forecast Suggester (AIU-OSP-02). Using only the approved inputs below, draft the output for development and construction delivery for the rent forecast model. Mark anything you are unsure of.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OSP-008 Check

```
Role: you assist the AI Forecast Reviewer at OmniSpace. Use case: Forecast Suggester (AIU-OSP-02). Check the draft below against lease accounting, tenant data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OSP-009 Explain a result

```
Role: you assist the AI Forecast Reviewer at OmniSpace. Use case: Forecast Suggester (AIU-OSP-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OSP-010 Escalate

```
Role: you assist the AI Forecast Reviewer at OmniSpace. Use case: Forecast Suggester (AIU-OSP-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

## AIU-OSP-03 Change Explainer (Draft)

Owner: AI Data Narrative Steward (OSP-A03). Explains in plain words why a measure moved.

### PR-OSP-011 Explain

```
Role: you assist the AI Data Narrative Steward at OmniSpace. Use case: Change Explainer (AIU-OSP-03). Explain in plain words what this use case does for facilities and service management, and list what it must never do.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OSP-012 Draft

```
Role: you assist the AI Data Narrative Steward at OmniSpace. Use case: Change Explainer (AIU-OSP-03). Using only the approved inputs below, draft the output for lease-to-cash for the occupancy dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OSP-013 Check

```
Role: you assist the AI Data Narrative Steward at OmniSpace. Use case: Change Explainer (AIU-OSP-03). Check the draft below against lease accounting, tenant data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OSP-014 Explain a result

```
Role: you assist the AI Data Narrative Steward at OmniSpace. Use case: Change Explainer (AIU-OSP-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OSP-015 Escalate

```
Role: you assist the AI Data Narrative Steward at OmniSpace. Use case: Change Explainer (AIU-OSP-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

## AIU-OSP-04 Duplicate Measure Finder (Monitor)

Owner: Analytics Architect (OSP-R03). Finds measures with the same name but different logic.

### PR-OSP-016 Explain

```
Role: you assist the Analytics Architect at OmniSpace. Use case: Duplicate Measure Finder (AIU-OSP-04). Explain in plain words what this use case does for development and construction delivery, and list what it must never do.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OSP-017 Draft

```
Role: you assist the Analytics Architect at OmniSpace. Use case: Duplicate Measure Finder (AIU-OSP-04). Using only the approved inputs below, draft the output for facilities and service management for the building energy view. Mark anything you are unsure of.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OSP-018 Check

```
Role: you assist the Analytics Architect at OmniSpace. Use case: Duplicate Measure Finder (AIU-OSP-04). Check the draft below against lease accounting, tenant data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OSP-019 Explain a result

```
Role: you assist the Analytics Architect at OmniSpace. Use case: Duplicate Measure Finder (AIU-OSP-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OSP-020 Escalate

```
Role: you assist the Analytics Architect at OmniSpace. Use case: Duplicate Measure Finder (AIU-OSP-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

## AIU-OSP-05 Quality Gate Watcher (Monitor)

Owner: Data Product Owner (OSP-R04). Finds refreshes that fail quality checks.

### PR-OSP-021 Explain

```
Role: you assist the Data Product Owner at OmniSpace. Use case: Quality Gate Watcher (AIU-OSP-05). Explain in plain words what this use case does for lease-to-cash, and list what it must never do.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OSP-022 Draft

```
Role: you assist the Data Product Owner at OmniSpace. Use case: Quality Gate Watcher (AIU-OSP-05). Using only the approved inputs below, draft the output for development and construction delivery for the rent forecast model. Mark anything you are unsure of.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OSP-023 Check

```
Role: you assist the Data Product Owner at OmniSpace. Use case: Quality Gate Watcher (AIU-OSP-05). Check the draft below against lease accounting, tenant data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OSP-024 Explain a result

```
Role: you assist the Data Product Owner at OmniSpace. Use case: Quality Gate Watcher (AIU-OSP-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OSP-025 Escalate

```
Role: you assist the Data Product Owner at OmniSpace. Use case: Quality Gate Watcher (AIU-OSP-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

## AIU-OSP-06 Lineage Gap Finder (Monitor)

Owner: Data Engineer (OSP-R05). Finds measures with no traceable source.

### PR-OSP-026 Explain

```
Role: you assist the Data Engineer at OmniSpace. Use case: Lineage Gap Finder (AIU-OSP-06). Explain in plain words what this use case does for facilities and service management, and list what it must never do.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OSP-027 Draft

```
Role: you assist the Data Engineer at OmniSpace. Use case: Lineage Gap Finder (AIU-OSP-06). Using only the approved inputs below, draft the output for lease-to-cash for the occupancy dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OSP-028 Check

```
Role: you assist the Data Engineer at OmniSpace. Use case: Lineage Gap Finder (AIU-OSP-06). Check the draft below against lease accounting, tenant data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OSP-029 Explain a result

```
Role: you assist the Data Engineer at OmniSpace. Use case: Lineage Gap Finder (AIU-OSP-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OSP-030 Escalate

```
Role: you assist the Data Engineer at OmniSpace. Use case: Lineage Gap Finder (AIU-OSP-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

## AIU-OSP-07 Unused Dashboard Finder (Monitor)

Owner: Analytics Adoption Lead (OSP-R09). Finds dashboards no one has opened in 90 days.

### PR-OSP-031 Explain

```
Role: you assist the Analytics Adoption Lead at OmniSpace. Use case: Unused Dashboard Finder (AIU-OSP-07). Explain in plain words what this use case does for development and construction delivery, and list what it must never do.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OSP-032 Draft

```
Role: you assist the Analytics Adoption Lead at OmniSpace. Use case: Unused Dashboard Finder (AIU-OSP-07). Using only the approved inputs below, draft the output for facilities and service management for the building energy view. Mark anything you are unsure of.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OSP-033 Check

```
Role: you assist the Analytics Adoption Lead at OmniSpace. Use case: Unused Dashboard Finder (AIU-OSP-07). Check the draft below against lease accounting, tenant data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OSP-034 Explain a result

```
Role: you assist the Analytics Adoption Lead at OmniSpace. Use case: Unused Dashboard Finder (AIU-OSP-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OSP-035 Escalate

```
Role: you assist the Analytics Adoption Lead at OmniSpace. Use case: Unused Dashboard Finder (AIU-OSP-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

## AIU-OSP-08 Anomaly Spotter (Monitor)

Owner: Measure Owner (OSP-R02). Finds unusual movement in a key measure.

### PR-OSP-036 Explain

```
Role: you assist the Measure Owner at OmniSpace. Use case: Anomaly Spotter (AIU-OSP-08). Explain in plain words what this use case does for lease-to-cash, and list what it must never do.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OSP-037 Draft

```
Role: you assist the Measure Owner at OmniSpace. Use case: Anomaly Spotter (AIU-OSP-08). Using only the approved inputs below, draft the output for development and construction delivery for the rent forecast model. Mark anything you are unsure of.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OSP-038 Check

```
Role: you assist the Measure Owner at OmniSpace. Use case: Anomaly Spotter (AIU-OSP-08). Check the draft below against lease accounting, tenant data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OSP-039 Explain a result

```
Role: you assist the Measure Owner at OmniSpace. Use case: Anomaly Spotter (AIU-OSP-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OSP-040 Escalate

```
Role: you assist the Measure Owner at OmniSpace. Use case: Anomaly Spotter (AIU-OSP-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

## AIU-OSP-09 Model Drift Watcher (Monitor)

Owner: Data Scientist (OSP-R08). Finds models whose accuracy has dropped.

### PR-OSP-041 Explain

```
Role: you assist the Data Scientist at OmniSpace. Use case: Model Drift Watcher (AIU-OSP-09). Explain in plain words what this use case does for facilities and service management, and list what it must never do.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OSP-042 Draft

```
Role: you assist the Data Scientist at OmniSpace. Use case: Model Drift Watcher (AIU-OSP-09). Using only the approved inputs below, draft the output for lease-to-cash for the occupancy dashboard. Mark anything you are unsure of.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OSP-043 Check

```
Role: you assist the Data Scientist at OmniSpace. Use case: Model Drift Watcher (AIU-OSP-09). Check the draft below against lease accounting, tenant data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OSP-044 Explain a result

```
Role: you assist the Data Scientist at OmniSpace. Use case: Model Drift Watcher (AIU-OSP-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OSP-045 Escalate

```
Role: you assist the Data Scientist at OmniSpace. Use case: Model Drift Watcher (AIU-OSP-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

## AIU-OSP-10 Pipeline Code Drafter (Draft)

Owner: Data Engineer (OSP-R05). Drafts pipeline code from a description.

### PR-OSP-046 Explain

```
Role: you assist the Data Engineer at OmniSpace. Use case: Pipeline Code Drafter (AIU-OSP-10). Explain in plain words what this use case does for development and construction delivery, and list what it must never do.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OSP-047 Draft

```
Role: you assist the Data Engineer at OmniSpace. Use case: Pipeline Code Drafter (AIU-OSP-10). Using only the approved inputs below, draft the output for facilities and service management for the building energy view. Mark anything you are unsure of.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OSP-048 Check

```
Role: you assist the Data Engineer at OmniSpace. Use case: Pipeline Code Drafter (AIU-OSP-10). Check the draft below against lease accounting, tenant data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OSP-049 Explain a result

```
Role: you assist the Data Engineer at OmniSpace. Use case: Pipeline Code Drafter (AIU-OSP-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OSP-050 Escalate

```
Role: you assist the Data Engineer at OmniSpace. Use case: Pipeline Code Drafter (AIU-OSP-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

## AIU-OSP-11 Access Excess Finder (Monitor)

Owner: Analytics Controls Analyst (OSP-R10). Finds users seeing data beyond their role.

### PR-OSP-051 Explain

```
Role: you assist the Analytics Controls Analyst at OmniSpace. Use case: Access Excess Finder (AIU-OSP-11). Explain in plain words what this use case does for lease-to-cash, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OSP-052 Draft

```
Role: you assist the Analytics Controls Analyst at OmniSpace. Use case: Access Excess Finder (AIU-OSP-11). Using only the approved inputs below, draft the output for development and construction delivery for the rent forecast model. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OSP-053 Check

```
Role: you assist the Analytics Controls Analyst at OmniSpace. Use case: Access Excess Finder (AIU-OSP-11). Check the draft below against lease accounting, tenant data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OSP-054 Explain a result

```
Role: you assist the Analytics Controls Analyst at OmniSpace. Use case: Access Excess Finder (AIU-OSP-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OSP-055 Escalate

```
Role: you assist the Analytics Controls Analyst at OmniSpace. Use case: Access Excess Finder (AIU-OSP-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

## AIU-OSP-12 Model Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OSP-A04). Checks whether predictions are worse for some customer groups or regions.

### PR-OSP-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Model Fairness Auditor (AIU-OSP-12). Explain in plain words what this use case does for facilities and service management, and list what it must never do.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OSP-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Model Fairness Auditor (AIU-OSP-12). Using only the approved inputs below, draft the output for lease-to-cash for the occupancy dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OSP-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Model Fairness Auditor (AIU-OSP-12). Check the draft below against lease accounting, tenant data protection and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OSP-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Model Fairness Auditor (AIU-OSP-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OSP-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Model Fairness Auditor (AIU-OSP-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
