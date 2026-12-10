# OmniSpace AI prompt library (BTM03)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OSP-01 Insight Finder (Recommend)

Owner: AI Insight Assistant Owner (OSP-A01). Finds patterns in the event log that explain delays or rework.

### PR-OSP-001 Explain

```
Role: you assist the AI Insight Assistant Owner at OmniSpace. Use case: Insight Finder (AIU-OSP-01). Explain in plain words what this use case does for development and construction delivery, and list what it must never do.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OSP-002 Draft

```
Role: you assist the AI Insight Assistant Owner at OmniSpace. Use case: Insight Finder (AIU-OSP-01). Using only the approved inputs below, draft the output for facilities and service management for the supplier invoice analysis. Mark anything you are unsure of.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OSP-003 Check

```
Role: you assist the AI Insight Assistant Owner at OmniSpace. Use case: Insight Finder (AIU-OSP-01). Check the draft below against tenant data protection, lease accounting and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OSP-004 Explain a result

```
Role: you assist the AI Insight Assistant Owner at OmniSpace. Use case: Insight Finder (AIU-OSP-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OSP-005 Escalate

```
Role: you assist the AI Insight Assistant Owner at OmniSpace. Use case: Insight Finder (AIU-OSP-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

## AIU-OSP-02 Question Answerer (Draft)

Owner: Process Mining Analyst (OSP-R03). Answers plain-language questions about the process from the analysis.

### PR-OSP-006 Explain

```
Role: you assist the Process Mining Analyst at OmniSpace. Use case: Question Answerer (AIU-OSP-02). Explain in plain words what this use case does for lease-to-cash, and list what it must never do.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OSP-007 Draft

```
Role: you assist the Process Mining Analyst at OmniSpace. Use case: Question Answerer (AIU-OSP-02). Using only the approved inputs below, draft the output for development and construction delivery for the maintenance request analysis. Mark anything you are unsure of.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OSP-008 Check

```
Role: you assist the Process Mining Analyst at OmniSpace. Use case: Question Answerer (AIU-OSP-02). Check the draft below against tenant data protection, lease accounting and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OSP-009 Explain a result

```
Role: you assist the Process Mining Analyst at OmniSpace. Use case: Question Answerer (AIU-OSP-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OSP-010 Escalate

```
Role: you assist the Process Mining Analyst at OmniSpace. Use case: Question Answerer (AIU-OSP-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

## AIU-OSP-03 Data Quality Watcher (Monitor)

Owner: Data Engineer (OSP-R04). Finds missing, duplicate or out-of-order events after each load.

### PR-OSP-011 Explain

```
Role: you assist the Data Engineer at OmniSpace. Use case: Data Quality Watcher (AIU-OSP-03). Explain in plain words what this use case does for facilities and service management, and list what it must never do.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

### PR-OSP-012 Draft

```
Role: you assist the Data Engineer at OmniSpace. Use case: Data Quality Watcher (AIU-OSP-03). Using only the approved inputs below, draft the output for lease-to-cash for the lease-to-cash analysis. Mark anything you are unsure of.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

### PR-OSP-013 Check

```
Role: you assist the Data Engineer at OmniSpace. Use case: Data Quality Watcher (AIU-OSP-03). Check the draft below against tenant data protection, lease accounting and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

### PR-OSP-014 Explain a result

```
Role: you assist the Data Engineer at OmniSpace. Use case: Data Quality Watcher (AIU-OSP-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

### PR-OSP-015 Escalate

```
Role: you assist the Data Engineer at OmniSpace. Use case: Data Quality Watcher (AIU-OSP-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

## AIU-OSP-04 Personal Data Detector (Monitor)

Owner: Data Protection Officer (OSP-R08). Finds unmasked personal data in event logs.

### PR-OSP-016 Explain

```
Role: you assist the Data Protection Officer at OmniSpace. Use case: Personal Data Detector (AIU-OSP-04). Explain in plain words what this use case does for development and construction delivery, and list what it must never do.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

### PR-OSP-017 Draft

```
Role: you assist the Data Protection Officer at OmniSpace. Use case: Personal Data Detector (AIU-OSP-04). Using only the approved inputs below, draft the output for facilities and service management for the supplier invoice analysis. Mark anything you are unsure of.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

### PR-OSP-018 Check

```
Role: you assist the Data Protection Officer at OmniSpace. Use case: Personal Data Detector (AIU-OSP-04). Check the draft below against tenant data protection, lease accounting and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

### PR-OSP-019 Explain a result

```
Role: you assist the Data Protection Officer at OmniSpace. Use case: Personal Data Detector (AIU-OSP-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

### PR-OSP-020 Escalate

```
Role: you assist the Data Protection Officer at OmniSpace. Use case: Personal Data Detector (AIU-OSP-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

## AIU-OSP-05 Conformance Explainer (Draft)

Owner: Business Process Architect (OSP-R05). Explains in plain words how real cases differ from the model.

### PR-OSP-021 Explain

```
Role: you assist the Business Process Architect at OmniSpace. Use case: Conformance Explainer (AIU-OSP-05). Explain in plain words what this use case does for lease-to-cash, and list what it must never do.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

### PR-OSP-022 Draft

```
Role: you assist the Business Process Architect at OmniSpace. Use case: Conformance Explainer (AIU-OSP-05). Using only the approved inputs below, draft the output for development and construction delivery for the maintenance request analysis. Mark anything you are unsure of.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

### PR-OSP-023 Check

```
Role: you assist the Business Process Architect at OmniSpace. Use case: Conformance Explainer (AIU-OSP-05). Check the draft below against tenant data protection, lease accounting and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

### PR-OSP-024 Explain a result

```
Role: you assist the Business Process Architect at OmniSpace. Use case: Conformance Explainer (AIU-OSP-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

### PR-OSP-025 Escalate

```
Role: you assist the Business Process Architect at OmniSpace. Use case: Conformance Explainer (AIU-OSP-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

## AIU-OSP-06 Root Cause Ranker (Recommend)

Owner: AI Root Cause Reviewer (OSP-A02). Ranks likely causes by cases affected and value.

### PR-OSP-026 Explain

```
Role: you assist the AI Root Cause Reviewer at OmniSpace. Use case: Root Cause Ranker (AIU-OSP-06). Explain in plain words what this use case does for facilities and service management, and list what it must never do.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

### PR-OSP-027 Draft

```
Role: you assist the AI Root Cause Reviewer at OmniSpace. Use case: Root Cause Ranker (AIU-OSP-06). Using only the approved inputs below, draft the output for lease-to-cash for the lease-to-cash analysis. Mark anything you are unsure of.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

### PR-OSP-028 Check

```
Role: you assist the AI Root Cause Reviewer at OmniSpace. Use case: Root Cause Ranker (AIU-OSP-06). Check the draft below against tenant data protection, lease accounting and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

### PR-OSP-029 Explain a result

```
Role: you assist the AI Root Cause Reviewer at OmniSpace. Use case: Root Cause Ranker (AIU-OSP-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

### PR-OSP-030 Escalate

```
Role: you assist the AI Root Cause Reviewer at OmniSpace. Use case: Root Cause Ranker (AIU-OSP-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

## AIU-OSP-07 Stuck Case Alerter (Monitor)

Owner: Process Owner (OSP-R02). Alerts the owner when cases wait too long.

### PR-OSP-031 Explain

```
Role: you assist the Process Owner at OmniSpace. Use case: Stuck Case Alerter (AIU-OSP-07). Explain in plain words what this use case does for development and construction delivery, and list what it must never do.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

### PR-OSP-032 Draft

```
Role: you assist the Process Owner at OmniSpace. Use case: Stuck Case Alerter (AIU-OSP-07). Using only the approved inputs below, draft the output for facilities and service management for the supplier invoice analysis. Mark anything you are unsure of.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

### PR-OSP-033 Check

```
Role: you assist the Process Owner at OmniSpace. Use case: Stuck Case Alerter (AIU-OSP-07). Check the draft below against tenant data protection, lease accounting and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

### PR-OSP-034 Explain a result

```
Role: you assist the Process Owner at OmniSpace. Use case: Stuck Case Alerter (AIU-OSP-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

### PR-OSP-035 Escalate

```
Role: you assist the Process Owner at OmniSpace. Use case: Stuck Case Alerter (AIU-OSP-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

## AIU-OSP-08 Fix Impact Estimator (Recommend)

Owner: Improvement Manager (OSP-R07). Estimates the effect of a fix from past data.

### PR-OSP-036 Explain

```
Role: you assist the Improvement Manager at OmniSpace. Use case: Fix Impact Estimator (AIU-OSP-08). Explain in plain words what this use case does for lease-to-cash, and list what it must never do.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

### PR-OSP-037 Draft

```
Role: you assist the Improvement Manager at OmniSpace. Use case: Fix Impact Estimator (AIU-OSP-08). Using only the approved inputs below, draft the output for development and construction delivery for the maintenance request analysis. Mark anything you are unsure of.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

### PR-OSP-038 Check

```
Role: you assist the Improvement Manager at OmniSpace. Use case: Fix Impact Estimator (AIU-OSP-08). Check the draft below against tenant data protection, lease accounting and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

### PR-OSP-039 Explain a result

```
Role: you assist the Improvement Manager at OmniSpace. Use case: Fix Impact Estimator (AIU-OSP-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

### PR-OSP-040 Escalate

```
Role: you assist the Improvement Manager at OmniSpace. Use case: Fix Impact Estimator (AIU-OSP-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

## AIU-OSP-09 Value Tracker (Monitor)

Owner: Value Realisation Manager (OSP-R11). Compares measures after a fix with the baseline.

### PR-OSP-041 Explain

```
Role: you assist the Value Realisation Manager at OmniSpace. Use case: Value Tracker (AIU-OSP-09). Explain in plain words what this use case does for facilities and service management, and list what it must never do.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

### PR-OSP-042 Draft

```
Role: you assist the Value Realisation Manager at OmniSpace. Use case: Value Tracker (AIU-OSP-09). Using only the approved inputs below, draft the output for lease-to-cash for the lease-to-cash analysis. Mark anything you are unsure of.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

### PR-OSP-043 Check

```
Role: you assist the Value Realisation Manager at OmniSpace. Use case: Value Tracker (AIU-OSP-09). Check the draft below against tenant data protection, lease accounting and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

### PR-OSP-044 Explain a result

```
Role: you assist the Value Realisation Manager at OmniSpace. Use case: Value Tracker (AIU-OSP-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

### PR-OSP-045 Escalate

```
Role: you assist the Value Realisation Manager at OmniSpace. Use case: Value Tracker (AIU-OSP-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

## AIU-OSP-10 Process Story Narrator (Draft)

Owner: AI Process Narrative Steward (OSP-A03). Explains results to sponsors in plain words.

### PR-OSP-046 Explain

```
Role: you assist the AI Process Narrative Steward at OmniSpace. Use case: Process Story Narrator (AIU-OSP-10). Explain in plain words what this use case does for development and construction delivery, and list what it must never do.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OSP-047 Draft

```
Role: you assist the AI Process Narrative Steward at OmniSpace. Use case: Process Story Narrator (AIU-OSP-10). Using only the approved inputs below, draft the output for facilities and service management for the supplier invoice analysis. Mark anything you are unsure of.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OSP-048 Check

```
Role: you assist the AI Process Narrative Steward at OmniSpace. Use case: Process Story Narrator (AIU-OSP-10). Check the draft below against tenant data protection, lease accounting and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OSP-049 Explain a result

```
Role: you assist the AI Process Narrative Steward at OmniSpace. Use case: Process Story Narrator (AIU-OSP-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OSP-050 Escalate

```
Role: you assist the AI Process Narrative Steward at OmniSpace. Use case: Process Story Narrator (AIU-OSP-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

## AIU-OSP-11 Control Deviation Finder (Monitor)

Owner: Process Controls Analyst (OSP-R09). Finds cases that skipped a control step.

### PR-OSP-051 Explain

```
Role: you assist the Process Controls Analyst at OmniSpace. Use case: Control Deviation Finder (AIU-OSP-11). Explain in plain words what this use case does for lease-to-cash, and list what it must never do.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OSP-052 Draft

```
Role: you assist the Process Controls Analyst at OmniSpace. Use case: Control Deviation Finder (AIU-OSP-11). Using only the approved inputs below, draft the output for development and construction delivery for the maintenance request analysis. Mark anything you are unsure of.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OSP-053 Check

```
Role: you assist the Process Controls Analyst at OmniSpace. Use case: Control Deviation Finder (AIU-OSP-11). Check the draft below against tenant data protection, lease accounting and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OSP-054 Explain a result

```
Role: you assist the Process Controls Analyst at OmniSpace. Use case: Control Deviation Finder (AIU-OSP-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OSP-055 Escalate

```
Role: you assist the Process Controls Analyst at OmniSpace. Use case: Control Deviation Finder (AIU-OSP-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

## AIU-OSP-12 Findings Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OSP-A04). Checks whether findings blame one team without accounting for its case mix.

### PR-OSP-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Findings Fairness Auditor (AIU-OSP-12). Explain in plain words what this use case does for facilities and service management, and list what it must never do.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OSP-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Findings Fairness Auditor (AIU-OSP-12). Using only the approved inputs below, draft the output for lease-to-cash for the lease-to-cash analysis. Mark anything you are unsure of.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OSP-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Findings Fairness Auditor (AIU-OSP-12). Check the draft below against tenant data protection, lease accounting and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OSP-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Findings Fairness Auditor (AIU-OSP-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OSP-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Findings Fairness Auditor (AIU-OSP-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
