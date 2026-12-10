# OmniCapital AI prompt library (BTM11)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OCF-01 Use Case Scorer (Recommend)

Owner: AI Use Case Assistant Owner (OCF-A01). Suggests value and risk scores for a use case idea.

### PR-OCF-001 Explain

```
Role: you assist the AI Use Case Assistant Owner at OmniCapital. Use case: Use Case Scorer (AIU-OCF-01). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: approve a use case. The council decides.

Human check: AI Use Case Assistant Owner reviews the output before any use.

### PR-OCF-002 Draft

```
Role: you assist the AI Use Case Assistant Owner at OmniCapital. Use case: Use Case Scorer (AIU-OCF-01). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the payment exception agent. Mark anything you are unsure of.
```

Guardrail: Never: approve a use case. The council decides.

Human check: AI Use Case Assistant Owner reviews the output before any use.

### PR-OCF-003 Check

```
Role: you assist the AI Use Case Assistant Owner at OmniCapital. Use case: Use Case Scorer (AIU-OCF-01). Check the draft below against banking regulation, model risk rules, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: approve a use case. The council decides.

Human check: AI Use Case Assistant Owner reviews the output before any use.

### PR-OCF-004 Explain a result

```
Role: you assist the AI Use Case Assistant Owner at OmniCapital. Use case: Use Case Scorer (AIU-OCF-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a use case. The council decides.

Human check: AI Use Case Assistant Owner reviews the output before any use.

### PR-OCF-005 Escalate

```
Role: you assist the AI Use Case Assistant Owner at OmniCapital. Use case: Use Case Scorer (AIU-OCF-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a use case. The council decides.

Human check: AI Use Case Assistant Owner reviews the output before any use.

## AIU-OCF-02 Embedded Feature Finder (Recommend)

Owner: AI Solution Architect (OCF-R04). Finds embedded SAP AI features that match an idea.

### PR-OCF-006 Explain

```
Role: you assist the AI Solution Architect at OmniCapital. Use case: Embedded Feature Finder (AIU-OCF-02). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: switch on a feature. The owner decides.

Human check: AI Solution Architect reviews the output before any use.

### PR-OCF-007 Draft

```
Role: you assist the AI Solution Architect at OmniCapital. Use case: Embedded Feature Finder (AIU-OCF-02). Using only the approved inputs below, draft the output for lending and servicing operations for the customer service copilot. Mark anything you are unsure of.
```

Guardrail: Never: switch on a feature. The owner decides.

Human check: AI Solution Architect reviews the output before any use.

### PR-OCF-008 Check

```
Role: you assist the AI Solution Architect at OmniCapital. Use case: Embedded Feature Finder (AIU-OCF-02). Check the draft below against banking regulation, model risk rules, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: switch on a feature. The owner decides.

Human check: AI Solution Architect reviews the output before any use.

### PR-OCF-009 Explain a result

```
Role: you assist the AI Solution Architect at OmniCapital. Use case: Embedded Feature Finder (AIU-OCF-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: switch on a feature. The owner decides.

Human check: AI Solution Architect reviews the output before any use.

### PR-OCF-010 Escalate

```
Role: you assist the AI Solution Architect at OmniCapital. Use case: Embedded Feature Finder (AIU-OCF-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: switch on a feature. The owner decides.

Human check: AI Solution Architect reviews the output before any use.

## AIU-OCF-03 Agent Action Watcher (Monitor)

Owner: AI Agent Action Reviewer (OCF-A02). Finds agent actions outside their allowed list.

### PR-OCF-011 Explain

```
Role: you assist the AI Agent Action Reviewer at OmniCapital. Use case: Agent Action Watcher (AIU-OCF-03). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: change an agent. Pauses and alerts.

Human check: AI Agent Action Reviewer reviews the output before any use.

### PR-OCF-012 Draft

```
Role: you assist the AI Agent Action Reviewer at OmniCapital. Use case: Agent Action Watcher (AIU-OCF-03). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the close assistant. Mark anything you are unsure of.
```

Guardrail: Never: change an agent. Pauses and alerts.

Human check: AI Agent Action Reviewer reviews the output before any use.

### PR-OCF-013 Check

```
Role: you assist the AI Agent Action Reviewer at OmniCapital. Use case: Agent Action Watcher (AIU-OCF-03). Check the draft below against banking regulation, model risk rules, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: change an agent. Pauses and alerts.

Human check: AI Agent Action Reviewer reviews the output before any use.

### PR-OCF-014 Explain a result

```
Role: you assist the AI Agent Action Reviewer at OmniCapital. Use case: Agent Action Watcher (AIU-OCF-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change an agent. Pauses and alerts.

Human check: AI Agent Action Reviewer reviews the output before any use.

### PR-OCF-015 Escalate

```
Role: you assist the AI Agent Action Reviewer at OmniCapital. Use case: Agent Action Watcher (AIU-OCF-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change an agent. Pauses and alerts.

Human check: AI Agent Action Reviewer reviews the output before any use.

## AIU-OCF-04 Source Freshness Watcher (Monitor)

Owner: Knowledge Owner (OCF-R06). Finds knowledge documents past their review date.

### PR-OCF-016 Explain

```
Role: you assist the Knowledge Owner at OmniCapital. Use case: Source Freshness Watcher (AIU-OCF-04). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: remove a document. Alerts the owner.

Human check: Knowledge Owner reviews the output before any use.

### PR-OCF-017 Draft

```
Role: you assist the Knowledge Owner at OmniCapital. Use case: Source Freshness Watcher (AIU-OCF-04). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the payment exception agent. Mark anything you are unsure of.
```

Guardrail: Never: remove a document. Alerts the owner.

Human check: Knowledge Owner reviews the output before any use.

### PR-OCF-018 Check

```
Role: you assist the Knowledge Owner at OmniCapital. Use case: Source Freshness Watcher (AIU-OCF-04). Check the draft below against banking regulation, model risk rules, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: remove a document. Alerts the owner.

Human check: Knowledge Owner reviews the output before any use.

### PR-OCF-019 Explain a result

```
Role: you assist the Knowledge Owner at OmniCapital. Use case: Source Freshness Watcher (AIU-OCF-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: remove a document. Alerts the owner.

Human check: Knowledge Owner reviews the output before any use.

### PR-OCF-020 Escalate

```
Role: you assist the Knowledge Owner at OmniCapital. Use case: Source Freshness Watcher (AIU-OCF-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: remove a document. Alerts the owner.

Human check: Knowledge Owner reviews the output before any use.

## AIU-OCF-05 Answer Citation Checker (Monitor)

Owner: AI Answer Quality Steward (OCF-A03). Checks that answers cite approved sources.

### PR-OCF-021 Explain

```
Role: you assist the AI Answer Quality Steward at OmniCapital. Use case: Answer Citation Checker (AIU-OCF-05). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: change an answer rule. Reports only.

Human check: AI Answer Quality Steward reviews the output before any use.

### PR-OCF-022 Draft

```
Role: you assist the AI Answer Quality Steward at OmniCapital. Use case: Answer Citation Checker (AIU-OCF-05). Using only the approved inputs below, draft the output for lending and servicing operations for the customer service copilot. Mark anything you are unsure of.
```

Guardrail: Never: change an answer rule. Reports only.

Human check: AI Answer Quality Steward reviews the output before any use.

### PR-OCF-023 Check

```
Role: you assist the AI Answer Quality Steward at OmniCapital. Use case: Answer Citation Checker (AIU-OCF-05). Check the draft below against banking regulation, model risk rules, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: change an answer rule. Reports only.

Human check: AI Answer Quality Steward reviews the output before any use.

### PR-OCF-024 Explain a result

```
Role: you assist the AI Answer Quality Steward at OmniCapital. Use case: Answer Citation Checker (AIU-OCF-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change an answer rule. Reports only.

Human check: AI Answer Quality Steward reviews the output before any use.

### PR-OCF-025 Escalate

```
Role: you assist the AI Answer Quality Steward at OmniCapital. Use case: Answer Citation Checker (AIU-OCF-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change an answer rule. Reports only.

Human check: AI Answer Quality Steward reviews the output before any use.

## AIU-OCF-06 Test Case Drafter (Draft)

Owner: AI Evaluation Lead (OCF-R07). Drafts hard and unusual test cases for a use case.

### PR-OCF-026 Explain

```
Role: you assist the AI Evaluation Lead at OmniCapital. Use case: Test Case Drafter (AIU-OCF-06). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: sign off an evaluation. The lead reviews.

Human check: AI Evaluation Lead reviews the output before any use.

### PR-OCF-027 Draft

```
Role: you assist the AI Evaluation Lead at OmniCapital. Use case: Test Case Drafter (AIU-OCF-06). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the close assistant. Mark anything you are unsure of.
```

Guardrail: Never: sign off an evaluation. The lead reviews.

Human check: AI Evaluation Lead reviews the output before any use.

### PR-OCF-028 Check

```
Role: you assist the AI Evaluation Lead at OmniCapital. Use case: Test Case Drafter (AIU-OCF-06). Check the draft below against banking regulation, model risk rules, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: sign off an evaluation. The lead reviews.

Human check: AI Evaluation Lead reviews the output before any use.

### PR-OCF-029 Explain a result

```
Role: you assist the AI Evaluation Lead at OmniCapital. Use case: Test Case Drafter (AIU-OCF-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: sign off an evaluation. The lead reviews.

Human check: AI Evaluation Lead reviews the output before any use.

### PR-OCF-030 Escalate

```
Role: you assist the AI Evaluation Lead at OmniCapital. Use case: Test Case Drafter (AIU-OCF-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: sign off an evaluation. The lead reviews.

Human check: AI Evaluation Lead reviews the output before any use.

## AIU-OCF-07 Misuse Attempt Detector (Monitor)

Owner: AI Security Architect (OCF-R11). Finds prompts trying to trick AI into unsafe actions.

### PR-OCF-031 Explain

```
Role: you assist the AI Security Architect at OmniCapital. Use case: Misuse Attempt Detector (AIU-OCF-07). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: block a user. Alerts security.

Human check: AI Security Architect reviews the output before any use.

### PR-OCF-032 Draft

```
Role: you assist the AI Security Architect at OmniCapital. Use case: Misuse Attempt Detector (AIU-OCF-07). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the payment exception agent. Mark anything you are unsure of.
```

Guardrail: Never: block a user. Alerts security.

Human check: AI Security Architect reviews the output before any use.

### PR-OCF-033 Check

```
Role: you assist the AI Security Architect at OmniCapital. Use case: Misuse Attempt Detector (AIU-OCF-07). Check the draft below against banking regulation, model risk rules, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: block a user. Alerts security.

Human check: AI Security Architect reviews the output before any use.

### PR-OCF-034 Explain a result

```
Role: you assist the AI Security Architect at OmniCapital. Use case: Misuse Attempt Detector (AIU-OCF-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: block a user. Alerts security.

Human check: AI Security Architect reviews the output before any use.

### PR-OCF-035 Escalate

```
Role: you assist the AI Security Architect at OmniCapital. Use case: Misuse Attempt Detector (AIU-OCF-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: block a user. Alerts security.

Human check: AI Security Architect reviews the output before any use.

## AIU-OCF-08 Feedback Summariser (Draft)

Owner: Change and Adoption Lead (OCF-R09). Summarises user feedback on Joule answers.

### PR-OCF-036 Explain

```
Role: you assist the Change and Adoption Lead at OmniCapital. Use case: Feedback Summariser (AIU-OCF-08). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: change a rollout. Uses supplied feedback only.

Human check: Change and Adoption Lead reviews the output before any use.

### PR-OCF-037 Draft

```
Role: you assist the Change and Adoption Lead at OmniCapital. Use case: Feedback Summariser (AIU-OCF-08). Using only the approved inputs below, draft the output for lending and servicing operations for the customer service copilot. Mark anything you are unsure of.
```

Guardrail: Never: change a rollout. Uses supplied feedback only.

Human check: Change and Adoption Lead reviews the output before any use.

### PR-OCF-038 Check

```
Role: you assist the Change and Adoption Lead at OmniCapital. Use case: Feedback Summariser (AIU-OCF-08). Check the draft below against banking regulation, model risk rules, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: change a rollout. Uses supplied feedback only.

Human check: Change and Adoption Lead reviews the output before any use.

### PR-OCF-039 Explain a result

```
Role: you assist the Change and Adoption Lead at OmniCapital. Use case: Feedback Summariser (AIU-OCF-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rollout. Uses supplied feedback only.

Human check: Change and Adoption Lead reviews the output before any use.

### PR-OCF-040 Escalate

```
Role: you assist the Change and Adoption Lead at OmniCapital. Use case: Feedback Summariser (AIU-OCF-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rollout. Uses supplied feedback only.

Human check: Change and Adoption Lead reviews the output before any use.

## AIU-OCF-09 Personal Data Detector (Monitor)

Owner: Data Protection Officer (OCF-R10). Finds personal data in prompts where it is not allowed.

### PR-OCF-041 Explain

```
Role: you assist the Data Protection Officer at OmniCapital. Use case: Personal Data Detector (AIU-OCF-09). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: change access. Alerts the officer.

Human check: Data Protection Officer reviews the output before any use.

### PR-OCF-042 Draft

```
Role: you assist the Data Protection Officer at OmniCapital. Use case: Personal Data Detector (AIU-OCF-09). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the close assistant. Mark anything you are unsure of.
```

Guardrail: Never: change access. Alerts the officer.

Human check: Data Protection Officer reviews the output before any use.

### PR-OCF-043 Check

```
Role: you assist the Data Protection Officer at OmniCapital. Use case: Personal Data Detector (AIU-OCF-09). Check the draft below against banking regulation, model risk rules, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Alerts the officer.

Human check: Data Protection Officer reviews the output before any use.

### PR-OCF-044 Explain a result

```
Role: you assist the Data Protection Officer at OmniCapital. Use case: Personal Data Detector (AIU-OCF-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Alerts the officer.

Human check: Data Protection Officer reviews the output before any use.

### PR-OCF-045 Escalate

```
Role: you assist the Data Protection Officer at OmniCapital. Use case: Personal Data Detector (AIU-OCF-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Alerts the officer.

Human check: Data Protection Officer reviews the output before any use.

## AIU-OCF-10 Value Tracker (Monitor)

Owner: AI Product Owner (OCF-R03). Compares time saved with the use case target.

### PR-OCF-046 Explain

```
Role: you assist the AI Product Owner at OmniCapital. Use case: Value Tracker (AIU-OCF-10). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: turn off a feature. Reports to the owner.

Human check: AI Product Owner reviews the output before any use.

### PR-OCF-047 Draft

```
Role: you assist the AI Product Owner at OmniCapital. Use case: Value Tracker (AIU-OCF-10). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the payment exception agent. Mark anything you are unsure of.
```

Guardrail: Never: turn off a feature. Reports to the owner.

Human check: AI Product Owner reviews the output before any use.

### PR-OCF-048 Check

```
Role: you assist the AI Product Owner at OmniCapital. Use case: Value Tracker (AIU-OCF-10). Check the draft below against banking regulation, model risk rules, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: turn off a feature. Reports to the owner.

Human check: AI Product Owner reviews the output before any use.

### PR-OCF-049 Explain a result

```
Role: you assist the AI Product Owner at OmniCapital. Use case: Value Tracker (AIU-OCF-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: turn off a feature. Reports to the owner.

Human check: AI Product Owner reviews the output before any use.

### PR-OCF-050 Escalate

```
Role: you assist the AI Product Owner at OmniCapital. Use case: Value Tracker (AIU-OCF-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: turn off a feature. Reports to the owner.

Human check: AI Product Owner reviews the output before any use.

## AIU-OCF-11 Agent Design Drafter (Draft)

Owner: AI Solution Architect (OCF-R04). Drafts an agent design with allowed and forbidden actions.

### PR-OCF-051 Explain

```
Role: you assist the AI Solution Architect at OmniCapital. Use case: Agent Design Drafter (AIU-OCF-11). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: approve an agent. The council approves.

Human check: AI Solution Architect reviews the output before any use.

### PR-OCF-052 Draft

```
Role: you assist the AI Solution Architect at OmniCapital. Use case: Agent Design Drafter (AIU-OCF-11). Using only the approved inputs below, draft the output for lending and servicing operations for the customer service copilot. Mark anything you are unsure of.
```

Guardrail: Never: approve an agent. The council approves.

Human check: AI Solution Architect reviews the output before any use.

### PR-OCF-053 Check

```
Role: you assist the AI Solution Architect at OmniCapital. Use case: Agent Design Drafter (AIU-OCF-11). Check the draft below against banking regulation, model risk rules, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: approve an agent. The council approves.

Human check: AI Solution Architect reviews the output before any use.

### PR-OCF-054 Explain a result

```
Role: you assist the AI Solution Architect at OmniCapital. Use case: Agent Design Drafter (AIU-OCF-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve an agent. The council approves.

Human check: AI Solution Architect reviews the output before any use.

### PR-OCF-055 Escalate

```
Role: you assist the AI Solution Architect at OmniCapital. Use case: Agent Design Drafter (AIU-OCF-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve an agent. The council approves.

Human check: AI Solution Architect reviews the output before any use.

## AIU-OCF-12 AI Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OCF-A04). Checks whether AI results differ unfairly across groups.

### PR-OCF-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: AI Fairness Auditor (AIU-OCF-12). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: AI Fairness Auditor (AIU-OCF-12). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the close assistant. Mark anything you are unsure of.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: AI Fairness Auditor (AIU-OCF-12). Check the draft below against banking regulation, model risk rules, AI regulation and the responsible AI policy. List each problem with the line it affects.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: AI Fairness Auditor (AIU-OCF-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: AI Fairness Auditor (AIU-OCF-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a model. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
