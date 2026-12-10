# OmniHealth AI prompt library (BTM10)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OHS-01 Ask-the-Data Assistant (Draft)

Owner: AI Insight Assistant Owner (OHS-A01). Answers plain-language questions with a chart from governed data.

### PR-OHS-001 Explain

```
Role: you assist the AI Insight Assistant Owner at OmniHealth. Use case: Ask-the-Data Assistant (AIU-OHS-01). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OHS-002 Draft

```
Role: you assist the AI Insight Assistant Owner at OmniHealth. Use case: Ask-the-Data Assistant (AIU-OHS-01). Using only the approved inputs below, draft the output for finance, billing and claims for the bed demand forecast. Mark anything you are unsure of.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OHS-003 Check

```
Role: you assist the AI Insight Assistant Owner at OmniHealth. Use case: Ask-the-Data Assistant (AIU-OHS-01). Check the draft below against patient data protection, clinical safety and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OHS-004 Explain a result

```
Role: you assist the AI Insight Assistant Owner at OmniHealth. Use case: Ask-the-Data Assistant (AIU-OHS-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OHS-005 Escalate

```
Role: you assist the AI Insight Assistant Owner at OmniHealth. Use case: Ask-the-Data Assistant (AIU-OHS-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

## AIU-OHS-02 Forecast Suggester (Recommend)

Owner: AI Forecast Reviewer (OHS-A02). Suggests a forecast with a range.

### PR-OHS-006 Explain

```
Role: you assist the AI Forecast Reviewer at OmniHealth. Use case: Forecast Suggester (AIU-OHS-02). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OHS-007 Draft

```
Role: you assist the AI Forecast Reviewer at OmniHealth. Use case: Forecast Suggester (AIU-OHS-02). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the supply cost model. Mark anything you are unsure of.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OHS-008 Check

```
Role: you assist the AI Forecast Reviewer at OmniHealth. Use case: Forecast Suggester (AIU-OHS-02). Check the draft below against patient data protection, clinical safety and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OHS-009 Explain a result

```
Role: you assist the AI Forecast Reviewer at OmniHealth. Use case: Forecast Suggester (AIU-OHS-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OHS-010 Escalate

```
Role: you assist the AI Forecast Reviewer at OmniHealth. Use case: Forecast Suggester (AIU-OHS-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

## AIU-OHS-03 Change Explainer (Draft)

Owner: AI Data Narrative Steward (OHS-A03). Explains in plain words why a measure moved.

### PR-OHS-011 Explain

```
Role: you assist the AI Data Narrative Steward at OmniHealth. Use case: Change Explainer (AIU-OHS-03). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OHS-012 Draft

```
Role: you assist the AI Data Narrative Steward at OmniHealth. Use case: Change Explainer (AIU-OHS-03). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the theatre utilisation dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OHS-013 Check

```
Role: you assist the AI Data Narrative Steward at OmniHealth. Use case: Change Explainer (AIU-OHS-03). Check the draft below against patient data protection, clinical safety and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OHS-014 Explain a result

```
Role: you assist the AI Data Narrative Steward at OmniHealth. Use case: Change Explainer (AIU-OHS-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OHS-015 Escalate

```
Role: you assist the AI Data Narrative Steward at OmniHealth. Use case: Change Explainer (AIU-OHS-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

## AIU-OHS-04 Duplicate Measure Finder (Monitor)

Owner: Analytics Architect (OHS-R03). Finds measures with the same name but different logic.

### PR-OHS-016 Explain

```
Role: you assist the Analytics Architect at OmniHealth. Use case: Duplicate Measure Finder (AIU-OHS-04). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OHS-017 Draft

```
Role: you assist the Analytics Architect at OmniHealth. Use case: Duplicate Measure Finder (AIU-OHS-04). Using only the approved inputs below, draft the output for finance, billing and claims for the bed demand forecast. Mark anything you are unsure of.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OHS-018 Check

```
Role: you assist the Analytics Architect at OmniHealth. Use case: Duplicate Measure Finder (AIU-OHS-04). Check the draft below against patient data protection, clinical safety and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OHS-019 Explain a result

```
Role: you assist the Analytics Architect at OmniHealth. Use case: Duplicate Measure Finder (AIU-OHS-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OHS-020 Escalate

```
Role: you assist the Analytics Architect at OmniHealth. Use case: Duplicate Measure Finder (AIU-OHS-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

## AIU-OHS-05 Quality Gate Watcher (Monitor)

Owner: Data Product Owner (OHS-R04). Finds refreshes that fail quality checks.

### PR-OHS-021 Explain

```
Role: you assist the Data Product Owner at OmniHealth. Use case: Quality Gate Watcher (AIU-OHS-05). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OHS-022 Draft

```
Role: you assist the Data Product Owner at OmniHealth. Use case: Quality Gate Watcher (AIU-OHS-05). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the supply cost model. Mark anything you are unsure of.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OHS-023 Check

```
Role: you assist the Data Product Owner at OmniHealth. Use case: Quality Gate Watcher (AIU-OHS-05). Check the draft below against patient data protection, clinical safety and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OHS-024 Explain a result

```
Role: you assist the Data Product Owner at OmniHealth. Use case: Quality Gate Watcher (AIU-OHS-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OHS-025 Escalate

```
Role: you assist the Data Product Owner at OmniHealth. Use case: Quality Gate Watcher (AIU-OHS-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

## AIU-OHS-06 Lineage Gap Finder (Monitor)

Owner: Data Engineer (OHS-R05). Finds measures with no traceable source.

### PR-OHS-026 Explain

```
Role: you assist the Data Engineer at OmniHealth. Use case: Lineage Gap Finder (AIU-OHS-06). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OHS-027 Draft

```
Role: you assist the Data Engineer at OmniHealth. Use case: Lineage Gap Finder (AIU-OHS-06). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the theatre utilisation dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OHS-028 Check

```
Role: you assist the Data Engineer at OmniHealth. Use case: Lineage Gap Finder (AIU-OHS-06). Check the draft below against patient data protection, clinical safety and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OHS-029 Explain a result

```
Role: you assist the Data Engineer at OmniHealth. Use case: Lineage Gap Finder (AIU-OHS-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OHS-030 Escalate

```
Role: you assist the Data Engineer at OmniHealth. Use case: Lineage Gap Finder (AIU-OHS-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

## AIU-OHS-07 Unused Dashboard Finder (Monitor)

Owner: Analytics Adoption Lead (OHS-R09). Finds dashboards no one has opened in 90 days.

### PR-OHS-031 Explain

```
Role: you assist the Analytics Adoption Lead at OmniHealth. Use case: Unused Dashboard Finder (AIU-OHS-07). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OHS-032 Draft

```
Role: you assist the Analytics Adoption Lead at OmniHealth. Use case: Unused Dashboard Finder (AIU-OHS-07). Using only the approved inputs below, draft the output for finance, billing and claims for the bed demand forecast. Mark anything you are unsure of.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OHS-033 Check

```
Role: you assist the Analytics Adoption Lead at OmniHealth. Use case: Unused Dashboard Finder (AIU-OHS-07). Check the draft below against patient data protection, clinical safety and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OHS-034 Explain a result

```
Role: you assist the Analytics Adoption Lead at OmniHealth. Use case: Unused Dashboard Finder (AIU-OHS-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OHS-035 Escalate

```
Role: you assist the Analytics Adoption Lead at OmniHealth. Use case: Unused Dashboard Finder (AIU-OHS-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

## AIU-OHS-08 Anomaly Spotter (Monitor)

Owner: Measure Owner (OHS-R02). Finds unusual movement in a key measure.

### PR-OHS-036 Explain

```
Role: you assist the Measure Owner at OmniHealth. Use case: Anomaly Spotter (AIU-OHS-08). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OHS-037 Draft

```
Role: you assist the Measure Owner at OmniHealth. Use case: Anomaly Spotter (AIU-OHS-08). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the supply cost model. Mark anything you are unsure of.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OHS-038 Check

```
Role: you assist the Measure Owner at OmniHealth. Use case: Anomaly Spotter (AIU-OHS-08). Check the draft below against patient data protection, clinical safety and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OHS-039 Explain a result

```
Role: you assist the Measure Owner at OmniHealth. Use case: Anomaly Spotter (AIU-OHS-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OHS-040 Escalate

```
Role: you assist the Measure Owner at OmniHealth. Use case: Anomaly Spotter (AIU-OHS-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

## AIU-OHS-09 Model Drift Watcher (Monitor)

Owner: Data Scientist (OHS-R08). Finds models whose accuracy has dropped.

### PR-OHS-041 Explain

```
Role: you assist the Data Scientist at OmniHealth. Use case: Model Drift Watcher (AIU-OHS-09). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OHS-042 Draft

```
Role: you assist the Data Scientist at OmniHealth. Use case: Model Drift Watcher (AIU-OHS-09). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the theatre utilisation dashboard. Mark anything you are unsure of.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OHS-043 Check

```
Role: you assist the Data Scientist at OmniHealth. Use case: Model Drift Watcher (AIU-OHS-09). Check the draft below against patient data protection, clinical safety and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OHS-044 Explain a result

```
Role: you assist the Data Scientist at OmniHealth. Use case: Model Drift Watcher (AIU-OHS-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OHS-045 Escalate

```
Role: you assist the Data Scientist at OmniHealth. Use case: Model Drift Watcher (AIU-OHS-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

## AIU-OHS-10 Pipeline Code Drafter (Draft)

Owner: Data Engineer (OHS-R05). Drafts pipeline code from a description.

### PR-OHS-046 Explain

```
Role: you assist the Data Engineer at OmniHealth. Use case: Pipeline Code Drafter (AIU-OHS-10). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OHS-047 Draft

```
Role: you assist the Data Engineer at OmniHealth. Use case: Pipeline Code Drafter (AIU-OHS-10). Using only the approved inputs below, draft the output for finance, billing and claims for the bed demand forecast. Mark anything you are unsure of.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OHS-048 Check

```
Role: you assist the Data Engineer at OmniHealth. Use case: Pipeline Code Drafter (AIU-OHS-10). Check the draft below against patient data protection, clinical safety and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OHS-049 Explain a result

```
Role: you assist the Data Engineer at OmniHealth. Use case: Pipeline Code Drafter (AIU-OHS-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OHS-050 Escalate

```
Role: you assist the Data Engineer at OmniHealth. Use case: Pipeline Code Drafter (AIU-OHS-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

## AIU-OHS-11 Access Excess Finder (Monitor)

Owner: Analytics Controls Analyst (OHS-R10). Finds users seeing data beyond their role.

### PR-OHS-051 Explain

```
Role: you assist the Analytics Controls Analyst at OmniHealth. Use case: Access Excess Finder (AIU-OHS-11). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OHS-052 Draft

```
Role: you assist the Analytics Controls Analyst at OmniHealth. Use case: Access Excess Finder (AIU-OHS-11). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the supply cost model. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OHS-053 Check

```
Role: you assist the Analytics Controls Analyst at OmniHealth. Use case: Access Excess Finder (AIU-OHS-11). Check the draft below against patient data protection, clinical safety and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OHS-054 Explain a result

```
Role: you assist the Analytics Controls Analyst at OmniHealth. Use case: Access Excess Finder (AIU-OHS-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OHS-055 Escalate

```
Role: you assist the Analytics Controls Analyst at OmniHealth. Use case: Access Excess Finder (AIU-OHS-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

## AIU-OHS-12 Model Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OHS-A04). Checks whether predictions are worse for some customer groups or regions.

### PR-OHS-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Model Fairness Auditor (AIU-OHS-12). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Model Fairness Auditor (AIU-OHS-12). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the theatre utilisation dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Model Fairness Auditor (AIU-OHS-12). Check the draft below against patient data protection, clinical safety and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Model Fairness Auditor (AIU-OHS-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Model Fairness Auditor (AIU-OHS-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
