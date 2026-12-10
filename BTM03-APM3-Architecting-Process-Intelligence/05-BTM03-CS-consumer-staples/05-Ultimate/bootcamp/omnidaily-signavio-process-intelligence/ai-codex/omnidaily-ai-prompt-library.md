# OmniDaily AI prompt library (BTM03)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-ODG-01 Insight Finder (Recommend)

Owner: AI Insight Assistant Owner (ODG-A01). Finds patterns in the event log that explain delays or rework.

### PR-ODG-001 Explain

```
Role: you assist the AI Insight Assistant Owner at OmniDaily. Use case: Insight Finder (AIU-ODG-01). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-ODG-002 Draft

```
Role: you assist the AI Insight Assistant Owner at OmniDaily. Use case: Insight Finder (AIU-ODG-01). Using only the approved inputs below, draft the output for quality, recall and food safety for the quality release analysis. Mark anything you are unsure of.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-ODG-003 Check

```
Role: you assist the AI Insight Assistant Owner at OmniDaily. Use case: Insight Finder (AIU-ODG-01). Check the draft below against food safety records, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-ODG-004 Explain a result

```
Role: you assist the AI Insight Assistant Owner at OmniDaily. Use case: Insight Finder (AIU-ODG-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

### PR-ODG-005 Escalate

```
Role: you assist the AI Insight Assistant Owner at OmniDaily. Use case: Insight Finder (AIU-ODG-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a process. The analyst checks with data.

Human check: AI Insight Assistant Owner reviews the output before any use.

## AIU-ODG-02 Question Answerer (Draft)

Owner: Process Mining Analyst (ODG-R03). Answers plain-language questions about the process from the analysis.

### PR-ODG-006 Explain

```
Role: you assist the Process Mining Analyst at OmniDaily. Use case: Question Answerer (AIU-ODG-02). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

### PR-ODG-007 Draft

```
Role: you assist the Process Mining Analyst at OmniDaily. Use case: Question Answerer (AIU-ODG-02). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for the promotion claim analysis. Mark anything you are unsure of.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

### PR-ODG-008 Check

```
Role: you assist the Process Mining Analyst at OmniDaily. Use case: Question Answerer (AIU-ODG-02). Check the draft below against food safety records, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

### PR-ODG-009 Explain a result

```
Role: you assist the Process Mining Analyst at OmniDaily. Use case: Question Answerer (AIU-ODG-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

### PR-ODG-010 Escalate

```
Role: you assist the Process Mining Analyst at OmniDaily. Use case: Question Answerer (AIU-ODG-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish an answer. The analyst reviews.

Human check: Process Mining Analyst reviews the output before any use.

## AIU-ODG-03 Data Quality Watcher (Monitor)

Owner: Data Engineer (ODG-R04). Finds missing, duplicate or out-of-order events after each load.

### PR-ODG-011 Explain

```
Role: you assist the Data Engineer at OmniDaily. Use case: Data Quality Watcher (AIU-ODG-03). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

### PR-ODG-012 Draft

```
Role: you assist the Data Engineer at OmniDaily. Use case: Data Quality Watcher (AIU-ODG-03). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for the order-to-delivery analysis. Mark anything you are unsure of.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

### PR-ODG-013 Check

```
Role: you assist the Data Engineer at OmniDaily. Use case: Data Quality Watcher (AIU-ODG-03). Check the draft below against food safety records, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

### PR-ODG-014 Explain a result

```
Role: you assist the Data Engineer at OmniDaily. Use case: Data Quality Watcher (AIU-ODG-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

### PR-ODG-015 Escalate

```
Role: you assist the Data Engineer at OmniDaily. Use case: Data Quality Watcher (AIU-ODG-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change data. Alerts only.

Human check: Data Engineer reviews the output before any use.

## AIU-ODG-04 Personal Data Detector (Monitor)

Owner: Data Protection Officer (ODG-R08). Finds unmasked personal data in event logs.

### PR-ODG-016 Explain

```
Role: you assist the Data Protection Officer at OmniDaily. Use case: Personal Data Detector (AIU-ODG-04). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

### PR-ODG-017 Draft

```
Role: you assist the Data Protection Officer at OmniDaily. Use case: Personal Data Detector (AIU-ODG-04). Using only the approved inputs below, draft the output for quality, recall and food safety for the quality release analysis. Mark anything you are unsure of.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

### PR-ODG-018 Check

```
Role: you assist the Data Protection Officer at OmniDaily. Use case: Personal Data Detector (AIU-ODG-04). Check the draft below against food safety records, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

### PR-ODG-019 Explain a result

```
Role: you assist the Data Protection Officer at OmniDaily. Use case: Personal Data Detector (AIU-ODG-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

### PR-ODG-020 Escalate

```
Role: you assist the Data Protection Officer at OmniDaily. Use case: Personal Data Detector (AIU-ODG-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: delete data. Blocks and alerts.

Human check: Data Protection Officer reviews the output before any use.

## AIU-ODG-05 Conformance Explainer (Draft)

Owner: Business Process Architect (ODG-R05). Explains in plain words how real cases differ from the model.

### PR-ODG-021 Explain

```
Role: you assist the Business Process Architect at OmniDaily. Use case: Conformance Explainer (AIU-ODG-05). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

### PR-ODG-022 Draft

```
Role: you assist the Business Process Architect at OmniDaily. Use case: Conformance Explainer (AIU-ODG-05). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for the promotion claim analysis. Mark anything you are unsure of.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

### PR-ODG-023 Check

```
Role: you assist the Business Process Architect at OmniDaily. Use case: Conformance Explainer (AIU-ODG-05). Check the draft below against food safety records, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

### PR-ODG-024 Explain a result

```
Role: you assist the Business Process Architect at OmniDaily. Use case: Conformance Explainer (AIU-ODG-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

### PR-ODG-025 Escalate

```
Role: you assist the Business Process Architect at OmniDaily. Use case: Conformance Explainer (AIU-ODG-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change the model. Uses analysis only.

Human check: Business Process Architect reviews the output before any use.

## AIU-ODG-06 Root Cause Ranker (Recommend)

Owner: AI Root Cause Reviewer (ODG-A02). Ranks likely causes by cases affected and value.

### PR-ODG-026 Explain

```
Role: you assist the AI Root Cause Reviewer at OmniDaily. Use case: Root Cause Ranker (AIU-ODG-06). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

### PR-ODG-027 Draft

```
Role: you assist the AI Root Cause Reviewer at OmniDaily. Use case: Root Cause Ranker (AIU-ODG-06). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for the order-to-delivery analysis. Mark anything you are unsure of.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

### PR-ODG-028 Check

```
Role: you assist the AI Root Cause Reviewer at OmniDaily. Use case: Root Cause Ranker (AIU-ODG-06). Check the draft below against food safety records, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

### PR-ODG-029 Explain a result

```
Role: you assist the AI Root Cause Reviewer at OmniDaily. Use case: Root Cause Ranker (AIU-ODG-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

### PR-ODG-030 Escalate

```
Role: you assist the AI Root Cause Reviewer at OmniDaily. Use case: Root Cause Ranker (AIU-ODG-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a fix. The owner decides.

Human check: AI Root Cause Reviewer reviews the output before any use.

## AIU-ODG-07 Stuck Case Alerter (Monitor)

Owner: Process Owner (ODG-R02). Alerts the owner when cases wait too long.

### PR-ODG-031 Explain

```
Role: you assist the Process Owner at OmniDaily. Use case: Stuck Case Alerter (AIU-ODG-07). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

### PR-ODG-032 Draft

```
Role: you assist the Process Owner at OmniDaily. Use case: Stuck Case Alerter (AIU-ODG-07). Using only the approved inputs below, draft the output for quality, recall and food safety for the quality release analysis. Mark anything you are unsure of.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

### PR-ODG-033 Check

```
Role: you assist the Process Owner at OmniDaily. Use case: Stuck Case Alerter (AIU-ODG-07). Check the draft below against food safety records, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

### PR-ODG-034 Explain a result

```
Role: you assist the Process Owner at OmniDaily. Use case: Stuck Case Alerter (AIU-ODG-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

### PR-ODG-035 Escalate

```
Role: you assist the Process Owner at OmniDaily. Use case: Stuck Case Alerter (AIU-ODG-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a case. The owner acts in the source system.

Human check: Process Owner reviews the output before any use.

## AIU-ODG-08 Fix Impact Estimator (Recommend)

Owner: Improvement Manager (ODG-R07). Estimates the effect of a fix from past data.

### PR-ODG-036 Explain

```
Role: you assist the Improvement Manager at OmniDaily. Use case: Fix Impact Estimator (AIU-ODG-08). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

### PR-ODG-037 Draft

```
Role: you assist the Improvement Manager at OmniDaily. Use case: Fix Impact Estimator (AIU-ODG-08). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for the promotion claim analysis. Mark anything you are unsure of.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

### PR-ODG-038 Check

```
Role: you assist the Improvement Manager at OmniDaily. Use case: Fix Impact Estimator (AIU-ODG-08). Check the draft below against food safety records, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

### PR-ODG-039 Explain a result

```
Role: you assist the Improvement Manager at OmniDaily. Use case: Fix Impact Estimator (AIU-ODG-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

### PR-ODG-040 Escalate

```
Role: you assist the Improvement Manager at OmniDaily. Use case: Fix Impact Estimator (AIU-ODG-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: claim a benefit. Labelled as estimate.

Human check: Improvement Manager reviews the output before any use.

## AIU-ODG-09 Value Tracker (Monitor)

Owner: Value Realisation Manager (ODG-R11). Compares measures after a fix with the baseline.

### PR-ODG-041 Explain

```
Role: you assist the Value Realisation Manager at OmniDaily. Use case: Value Tracker (AIU-ODG-09). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

### PR-ODG-042 Draft

```
Role: you assist the Value Realisation Manager at OmniDaily. Use case: Value Tracker (AIU-ODG-09). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for the order-to-delivery analysis. Mark anything you are unsure of.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

### PR-ODG-043 Check

```
Role: you assist the Value Realisation Manager at OmniDaily. Use case: Value Tracker (AIU-ODG-09). Check the draft below against food safety records, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

### PR-ODG-044 Explain a result

```
Role: you assist the Value Realisation Manager at OmniDaily. Use case: Value Tracker (AIU-ODG-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

### PR-ODG-045 Escalate

```
Role: you assist the Value Realisation Manager at OmniDaily. Use case: Value Tracker (AIU-ODG-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: claim a benefit. Reports measured values only.

Human check: Value Realisation Manager reviews the output before any use.

## AIU-ODG-10 Process Story Narrator (Draft)

Owner: AI Process Narrative Steward (ODG-A03). Explains results to sponsors in plain words.

### PR-ODG-046 Explain

```
Role: you assist the AI Process Narrative Steward at OmniDaily. Use case: Process Story Narrator (AIU-ODG-10). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-ODG-047 Draft

```
Role: you assist the AI Process Narrative Steward at OmniDaily. Use case: Process Story Narrator (AIU-ODG-10). Using only the approved inputs below, draft the output for quality, recall and food safety for the quality release analysis. Mark anything you are unsure of.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-ODG-048 Check

```
Role: you assist the AI Process Narrative Steward at OmniDaily. Use case: Process Story Narrator (AIU-ODG-10). Check the draft below against food safety records, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-ODG-049 Explain a result

```
Role: you assist the AI Process Narrative Steward at OmniDaily. Use case: Process Story Narrator (AIU-ODG-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

### PR-ODG-050 Escalate

```
Role: you assist the AI Process Narrative Steward at OmniDaily. Use case: Process Story Narrator (AIU-ODG-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Process Narrative Steward reviews the output before any use.

## AIU-ODG-11 Control Deviation Finder (Monitor)

Owner: Process Controls Analyst (ODG-R09). Finds cases that skipped a control step.

### PR-ODG-051 Explain

```
Role: you assist the Process Controls Analyst at OmniDaily. Use case: Control Deviation Finder (AIU-ODG-11). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-ODG-052 Draft

```
Role: you assist the Process Controls Analyst at OmniDaily. Use case: Control Deviation Finder (AIU-ODG-11). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for the promotion claim analysis. Mark anything you are unsure of.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-ODG-053 Check

```
Role: you assist the Process Controls Analyst at OmniDaily. Use case: Control Deviation Finder (AIU-ODG-11). Check the draft below against food safety records, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-ODG-054 Explain a result

```
Role: you assist the Process Controls Analyst at OmniDaily. Use case: Control Deviation Finder (AIU-ODG-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

### PR-ODG-055 Escalate

```
Role: you assist the Process Controls Analyst at OmniDaily. Use case: Control Deviation Finder (AIU-ODG-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a control. Reports to the owner.

Human check: Process Controls Analyst reviews the output before any use.

## AIU-ODG-12 Findings Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (ODG-A04). Checks whether findings blame one team without accounting for its case mix.

### PR-ODG-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Findings Fairness Auditor (AIU-ODG-12). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Findings Fairness Auditor (AIU-ODG-12). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for the order-to-delivery analysis. Mark anything you are unsure of.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Findings Fairness Auditor (AIU-ODG-12). Check the draft below against food safety records, personal data masking and the analysis charter. List each problem with the line it affects.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Findings Fairness Auditor (AIU-ODG-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Findings Fairness Auditor (AIU-ODG-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a finding. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
