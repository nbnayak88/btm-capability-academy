# OmniVerse AI prompt library (BTM10)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OVE-01 Ask-the-Data Assistant (Draft)

Owner: AI Insight Assistant Owner (OVE-A01). Answers plain-language questions with a chart from governed data.

### PR-OVE-001 Explain

```
Role: you assist the AI Insight Assistant Owner at OmniVerse. Use case: Ask-the-Data Assistant (AIU-OVE-01). Explain in plain words what this use case does for refining, supply and trading, and list what it must never do.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OVE-002 Draft

```
Role: you assist the AI Insight Assistant Owner at OmniVerse. Use case: Ask-the-Data Assistant (AIU-OVE-01). Using only the approved inputs below, draft the output for fuel retail and customer billing for the asset reliability model. Mark anything you are unsure of.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OVE-003 Check

```
Role: you assist the AI Insight Assistant Owner at OmniVerse. Use case: Ask-the-Data Assistant (AIU-OVE-01). Check the draft below against market disclosure rules, trading data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OVE-004 Explain a result

```
Role: you assist the AI Insight Assistant Owner at OmniVerse. Use case: Ask-the-Data Assistant (AIU-OVE-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OVE-005 Escalate

```
Role: you assist the AI Insight Assistant Owner at OmniVerse. Use case: Ask-the-Data Assistant (AIU-OVE-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a dashboard. Shows the measure used.

Human check: AI Insight Assistant Owner reviews the output before any use.

## AIU-OVE-02 Forecast Suggester (Recommend)

Owner: AI Forecast Reviewer (OVE-A02). Suggests a forecast with a range.

### PR-OVE-006 Explain

```
Role: you assist the AI Forecast Reviewer at OmniVerse. Use case: Forecast Suggester (AIU-OVE-02). Explain in plain words what this use case does for upstream production and asset maintenance, and list what it must never do.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OVE-007 Draft

```
Role: you assist the AI Forecast Reviewer at OmniVerse. Use case: Forecast Suggester (AIU-OVE-02). Using only the approved inputs below, draft the output for refining, supply and trading for the trading margin view. Mark anything you are unsure of.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OVE-008 Check

```
Role: you assist the AI Forecast Reviewer at OmniVerse. Use case: Forecast Suggester (AIU-OVE-02). Check the draft below against market disclosure rules, trading data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OVE-009 Explain a result

```
Role: you assist the AI Forecast Reviewer at OmniVerse. Use case: Forecast Suggester (AIU-OVE-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

### PR-OVE-010 Escalate

```
Role: you assist the AI Forecast Reviewer at OmniVerse. Use case: Forecast Suggester (AIU-OVE-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a plan. The planning lead decides.

Human check: AI Forecast Reviewer reviews the output before any use.

## AIU-OVE-03 Change Explainer (Draft)

Owner: AI Data Narrative Steward (OVE-A03). Explains in plain words why a measure moved.

### PR-OVE-011 Explain

```
Role: you assist the AI Data Narrative Steward at OmniVerse. Use case: Change Explainer (AIU-OVE-03). Explain in plain words what this use case does for fuel retail and customer billing, and list what it must never do.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OVE-012 Draft

```
Role: you assist the AI Data Narrative Steward at OmniVerse. Use case: Change Explainer (AIU-OVE-03). Using only the approved inputs below, draft the output for upstream production and asset maintenance for the production performance dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OVE-013 Check

```
Role: you assist the AI Data Narrative Steward at OmniVerse. Use case: Change Explainer (AIU-OVE-03). Check the draft below against market disclosure rules, trading data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OVE-014 Explain a result

```
Role: you assist the AI Data Narrative Steward at OmniVerse. Use case: Change Explainer (AIU-OVE-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OVE-015 Escalate

```
Role: you assist the AI Data Narrative Steward at OmniVerse. Use case: Change Explainer (AIU-OVE-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

## AIU-OVE-04 Duplicate Measure Finder (Monitor)

Owner: Analytics Architect (OVE-R03). Finds measures with the same name but different logic.

### PR-OVE-016 Explain

```
Role: you assist the Analytics Architect at OmniVerse. Use case: Duplicate Measure Finder (AIU-OVE-04). Explain in plain words what this use case does for refining, supply and trading, and list what it must never do.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OVE-017 Draft

```
Role: you assist the Analytics Architect at OmniVerse. Use case: Duplicate Measure Finder (AIU-OVE-04). Using only the approved inputs below, draft the output for fuel retail and customer billing for the asset reliability model. Mark anything you are unsure of.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OVE-018 Check

```
Role: you assist the Analytics Architect at OmniVerse. Use case: Duplicate Measure Finder (AIU-OVE-04). Check the draft below against market disclosure rules, trading data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OVE-019 Explain a result

```
Role: you assist the Analytics Architect at OmniVerse. Use case: Duplicate Measure Finder (AIU-OVE-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

### PR-OVE-020 Escalate

```
Role: you assist the Analytics Architect at OmniVerse. Use case: Duplicate Measure Finder (AIU-OVE-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a measure. Reports only.

Human check: Analytics Architect reviews the output before any use.

## AIU-OVE-05 Quality Gate Watcher (Monitor)

Owner: Data Product Owner (OVE-R04). Finds refreshes that fail quality checks.

### PR-OVE-021 Explain

```
Role: you assist the Data Product Owner at OmniVerse. Use case: Quality Gate Watcher (AIU-OVE-05). Explain in plain words what this use case does for upstream production and asset maintenance, and list what it must never do.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OVE-022 Draft

```
Role: you assist the Data Product Owner at OmniVerse. Use case: Quality Gate Watcher (AIU-OVE-05). Using only the approved inputs below, draft the output for refining, supply and trading for the trading margin view. Mark anything you are unsure of.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OVE-023 Check

```
Role: you assist the Data Product Owner at OmniVerse. Use case: Quality Gate Watcher (AIU-OVE-05). Check the draft below against market disclosure rules, trading data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OVE-024 Explain a result

```
Role: you assist the Data Product Owner at OmniVerse. Use case: Quality Gate Watcher (AIU-OVE-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

### PR-OVE-025 Escalate

```
Role: you assist the Data Product Owner at OmniVerse. Use case: Quality Gate Watcher (AIU-OVE-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish data. Holds the refresh.

Human check: Data Product Owner reviews the output before any use.

## AIU-OVE-06 Lineage Gap Finder (Monitor)

Owner: Data Engineer (OVE-R05). Finds measures with no traceable source.

### PR-OVE-026 Explain

```
Role: you assist the Data Engineer at OmniVerse. Use case: Lineage Gap Finder (AIU-OVE-06). Explain in plain words what this use case does for fuel retail and customer billing, and list what it must never do.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OVE-027 Draft

```
Role: you assist the Data Engineer at OmniVerse. Use case: Lineage Gap Finder (AIU-OVE-06). Using only the approved inputs below, draft the output for upstream production and asset maintenance for the production performance dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OVE-028 Check

```
Role: you assist the Data Engineer at OmniVerse. Use case: Lineage Gap Finder (AIU-OVE-06). Check the draft below against market disclosure rules, trading data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OVE-029 Explain a result

```
Role: you assist the Data Engineer at OmniVerse. Use case: Lineage Gap Finder (AIU-OVE-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

### PR-OVE-030 Escalate

```
Role: you assist the Data Engineer at OmniVerse. Use case: Lineage Gap Finder (AIU-OVE-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a pipeline. Reports only.

Human check: Data Engineer reviews the output before any use.

## AIU-OVE-07 Unused Dashboard Finder (Monitor)

Owner: Analytics Adoption Lead (OVE-R09). Finds dashboards no one has opened in 90 days.

### PR-OVE-031 Explain

```
Role: you assist the Analytics Adoption Lead at OmniVerse. Use case: Unused Dashboard Finder (AIU-OVE-07). Explain in plain words what this use case does for refining, supply and trading, and list what it must never do.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OVE-032 Draft

```
Role: you assist the Analytics Adoption Lead at OmniVerse. Use case: Unused Dashboard Finder (AIU-OVE-07). Using only the approved inputs below, draft the output for fuel retail and customer billing for the asset reliability model. Mark anything you are unsure of.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OVE-033 Check

```
Role: you assist the Analytics Adoption Lead at OmniVerse. Use case: Unused Dashboard Finder (AIU-OVE-07). Check the draft below against market disclosure rules, trading data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OVE-034 Explain a result

```
Role: you assist the Analytics Adoption Lead at OmniVerse. Use case: Unused Dashboard Finder (AIU-OVE-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

### PR-OVE-035 Escalate

```
Role: you assist the Analytics Adoption Lead at OmniVerse. Use case: Unused Dashboard Finder (AIU-OVE-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a dashboard. Reports to the owner.

Human check: Analytics Adoption Lead reviews the output before any use.

## AIU-OVE-08 Anomaly Spotter (Monitor)

Owner: Measure Owner (OVE-R02). Finds unusual movement in a key measure.

### PR-OVE-036 Explain

```
Role: you assist the Measure Owner at OmniVerse. Use case: Anomaly Spotter (AIU-OVE-08). Explain in plain words what this use case does for upstream production and asset maintenance, and list what it must never do.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OVE-037 Draft

```
Role: you assist the Measure Owner at OmniVerse. Use case: Anomaly Spotter (AIU-OVE-08). Using only the approved inputs below, draft the output for refining, supply and trading for the trading margin view. Mark anything you are unsure of.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OVE-038 Check

```
Role: you assist the Measure Owner at OmniVerse. Use case: Anomaly Spotter (AIU-OVE-08). Check the draft below against market disclosure rules, trading data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OVE-039 Explain a result

```
Role: you assist the Measure Owner at OmniVerse. Use case: Anomaly Spotter (AIU-OVE-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

### PR-OVE-040 Escalate

```
Role: you assist the Measure Owner at OmniVerse. Use case: Anomaly Spotter (AIU-OVE-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: act on a measure. Alerts the owner.

Human check: Measure Owner reviews the output before any use.

## AIU-OVE-09 Model Drift Watcher (Monitor)

Owner: Data Scientist (OVE-R08). Finds models whose accuracy has dropped.

### PR-OVE-041 Explain

```
Role: you assist the Data Scientist at OmniVerse. Use case: Model Drift Watcher (AIU-OVE-09). Explain in plain words what this use case does for fuel retail and customer billing, and list what it must never do.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OVE-042 Draft

```
Role: you assist the Data Scientist at OmniVerse. Use case: Model Drift Watcher (AIU-OVE-09). Using only the approved inputs below, draft the output for upstream production and asset maintenance for the production performance dashboard. Mark anything you are unsure of.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OVE-043 Check

```
Role: you assist the Data Scientist at OmniVerse. Use case: Model Drift Watcher (AIU-OVE-09). Check the draft below against market disclosure rules, trading data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OVE-044 Explain a result

```
Role: you assist the Data Scientist at OmniVerse. Use case: Model Drift Watcher (AIU-OVE-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

### PR-OVE-045 Escalate

```
Role: you assist the Data Scientist at OmniVerse. Use case: Model Drift Watcher (AIU-OVE-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: retire a model. Alerts the scientist.

Human check: Data Scientist reviews the output before any use.

## AIU-OVE-10 Pipeline Code Drafter (Draft)

Owner: Data Engineer (OVE-R05). Drafts pipeline code from a description.

### PR-OVE-046 Explain

```
Role: you assist the Data Engineer at OmniVerse. Use case: Pipeline Code Drafter (AIU-OVE-10). Explain in plain words what this use case does for refining, supply and trading, and list what it must never do.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OVE-047 Draft

```
Role: you assist the Data Engineer at OmniVerse. Use case: Pipeline Code Drafter (AIU-OVE-10). Using only the approved inputs below, draft the output for fuel retail and customer billing for the asset reliability model. Mark anything you are unsure of.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OVE-048 Check

```
Role: you assist the Data Engineer at OmniVerse. Use case: Pipeline Code Drafter (AIU-OVE-10). Check the draft below against market disclosure rules, trading data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OVE-049 Explain a result

```
Role: you assist the Data Engineer at OmniVerse. Use case: Pipeline Code Drafter (AIU-OVE-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

### PR-OVE-050 Escalate

```
Role: you assist the Data Engineer at OmniVerse. Use case: Pipeline Code Drafter (AIU-OVE-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a pipeline. The engineer reviews and tests.

Human check: Data Engineer reviews the output before any use.

## AIU-OVE-11 Access Excess Finder (Monitor)

Owner: Analytics Controls Analyst (OVE-R10). Finds users seeing data beyond their role.

### PR-OVE-051 Explain

```
Role: you assist the Analytics Controls Analyst at OmniVerse. Use case: Access Excess Finder (AIU-OVE-11). Explain in plain words what this use case does for upstream production and asset maintenance, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OVE-052 Draft

```
Role: you assist the Analytics Controls Analyst at OmniVerse. Use case: Access Excess Finder (AIU-OVE-11). Using only the approved inputs below, draft the output for refining, supply and trading for the trading margin view. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OVE-053 Check

```
Role: you assist the Analytics Controls Analyst at OmniVerse. Use case: Access Excess Finder (AIU-OVE-11). Check the draft below against market disclosure rules, trading data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OVE-054 Explain a result

```
Role: you assist the Analytics Controls Analyst at OmniVerse. Use case: Access Excess Finder (AIU-OVE-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

### PR-OVE-055 Escalate

```
Role: you assist the Analytics Controls Analyst at OmniVerse. Use case: Access Excess Finder (AIU-OVE-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Analytics Controls Analyst reviews the output before any use.

## AIU-OVE-12 Model Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OVE-A04). Checks whether predictions are worse for some customer groups or regions.

### PR-OVE-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVerse. Use case: Model Fairness Auditor (AIU-OVE-12). Explain in plain words what this use case does for fuel retail and customer billing, and list what it must never do.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVE-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVerse. Use case: Model Fairness Auditor (AIU-OVE-12). Using only the approved inputs below, draft the output for upstream production and asset maintenance for the production performance dashboard. Mark anything you are unsure of.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVE-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVerse. Use case: Model Fairness Auditor (AIU-OVE-12). Check the draft below against market disclosure rules, trading data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVE-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVerse. Use case: Model Fairness Auditor (AIU-OVE-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVE-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVerse. Use case: Model Fairness Auditor (AIU-OVE-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
