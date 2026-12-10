# OmniHealth AI prompt library (BTM11)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OHS-01 Use Case Scorer (Recommend)

Owner: AI Use Case Assistant Owner (OHS-A01). Suggests value and risk scores for a use case idea.

### PR-OHS-001 Explain

```
Role: you assist the AI Use Case Assistant Owner at OmniHealth. Use case: Use Case Scorer (AIU-OHS-01). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: approve a use case. The council decides.

Human check: AI Use Case Assistant Owner reviews the output before any use.

### PR-OHS-002 Draft

```
Role: you assist the AI Use Case Assistant Owner at OmniHealth. Use case: Use Case Scorer (AIU-OHS-01). Using only the approved inputs below, draft the output for finance, billing and claims for the invoice matching assistant. Mark anything you are unsure of.
```

Guardrail: Never: approve a use case. The council decides.

Human check: AI Use Case Assistant Owner reviews the output before any use.

### PR-OHS-003 Check

```
Role: you assist the AI Use Case Assistant Owner at OmniHealth. Use case: Use Case Scorer (AIU-OHS-01). Check the draft below against patient safety, patient data protection, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: approve a use case. The council decides.

Human check: AI Use Case Assistant Owner reviews the output before any use.

### PR-OHS-004 Explain a result

```
Role: you assist the AI Use Case Assistant Owner at OmniHealth. Use case: Use Case Scorer (AIU-OHS-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a use case. The council decides.

Human check: AI Use Case Assistant Owner reviews the output before any use.

### PR-OHS-005 Escalate

```
Role: you assist the AI Use Case Assistant Owner at OmniHealth. Use case: Use Case Scorer (AIU-OHS-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a use case. The council decides.

Human check: AI Use Case Assistant Owner reviews the output before any use.

## AIU-OHS-02 Embedded Feature Finder (Recommend)

Owner: AI Solution Architect (OHS-R04). Finds embedded SAP AI features that match an idea.

### PR-OHS-006 Explain

```
Role: you assist the AI Solution Architect at OmniHealth. Use case: Embedded Feature Finder (AIU-OHS-02). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: switch on a feature. The owner decides.

Human check: AI Solution Architect reviews the output before any use.

### PR-OHS-007 Draft

```
Role: you assist the AI Solution Architect at OmniHealth. Use case: Embedded Feature Finder (AIU-OHS-02). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the policy search copilot. Mark anything you are unsure of.
```

Guardrail: Never: switch on a feature. The owner decides.

Human check: AI Solution Architect reviews the output before any use.

### PR-OHS-008 Check

```
Role: you assist the AI Solution Architect at OmniHealth. Use case: Embedded Feature Finder (AIU-OHS-02). Check the draft below against patient safety, patient data protection, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: switch on a feature. The owner decides.

Human check: AI Solution Architect reviews the output before any use.

### PR-OHS-009 Explain a result

```
Role: you assist the AI Solution Architect at OmniHealth. Use case: Embedded Feature Finder (AIU-OHS-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: switch on a feature. The owner decides.

Human check: AI Solution Architect reviews the output before any use.

### PR-OHS-010 Escalate

```
Role: you assist the AI Solution Architect at OmniHealth. Use case: Embedded Feature Finder (AIU-OHS-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: switch on a feature. The owner decides.

Human check: AI Solution Architect reviews the output before any use.

## AIU-OHS-03 Agent Action Watcher (Monitor)

Owner: AI Agent Action Reviewer (OHS-A02). Finds agent actions outside their allowed list.

### PR-OHS-011 Explain

```
Role: you assist the AI Agent Action Reviewer at OmniHealth. Use case: Agent Action Watcher (AIU-OHS-03). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: change an agent. Pauses and alerts.

Human check: AI Agent Action Reviewer reviews the output before any use.

### PR-OHS-012 Draft

```
Role: you assist the AI Agent Action Reviewer at OmniHealth. Use case: Agent Action Watcher (AIU-OHS-03). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the supply ordering agent. Mark anything you are unsure of.
```

Guardrail: Never: change an agent. Pauses and alerts.

Human check: AI Agent Action Reviewer reviews the output before any use.

### PR-OHS-013 Check

```
Role: you assist the AI Agent Action Reviewer at OmniHealth. Use case: Agent Action Watcher (AIU-OHS-03). Check the draft below against patient safety, patient data protection, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: change an agent. Pauses and alerts.

Human check: AI Agent Action Reviewer reviews the output before any use.

### PR-OHS-014 Explain a result

```
Role: you assist the AI Agent Action Reviewer at OmniHealth. Use case: Agent Action Watcher (AIU-OHS-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change an agent. Pauses and alerts.

Human check: AI Agent Action Reviewer reviews the output before any use.

### PR-OHS-015 Escalate

```
Role: you assist the AI Agent Action Reviewer at OmniHealth. Use case: Agent Action Watcher (AIU-OHS-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change an agent. Pauses and alerts.

Human check: AI Agent Action Reviewer reviews the output before any use.

## AIU-OHS-04 Source Freshness Watcher (Monitor)

Owner: Knowledge Owner (OHS-R06). Finds knowledge documents past their review date.

### PR-OHS-016 Explain

```
Role: you assist the Knowledge Owner at OmniHealth. Use case: Source Freshness Watcher (AIU-OHS-04). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: remove a document. Alerts the owner.

Human check: Knowledge Owner reviews the output before any use.

### PR-OHS-017 Draft

```
Role: you assist the Knowledge Owner at OmniHealth. Use case: Source Freshness Watcher (AIU-OHS-04). Using only the approved inputs below, draft the output for finance, billing and claims for the invoice matching assistant. Mark anything you are unsure of.
```

Guardrail: Never: remove a document. Alerts the owner.

Human check: Knowledge Owner reviews the output before any use.

### PR-OHS-018 Check

```
Role: you assist the Knowledge Owner at OmniHealth. Use case: Source Freshness Watcher (AIU-OHS-04). Check the draft below against patient safety, patient data protection, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: remove a document. Alerts the owner.

Human check: Knowledge Owner reviews the output before any use.

### PR-OHS-019 Explain a result

```
Role: you assist the Knowledge Owner at OmniHealth. Use case: Source Freshness Watcher (AIU-OHS-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: remove a document. Alerts the owner.

Human check: Knowledge Owner reviews the output before any use.

### PR-OHS-020 Escalate

```
Role: you assist the Knowledge Owner at OmniHealth. Use case: Source Freshness Watcher (AIU-OHS-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: remove a document. Alerts the owner.

Human check: Knowledge Owner reviews the output before any use.

## AIU-OHS-05 Answer Citation Checker (Monitor)

Owner: AI Answer Quality Steward (OHS-A03). Checks that answers cite approved sources.

### PR-OHS-021 Explain

```
Role: you assist the AI Answer Quality Steward at OmniHealth. Use case: Answer Citation Checker (AIU-OHS-05). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: change an answer rule. Reports only.

Human check: AI Answer Quality Steward reviews the output before any use.

### PR-OHS-022 Draft

```
Role: you assist the AI Answer Quality Steward at OmniHealth. Use case: Answer Citation Checker (AIU-OHS-05). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the policy search copilot. Mark anything you are unsure of.
```

Guardrail: Never: change an answer rule. Reports only.

Human check: AI Answer Quality Steward reviews the output before any use.

### PR-OHS-023 Check

```
Role: you assist the AI Answer Quality Steward at OmniHealth. Use case: Answer Citation Checker (AIU-OHS-05). Check the draft below against patient safety, patient data protection, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: change an answer rule. Reports only.

Human check: AI Answer Quality Steward reviews the output before any use.

### PR-OHS-024 Explain a result

```
Role: you assist the AI Answer Quality Steward at OmniHealth. Use case: Answer Citation Checker (AIU-OHS-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change an answer rule. Reports only.

Human check: AI Answer Quality Steward reviews the output before any use.

### PR-OHS-025 Escalate

```
Role: you assist the AI Answer Quality Steward at OmniHealth. Use case: Answer Citation Checker (AIU-OHS-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change an answer rule. Reports only.

Human check: AI Answer Quality Steward reviews the output before any use.

## AIU-OHS-06 Test Case Drafter (Draft)

Owner: AI Evaluation Lead (OHS-R07). Drafts hard and unusual test cases for a use case.

### PR-OHS-026 Explain

```
Role: you assist the AI Evaluation Lead at OmniHealth. Use case: Test Case Drafter (AIU-OHS-06). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: sign off an evaluation. The lead reviews.

Human check: AI Evaluation Lead reviews the output before any use.

### PR-OHS-027 Draft

```
Role: you assist the AI Evaluation Lead at OmniHealth. Use case: Test Case Drafter (AIU-OHS-06). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the supply ordering agent. Mark anything you are unsure of.
```

Guardrail: Never: sign off an evaluation. The lead reviews.

Human check: AI Evaluation Lead reviews the output before any use.

### PR-OHS-028 Check

```
Role: you assist the AI Evaluation Lead at OmniHealth. Use case: Test Case Drafter (AIU-OHS-06). Check the draft below against patient safety, patient data protection, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: sign off an evaluation. The lead reviews.

Human check: AI Evaluation Lead reviews the output before any use.

### PR-OHS-029 Explain a result

```
Role: you assist the AI Evaluation Lead at OmniHealth. Use case: Test Case Drafter (AIU-OHS-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: sign off an evaluation. The lead reviews.

Human check: AI Evaluation Lead reviews the output before any use.

### PR-OHS-030 Escalate

```
Role: you assist the AI Evaluation Lead at OmniHealth. Use case: Test Case Drafter (AIU-OHS-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: sign off an evaluation. The lead reviews.

Human check: AI Evaluation Lead reviews the output before any use.

## AIU-OHS-07 Misuse Attempt Detector (Monitor)

Owner: AI Security Architect (OHS-R11). Finds prompts trying to trick AI into unsafe actions.

### PR-OHS-031 Explain

```
Role: you assist the AI Security Architect at OmniHealth. Use case: Misuse Attempt Detector (AIU-OHS-07). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: block a user. Alerts security.

Human check: AI Security Architect reviews the output before any use.

### PR-OHS-032 Draft

```
Role: you assist the AI Security Architect at OmniHealth. Use case: Misuse Attempt Detector (AIU-OHS-07). Using only the approved inputs below, draft the output for finance, billing and claims for the invoice matching assistant. Mark anything you are unsure of.
```

Guardrail: Never: block a user. Alerts security.

Human check: AI Security Architect reviews the output before any use.

### PR-OHS-033 Check

```
Role: you assist the AI Security Architect at OmniHealth. Use case: Misuse Attempt Detector (AIU-OHS-07). Check the draft below against patient safety, patient data protection, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: block a user. Alerts security.

Human check: AI Security Architect reviews the output before any use.

### PR-OHS-034 Explain a result

```
Role: you assist the AI Security Architect at OmniHealth. Use case: Misuse Attempt Detector (AIU-OHS-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: block a user. Alerts security.

Human check: AI Security Architect reviews the output before any use.

### PR-OHS-035 Escalate

```
Role: you assist the AI Security Architect at OmniHealth. Use case: Misuse Attempt Detector (AIU-OHS-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: block a user. Alerts security.

Human check: AI Security Architect reviews the output before any use.

## AIU-OHS-08 Feedback Summariser (Draft)

Owner: Change and Adoption Lead (OHS-R09). Summarises user feedback on Joule answers.

### PR-OHS-036 Explain

```
Role: you assist the Change and Adoption Lead at OmniHealth. Use case: Feedback Summariser (AIU-OHS-08). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: change a rollout. Uses supplied feedback only.

Human check: Change and Adoption Lead reviews the output before any use.

### PR-OHS-037 Draft

```
Role: you assist the Change and Adoption Lead at OmniHealth. Use case: Feedback Summariser (AIU-OHS-08). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the policy search copilot. Mark anything you are unsure of.
```

Guardrail: Never: change a rollout. Uses supplied feedback only.

Human check: Change and Adoption Lead reviews the output before any use.

### PR-OHS-038 Check

```
Role: you assist the Change and Adoption Lead at OmniHealth. Use case: Feedback Summariser (AIU-OHS-08). Check the draft below against patient safety, patient data protection, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: change a rollout. Uses supplied feedback only.

Human check: Change and Adoption Lead reviews the output before any use.

### PR-OHS-039 Explain a result

```
Role: you assist the Change and Adoption Lead at OmniHealth. Use case: Feedback Summariser (AIU-OHS-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rollout. Uses supplied feedback only.

Human check: Change and Adoption Lead reviews the output before any use.

### PR-OHS-040 Escalate

```
Role: you assist the Change and Adoption Lead at OmniHealth. Use case: Feedback Summariser (AIU-OHS-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rollout. Uses supplied feedback only.

Human check: Change and Adoption Lead reviews the output before any use.

## AIU-OHS-09 Personal Data Detector (Monitor)

Owner: Data Protection Officer (OHS-R10). Finds personal data in prompts where it is not allowed.

### PR-OHS-041 Explain

```
Role: you assist the Data Protection Officer at OmniHealth. Use case: Personal Data Detector (AIU-OHS-09). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: change access. Alerts the officer.

Human check: Data Protection Officer reviews the output before any use.

### PR-OHS-042 Draft

```
Role: you assist the Data Protection Officer at OmniHealth. Use case: Personal Data Detector (AIU-OHS-09). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the supply ordering agent. Mark anything you are unsure of.
```

Guardrail: Never: change access. Alerts the officer.

Human check: Data Protection Officer reviews the output before any use.

### PR-OHS-043 Check

```
Role: you assist the Data Protection Officer at OmniHealth. Use case: Personal Data Detector (AIU-OHS-09). Check the draft below against patient safety, patient data protection, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Alerts the officer.

Human check: Data Protection Officer reviews the output before any use.

### PR-OHS-044 Explain a result

```
Role: you assist the Data Protection Officer at OmniHealth. Use case: Personal Data Detector (AIU-OHS-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Alerts the officer.

Human check: Data Protection Officer reviews the output before any use.

### PR-OHS-045 Escalate

```
Role: you assist the Data Protection Officer at OmniHealth. Use case: Personal Data Detector (AIU-OHS-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Alerts the officer.

Human check: Data Protection Officer reviews the output before any use.

## AIU-OHS-10 Value Tracker (Monitor)

Owner: AI Product Owner (OHS-R03). Compares time saved with the use case target.

### PR-OHS-046 Explain

```
Role: you assist the AI Product Owner at OmniHealth. Use case: Value Tracker (AIU-OHS-10). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: turn off a feature. Reports to the owner.

Human check: AI Product Owner reviews the output before any use.

### PR-OHS-047 Draft

```
Role: you assist the AI Product Owner at OmniHealth. Use case: Value Tracker (AIU-OHS-10). Using only the approved inputs below, draft the output for finance, billing and claims for the invoice matching assistant. Mark anything you are unsure of.
```

Guardrail: Never: turn off a feature. Reports to the owner.

Human check: AI Product Owner reviews the output before any use.

### PR-OHS-048 Check

```
Role: you assist the AI Product Owner at OmniHealth. Use case: Value Tracker (AIU-OHS-10). Check the draft below against patient safety, patient data protection, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: turn off a feature. Reports to the owner.

Human check: AI Product Owner reviews the output before any use.

### PR-OHS-049 Explain a result

```
Role: you assist the AI Product Owner at OmniHealth. Use case: Value Tracker (AIU-OHS-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: turn off a feature. Reports to the owner.

Human check: AI Product Owner reviews the output before any use.

### PR-OHS-050 Escalate

```
Role: you assist the AI Product Owner at OmniHealth. Use case: Value Tracker (AIU-OHS-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: turn off a feature. Reports to the owner.

Human check: AI Product Owner reviews the output before any use.

## AIU-OHS-11 Agent Design Drafter (Draft)

Owner: AI Solution Architect (OHS-R04). Drafts an agent design with allowed and forbidden actions.

### PR-OHS-051 Explain

```
Role: you assist the AI Solution Architect at OmniHealth. Use case: Agent Design Drafter (AIU-OHS-11). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: approve an agent. The council approves.

Human check: AI Solution Architect reviews the output before any use.

### PR-OHS-052 Draft

```
Role: you assist the AI Solution Architect at OmniHealth. Use case: Agent Design Drafter (AIU-OHS-11). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the policy search copilot. Mark anything you are unsure of.
```

Guardrail: Never: approve an agent. The council approves.

Human check: AI Solution Architect reviews the output before any use.

### PR-OHS-053 Check

```
Role: you assist the AI Solution Architect at OmniHealth. Use case: Agent Design Drafter (AIU-OHS-11). Check the draft below against patient safety, patient data protection, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: approve an agent. The council approves.

Human check: AI Solution Architect reviews the output before any use.

### PR-OHS-054 Explain a result

```
Role: you assist the AI Solution Architect at OmniHealth. Use case: Agent Design Drafter (AIU-OHS-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve an agent. The council approves.

Human check: AI Solution Architect reviews the output before any use.

### PR-OHS-055 Escalate

```
Role: you assist the AI Solution Architect at OmniHealth. Use case: Agent Design Drafter (AIU-OHS-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve an agent. The council approves.

Human check: AI Solution Architect reviews the output before any use.

## AIU-OHS-12 AI Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OHS-A04). Checks whether AI results differ unfairly across groups.

### PR-OHS-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: AI Fairness Auditor (AIU-OHS-12). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: AI Fairness Auditor (AIU-OHS-12). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the supply ordering agent. Mark anything you are unsure of.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: AI Fairness Auditor (AIU-OHS-12). Check the draft below against patient safety, patient data protection, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: AI Fairness Auditor (AIU-OHS-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: AI Fairness Auditor (AIU-OHS-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
