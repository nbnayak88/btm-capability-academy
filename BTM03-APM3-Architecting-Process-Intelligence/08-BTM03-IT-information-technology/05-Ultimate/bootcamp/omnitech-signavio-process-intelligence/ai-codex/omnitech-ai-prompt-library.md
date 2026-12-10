# OmniTech AI prompt library (BTM03)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OTS-01 Insight Finder (Recommend)

Owner: AI Insight Assistant Owner (OTS-A01). Finds patterns in the event log that explain delays or rework.

### PR-OTS-001 Explain

```
Role: you assist the AI Insight Assistant Owner at OmniTech. Use case: Insight Finder (AIU-OTS-01). Explain in plain words what this use case does for service delivery and provisioning, and list what it must never do.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OTS-002 Draft

```
Role: you assist the AI Insight Assistant Owner at OmniTech. Use case: Insight Finder (AIU-OTS-01). Using only the approved inputs below, draft the output for partner and channel operations for the incident analysis. Mark anything you are unsure of.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OTS-003 Check

```
Role: you assist the AI Insight Assistant Owner at OmniTech. Use case: Insight Finder (AIU-OTS-01). Check the draft below against customer data separation, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OTS-004 Explain a result

```
Role: you assist the AI Insight Assistant Owner at OmniTech. Use case: Insight Finder (AIU-OTS-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-OTS-005 Escalate

```
Role: you assist the AI Insight Assistant Owner at OmniTech. Use case: Insight Finder (AIU-OTS-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

## AIU-OTS-02 Question Answerer (Draft)

Owner: Process Mining Analyst (OTS-R03). Answers plain-language questions about the process from the analysis.

### PR-OTS-006 Explain

```
Role: you assist the Process Mining Analyst at OmniTech. Use case: Question Answerer (AIU-OTS-02). Explain in plain words what this use case does for quote-to-cash for subscriptions, and list what it must never do.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OTS-007 Draft

```
Role: you assist the Process Mining Analyst at OmniTech. Use case: Question Answerer (AIU-OTS-02). Using only the approved inputs below, draft the output for service delivery and provisioning for the provisioning analysis. Mark anything you are unsure of.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OTS-008 Check

```
Role: you assist the Process Mining Analyst at OmniTech. Use case: Question Answerer (AIU-OTS-02). Check the draft below against customer data separation, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OTS-009 Explain a result

```
Role: you assist the Process Mining Analyst at OmniTech. Use case: Question Answerer (AIU-OTS-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

### PR-OTS-010 Escalate

```
Role: you assist the Process Mining Analyst at OmniTech. Use case: Question Answerer (AIU-OTS-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

## AIU-OTS-03 Data Quality Watcher (Monitor)

Owner: Data Engineer (OTS-R04). Finds missing, duplicate or out-of-order events after each load.

### PR-OTS-011 Explain

```
Role: you assist the Data Engineer at OmniTech. Use case: Data Quality Watcher (AIU-OTS-03). Explain in plain words what this use case does for partner and channel operations, and list what it must never do.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

### PR-OTS-012 Draft

```
Role: you assist the Data Engineer at OmniTech. Use case: Data Quality Watcher (AIU-OTS-03). Using only the approved inputs below, draft the output for quote-to-cash for subscriptions for the quote-to-cash analysis. Mark anything you are unsure of.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

### PR-OTS-013 Check

```
Role: you assist the Data Engineer at OmniTech. Use case: Data Quality Watcher (AIU-OTS-03). Check the draft below against customer data separation, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

### PR-OTS-014 Explain a result

```
Role: you assist the Data Engineer at OmniTech. Use case: Data Quality Watcher (AIU-OTS-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

### PR-OTS-015 Escalate

```
Role: you assist the Data Engineer at OmniTech. Use case: Data Quality Watcher (AIU-OTS-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

## AIU-OTS-04 Personal Data Detector (Monitor)

Owner: Data Protection Officer (OTS-R08). Finds unmasked personal data in event logs.

### PR-OTS-016 Explain

```
Role: you assist the Data Protection Officer at OmniTech. Use case: Personal Data Detector (AIU-OTS-04). Explain in plain words what this use case does for service delivery and provisioning, and list what it must never do.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

### PR-OTS-017 Draft

```
Role: you assist the Data Protection Officer at OmniTech. Use case: Personal Data Detector (AIU-OTS-04). Using only the approved inputs below, draft the output for partner and channel operations for the incident analysis. Mark anything you are unsure of.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

### PR-OTS-018 Check

```
Role: you assist the Data Protection Officer at OmniTech. Use case: Personal Data Detector (AIU-OTS-04). Check the draft below against customer data separation, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

### PR-OTS-019 Explain a result

```
Role: you assist the Data Protection Officer at OmniTech. Use case: Personal Data Detector (AIU-OTS-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

### PR-OTS-020 Escalate

```
Role: you assist the Data Protection Officer at OmniTech. Use case: Personal Data Detector (AIU-OTS-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

## AIU-OTS-05 Conformance Explainer (Draft)

Owner: Business Process Architect (OTS-R05). Explains in plain words how real cases differ from the model.

### PR-OTS-021 Explain

```
Role: you assist the Business Process Architect at OmniTech. Use case: Conformance Explainer (AIU-OTS-05). Explain in plain words what this use case does for quote-to-cash for subscriptions, and list what it must never do.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

### PR-OTS-022 Draft

```
Role: you assist the Business Process Architect at OmniTech. Use case: Conformance Explainer (AIU-OTS-05). Using only the approved inputs below, draft the output for service delivery and provisioning for the provisioning analysis. Mark anything you are unsure of.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

### PR-OTS-023 Check

```
Role: you assist the Business Process Architect at OmniTech. Use case: Conformance Explainer (AIU-OTS-05). Check the draft below against customer data separation, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

### PR-OTS-024 Explain a result

```
Role: you assist the Business Process Architect at OmniTech. Use case: Conformance Explainer (AIU-OTS-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

### PR-OTS-025 Escalate

```
Role: you assist the Business Process Architect at OmniTech. Use case: Conformance Explainer (AIU-OTS-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

## AIU-OTS-06 Root Cause Ranker (Recommend)

Owner: AI Root Cause Reviewer (OTS-A02). Ranks likely causes by cases affected and value.

### PR-OTS-026 Explain

```
Role: you assist the AI Root Cause Reviewer at OmniTech. Use case: Root Cause Ranker (AIU-OTS-06). Explain in plain words what this use case does for partner and channel operations, and list what it must never do.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

### PR-OTS-027 Draft

```
Role: you assist the AI Root Cause Reviewer at OmniTech. Use case: Root Cause Ranker (AIU-OTS-06). Using only the approved inputs below, draft the output for quote-to-cash for subscriptions for the quote-to-cash analysis. Mark anything you are unsure of.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

### PR-OTS-028 Check

```
Role: you assist the AI Root Cause Reviewer at OmniTech. Use case: Root Cause Ranker (AIU-OTS-06). Check the draft below against customer data separation, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

### PR-OTS-029 Explain a result

```
Role: you assist the AI Root Cause Reviewer at OmniTech. Use case: Root Cause Ranker (AIU-OTS-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

### PR-OTS-030 Escalate

```
Role: you assist the AI Root Cause Reviewer at OmniTech. Use case: Root Cause Ranker (AIU-OTS-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

## AIU-OTS-07 Stuck Case Alerter (Monitor)

Owner: Process Owner (OTS-R02). Alerts the owner when cases wait too long.

### PR-OTS-031 Explain

```
Role: you assist the Process Owner at OmniTech. Use case: Stuck Case Alerter (AIU-OTS-07). Explain in plain words what this use case does for service delivery and provisioning, and list what it must never do.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

### PR-OTS-032 Draft

```
Role: you assist the Process Owner at OmniTech. Use case: Stuck Case Alerter (AIU-OTS-07). Using only the approved inputs below, draft the output for partner and channel operations for the incident analysis. Mark anything you are unsure of.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

### PR-OTS-033 Check

```
Role: you assist the Process Owner at OmniTech. Use case: Stuck Case Alerter (AIU-OTS-07). Check the draft below against customer data separation, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

### PR-OTS-034 Explain a result

```
Role: you assist the Process Owner at OmniTech. Use case: Stuck Case Alerter (AIU-OTS-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

### PR-OTS-035 Escalate

```
Role: you assist the Process Owner at OmniTech. Use case: Stuck Case Alerter (AIU-OTS-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

## AIU-OTS-08 Fix Impact Estimator (Recommend)

Owner: Improvement Manager (OTS-R07). Estimates the effect of a fix from past data.

### PR-OTS-036 Explain

```
Role: you assist the Improvement Manager at OmniTech. Use case: Fix Impact Estimator (AIU-OTS-08). Explain in plain words what this use case does for quote-to-cash for subscriptions, and list what it must never do.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

### PR-OTS-037 Draft

```
Role: you assist the Improvement Manager at OmniTech. Use case: Fix Impact Estimator (AIU-OTS-08). Using only the approved inputs below, draft the output for service delivery and provisioning for the provisioning analysis. Mark anything you are unsure of.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

### PR-OTS-038 Check

```
Role: you assist the Improvement Manager at OmniTech. Use case: Fix Impact Estimator (AIU-OTS-08). Check the draft below against customer data separation, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

### PR-OTS-039 Explain a result

```
Role: you assist the Improvement Manager at OmniTech. Use case: Fix Impact Estimator (AIU-OTS-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

### PR-OTS-040 Escalate

```
Role: you assist the Improvement Manager at OmniTech. Use case: Fix Impact Estimator (AIU-OTS-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

## AIU-OTS-09 Value Tracker (Monitor)

Owner: Value Realisation Manager (OTS-R11). Compares measures after a fix with the baseline.

### PR-OTS-041 Explain

```
Role: you assist the Value Realisation Manager at OmniTech. Use case: Value Tracker (AIU-OTS-09). Explain in plain words what this use case does for partner and channel operations, and list what it must never do.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

### PR-OTS-042 Draft

```
Role: you assist the Value Realisation Manager at OmniTech. Use case: Value Tracker (AIU-OTS-09). Using only the approved inputs below, draft the output for quote-to-cash for subscriptions for the quote-to-cash analysis. Mark anything you are unsure of.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

### PR-OTS-043 Check

```
Role: you assist the Value Realisation Manager at OmniTech. Use case: Value Tracker (AIU-OTS-09). Check the draft below against customer data separation, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

### PR-OTS-044 Explain a result

```
Role: you assist the Value Realisation Manager at OmniTech. Use case: Value Tracker (AIU-OTS-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

### PR-OTS-045 Escalate

```
Role: you assist the Value Realisation Manager at OmniTech. Use case: Value Tracker (AIU-OTS-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

## AIU-OTS-10 Process Story Narrator (Draft)

Owner: AI Process Narrative Steward (OTS-A03). Explains results to sponsors in plain words.

### PR-OTS-046 Explain

```
Role: you assist the AI Process Narrative Steward at OmniTech. Use case: Process Story Narrator (AIU-OTS-10). Explain in plain words what this use case does for service delivery and provisioning, and list what it must never do.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OTS-047 Draft

```
Role: you assist the AI Process Narrative Steward at OmniTech. Use case: Process Story Narrator (AIU-OTS-10). Using only the approved inputs below, draft the output for partner and channel operations for the incident analysis. Mark anything you are unsure of.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OTS-048 Check

```
Role: you assist the AI Process Narrative Steward at OmniTech. Use case: Process Story Narrator (AIU-OTS-10). Check the draft below against customer data separation, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OTS-049 Explain a result

```
Role: you assist the AI Process Narrative Steward at OmniTech. Use case: Process Story Narrator (AIU-OTS-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-OTS-050 Escalate

```
Role: you assist the AI Process Narrative Steward at OmniTech. Use case: Process Story Narrator (AIU-OTS-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

## AIU-OTS-11 Control Deviation Finder (Monitor)

Owner: Process Controls Analyst (OTS-R09). Finds cases that skipped a control step.

### PR-OTS-051 Explain

```
Role: you assist the Process Controls Analyst at OmniTech. Use case: Control Deviation Finder (AIU-OTS-11). Explain in plain words what this use case does for quote-to-cash for subscriptions, and list what it must never do.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OTS-052 Draft

```
Role: you assist the Process Controls Analyst at OmniTech. Use case: Control Deviation Finder (AIU-OTS-11). Using only the approved inputs below, draft the output for service delivery and provisioning for the provisioning analysis. Mark anything you are unsure of.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OTS-053 Check

```
Role: you assist the Process Controls Analyst at OmniTech. Use case: Control Deviation Finder (AIU-OTS-11). Check the draft below against customer data separation, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OTS-054 Explain a result

```
Role: you assist the Process Controls Analyst at OmniTech. Use case: Control Deviation Finder (AIU-OTS-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-OTS-055 Escalate

```
Role: you assist the Process Controls Analyst at OmniTech. Use case: Control Deviation Finder (AIU-OTS-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

## AIU-OTS-12 Findings Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OTS-A04). Checks whether findings blame one team without accounting for its case mix.

### PR-OTS-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniTech. Use case: Findings Fairness Auditor (AIU-OTS-12). Explain in plain words what this use case does for partner and channel operations, and list what it must never do.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OTS-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniTech. Use case: Findings Fairness Auditor (AIU-OTS-12). Using only the approved inputs below, draft the output for quote-to-cash for subscriptions for the quote-to-cash analysis. Mark anything you are unsure of.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OTS-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniTech. Use case: Findings Fairness Auditor (AIU-OTS-12). Check the draft below against customer data separation, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OTS-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniTech. Use case: Findings Fairness Auditor (AIU-OTS-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OTS-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniTech. Use case: Findings Fairness Auditor (AIU-OTS-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
