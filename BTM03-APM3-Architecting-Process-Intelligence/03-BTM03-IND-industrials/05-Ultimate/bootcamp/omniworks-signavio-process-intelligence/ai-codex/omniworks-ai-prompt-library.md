# OmniWorks AI prompt library (BTM03)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OW-01 Insight Finder (Recommend)

Owner: AI Insight Assistant Owner (OW-A01). Finds patterns in the event log that explain delays or rework.

### PR-OW-001 Explain

```
Role: you assist the AI Insight Assistant Owner at OmniWorks. Use case: Insight Finder (AIU-OW-01). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OW-002 Draft

```
Role: you assist the AI Insight Assistant Owner at OmniWorks. Use case: Insight Finder (AIU-OW-01). Using only the approved inputs below, draft the output for field service and spare parts for the service order analysis. Mark anything you are unsure of.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OW-003 Check

```
Role: you assist the AI Insight Assistant Owner at OmniWorks. Use case: Insight Finder (AIU-OW-01). Check the draft below against export control rules, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OW-004 Explain a result

```
Role: you assist the AI Insight Assistant Owner at OmniWorks. Use case: Insight Finder (AIU-OW-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OW-005 Escalate

```
Role: you assist the AI Insight Assistant Owner at OmniWorks. Use case: Insight Finder (AIU-OW-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

## AIU-OW-02 Question Answerer (Draft)

Owner: Process Mining Analyst (OW-R03). Answers plain-language questions about the process from the analysis.

### PR-OW-006 Explain

```
Role: you assist the Process Mining Analyst at OmniWorks. Use case: Question Answerer (AIU-OW-02). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OW-007 Draft

```
Role: you assist the Process Mining Analyst at OmniWorks. Use case: Question Answerer (AIU-OW-02). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for the purchase order analysis. Mark anything you are unsure of.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OW-008 Check

```
Role: you assist the Process Mining Analyst at OmniWorks. Use case: Question Answerer (AIU-OW-02). Check the draft below against export control rules, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OW-009 Explain a result

```
Role: you assist the Process Mining Analyst at OmniWorks. Use case: Question Answerer (AIU-OW-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OW-010 Escalate

```
Role: you assist the Process Mining Analyst at OmniWorks. Use case: Question Answerer (AIU-OW-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

## AIU-OW-03 Data Quality Watcher (Monitor)

Owner: Data Engineer (OW-R04). Finds missing, duplicate or out-of-order events after each load.

### PR-OW-011 Explain

```
Role: you assist the Data Engineer at OmniWorks. Use case: Data Quality Watcher (AIU-OW-03). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

### PR-OW-012 Draft

```
Role: you assist the Data Engineer at OmniWorks. Use case: Data Quality Watcher (AIU-OW-03). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for the engineer-to-order analysis. Mark anything you are unsure of.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

### PR-OW-013 Check

```
Role: you assist the Data Engineer at OmniWorks. Use case: Data Quality Watcher (AIU-OW-03). Check the draft below against export control rules, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

### PR-OW-014 Explain a result

```
Role: you assist the Data Engineer at OmniWorks. Use case: Data Quality Watcher (AIU-OW-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

### PR-OW-015 Escalate

```
Role: you assist the Data Engineer at OmniWorks. Use case: Data Quality Watcher (AIU-OW-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

## AIU-OW-04 Personal Data Detector (Monitor)

Owner: Data Protection Officer (OW-R08). Finds unmasked personal data in event logs.

### PR-OW-016 Explain

```
Role: you assist the Data Protection Officer at OmniWorks. Use case: Personal Data Detector (AIU-OW-04). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

### PR-OW-017 Draft

```
Role: you assist the Data Protection Officer at OmniWorks. Use case: Personal Data Detector (AIU-OW-04). Using only the approved inputs below, draft the output for field service and spare parts for the service order analysis. Mark anything you are unsure of.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

### PR-OW-018 Check

```
Role: you assist the Data Protection Officer at OmniWorks. Use case: Personal Data Detector (AIU-OW-04). Check the draft below against export control rules, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

### PR-OW-019 Explain a result

```
Role: you assist the Data Protection Officer at OmniWorks. Use case: Personal Data Detector (AIU-OW-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

### PR-OW-020 Escalate

```
Role: you assist the Data Protection Officer at OmniWorks. Use case: Personal Data Detector (AIU-OW-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

## AIU-OW-05 Conformance Explainer (Draft)

Owner: Business Process Architect (OW-R05). Explains in plain words how real cases differ from the model.

### PR-OW-021 Explain

```
Role: you assist the Business Process Architect at OmniWorks. Use case: Conformance Explainer (AIU-OW-05). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

### PR-OW-022 Draft

```
Role: you assist the Business Process Architect at OmniWorks. Use case: Conformance Explainer (AIU-OW-05). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for the purchase order analysis. Mark anything you are unsure of.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

### PR-OW-023 Check

```
Role: you assist the Business Process Architect at OmniWorks. Use case: Conformance Explainer (AIU-OW-05). Check the draft below against export control rules, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

### PR-OW-024 Explain a result

```
Role: you assist the Business Process Architect at OmniWorks. Use case: Conformance Explainer (AIU-OW-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

### PR-OW-025 Escalate

```
Role: you assist the Business Process Architect at OmniWorks. Use case: Conformance Explainer (AIU-OW-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

## AIU-OW-06 Root Cause Ranker (Recommend)

Owner: AI Root Cause Reviewer (OW-A02). Ranks likely causes by cases affected and value.

### PR-OW-026 Explain

```
Role: you assist the AI Root Cause Reviewer at OmniWorks. Use case: Root Cause Ranker (AIU-OW-06). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

### PR-OW-027 Draft

```
Role: you assist the AI Root Cause Reviewer at OmniWorks. Use case: Root Cause Ranker (AIU-OW-06). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for the engineer-to-order analysis. Mark anything you are unsure of.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

### PR-OW-028 Check

```
Role: you assist the AI Root Cause Reviewer at OmniWorks. Use case: Root Cause Ranker (AIU-OW-06). Check the draft below against export control rules, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

### PR-OW-029 Explain a result

```
Role: you assist the AI Root Cause Reviewer at OmniWorks. Use case: Root Cause Ranker (AIU-OW-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

### PR-OW-030 Escalate

```
Role: you assist the AI Root Cause Reviewer at OmniWorks. Use case: Root Cause Ranker (AIU-OW-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

## AIU-OW-07 Stuck Case Alerter (Monitor)

Owner: Process Owner (OW-R02). Alerts the owner when cases wait too long.

### PR-OW-031 Explain

```
Role: you assist the Process Owner at OmniWorks. Use case: Stuck Case Alerter (AIU-OW-07). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

### PR-OW-032 Draft

```
Role: you assist the Process Owner at OmniWorks. Use case: Stuck Case Alerter (AIU-OW-07). Using only the approved inputs below, draft the output for field service and spare parts for the service order analysis. Mark anything you are unsure of.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

### PR-OW-033 Check

```
Role: you assist the Process Owner at OmniWorks. Use case: Stuck Case Alerter (AIU-OW-07). Check the draft below against export control rules, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

### PR-OW-034 Explain a result

```
Role: you assist the Process Owner at OmniWorks. Use case: Stuck Case Alerter (AIU-OW-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

### PR-OW-035 Escalate

```
Role: you assist the Process Owner at OmniWorks. Use case: Stuck Case Alerter (AIU-OW-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

## AIU-OW-08 Fix Impact Estimator (Recommend)

Owner: Improvement Manager (OW-R07). Estimates the effect of a fix from past data.

### PR-OW-036 Explain

```
Role: you assist the Improvement Manager at OmniWorks. Use case: Fix Impact Estimator (AIU-OW-08). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

### PR-OW-037 Draft

```
Role: you assist the Improvement Manager at OmniWorks. Use case: Fix Impact Estimator (AIU-OW-08). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for the purchase order analysis. Mark anything you are unsure of.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

### PR-OW-038 Check

```
Role: you assist the Improvement Manager at OmniWorks. Use case: Fix Impact Estimator (AIU-OW-08). Check the draft below against export control rules, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

### PR-OW-039 Explain a result

```
Role: you assist the Improvement Manager at OmniWorks. Use case: Fix Impact Estimator (AIU-OW-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

### PR-OW-040 Escalate

```
Role: you assist the Improvement Manager at OmniWorks. Use case: Fix Impact Estimator (AIU-OW-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

## AIU-OW-09 Value Tracker (Monitor)

Owner: Value Realisation Manager (OW-R11). Compares measures after a fix with the baseline.

### PR-OW-041 Explain

```
Role: you assist the Value Realisation Manager at OmniWorks. Use case: Value Tracker (AIU-OW-09). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

### PR-OW-042 Draft

```
Role: you assist the Value Realisation Manager at OmniWorks. Use case: Value Tracker (AIU-OW-09). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for the engineer-to-order analysis. Mark anything you are unsure of.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

### PR-OW-043 Check

```
Role: you assist the Value Realisation Manager at OmniWorks. Use case: Value Tracker (AIU-OW-09). Check the draft below against export control rules, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

### PR-OW-044 Explain a result

```
Role: you assist the Value Realisation Manager at OmniWorks. Use case: Value Tracker (AIU-OW-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

### PR-OW-045 Escalate

```
Role: you assist the Value Realisation Manager at OmniWorks. Use case: Value Tracker (AIU-OW-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

## AIU-OW-10 Process Story Narrator (Draft)

Owner: AI Process Narrative Steward (OW-A03). Explains results to sponsors in plain words.

### PR-OW-046 Explain

```
Role: you assist the AI Process Narrative Steward at OmniWorks. Use case: Process Story Narrator (AIU-OW-10). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OW-047 Draft

```
Role: you assist the AI Process Narrative Steward at OmniWorks. Use case: Process Story Narrator (AIU-OW-10). Using only the approved inputs below, draft the output for field service and spare parts for the service order analysis. Mark anything you are unsure of.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OW-048 Check

```
Role: you assist the AI Process Narrative Steward at OmniWorks. Use case: Process Story Narrator (AIU-OW-10). Check the draft below against export control rules, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OW-049 Explain a result

```
Role: you assist the AI Process Narrative Steward at OmniWorks. Use case: Process Story Narrator (AIU-OW-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OW-050 Escalate

```
Role: you assist the AI Process Narrative Steward at OmniWorks. Use case: Process Story Narrator (AIU-OW-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

## AIU-OW-11 Control Deviation Finder (Monitor)

Owner: Process Controls Analyst (OW-R09). Finds cases that skipped a control step.

### PR-OW-051 Explain

```
Role: you assist the Process Controls Analyst at OmniWorks. Use case: Control Deviation Finder (AIU-OW-11). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OW-052 Draft

```
Role: you assist the Process Controls Analyst at OmniWorks. Use case: Control Deviation Finder (AIU-OW-11). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for the purchase order analysis. Mark anything you are unsure of.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OW-053 Check

```
Role: you assist the Process Controls Analyst at OmniWorks. Use case: Control Deviation Finder (AIU-OW-11). Check the draft below against export control rules, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OW-054 Explain a result

```
Role: you assist the Process Controls Analyst at OmniWorks. Use case: Control Deviation Finder (AIU-OW-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OW-055 Escalate

```
Role: you assist the Process Controls Analyst at OmniWorks. Use case: Control Deviation Finder (AIU-OW-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

## AIU-OW-12 Findings Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OW-A04). Checks whether findings blame one team without accounting for its case mix.

### PR-OW-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Findings Fairness Auditor (AIU-OW-12). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Findings Fairness Auditor (AIU-OW-12). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for the engineer-to-order analysis. Mark anything you are unsure of.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Findings Fairness Auditor (AIU-OW-12). Check the draft below against export control rules, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Findings Fairness Auditor (AIU-OW-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Findings Fairness Auditor (AIU-OW-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
