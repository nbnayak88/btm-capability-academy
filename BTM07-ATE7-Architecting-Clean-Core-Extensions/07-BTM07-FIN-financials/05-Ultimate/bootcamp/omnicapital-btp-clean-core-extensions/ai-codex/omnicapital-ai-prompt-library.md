# OmniCapital AI prompt library (BTM07)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OCF-01 Code Drafter (Draft)

Owner: AI Code Assistant Owner (OCF-A01). Drafts extension code from a description.

### PR-OCF-001 Explain

```
Role: you assist the AI Code Assistant Owner at OmniCapital. Use case: Code Drafter (AIU-OCF-01). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: release code. The developer reviews and tests.

Human check: AI Code Assistant Owner reviews the output before any use.

### PR-OCF-002 Draft

```
Role: you assist the AI Code Assistant Owner at OmniCapital. Use case: Code Drafter (AIU-OCF-01). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the close checklist app. Mark anything you are unsure of.
```

Guardrail: Never: release code. The developer reviews and tests.

Human check: AI Code Assistant Owner reviews the output before any use.

### PR-OCF-003 Check

```
Role: you assist the AI Code Assistant Owner at OmniCapital. Use case: Code Drafter (AIU-OCF-01). Check the draft below against regulator change rules, customer data protection and the clean core policy. List each problem with the line it affects.
```

Guardrail: Never: release code. The developer reviews and tests.

Human check: AI Code Assistant Owner reviews the output before any use.

### PR-OCF-004 Explain a result

```
Role: you assist the AI Code Assistant Owner at OmniCapital. Use case: Code Drafter (AIU-OCF-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: release code. The developer reviews and tests.

Human check: AI Code Assistant Owner reviews the output before any use.

### PR-OCF-005 Escalate

```
Role: you assist the AI Code Assistant Owner at OmniCapital. Use case: Code Drafter (AIU-OCF-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: release code. The developer reviews and tests.

Human check: AI Code Assistant Owner reviews the output before any use.

## AIU-OCF-02 Standard Option Finder (Recommend)

Owner: Design Authority Chair (OCF-R02). Suggests standard processes or settings that meet a request.

### PR-OCF-006 Explain

```
Role: you assist the Design Authority Chair at OmniCapital. Use case: Standard Option Finder (AIU-OCF-02). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: reject a request. The chair decides.

Human check: Design Authority Chair reviews the output before any use.

### PR-OCF-007 Draft

```
Role: you assist the Design Authority Chair at OmniCapital. Use case: Standard Option Finder (AIU-OCF-02). Using only the approved inputs below, draft the output for lending and servicing operations for the loan approval workflow. Mark anything you are unsure of.
```

Guardrail: Never: reject a request. The chair decides.

Human check: Design Authority Chair reviews the output before any use.

### PR-OCF-008 Check

```
Role: you assist the Design Authority Chair at OmniCapital. Use case: Standard Option Finder (AIU-OCF-02). Check the draft below against regulator change rules, customer data protection and the clean core policy. List each problem with the line it affects.
```

Guardrail: Never: reject a request. The chair decides.

Human check: Design Authority Chair reviews the output before any use.

### PR-OCF-009 Explain a result

```
Role: you assist the Design Authority Chair at OmniCapital. Use case: Standard Option Finder (AIU-OCF-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: reject a request. The chair decides.

Human check: Design Authority Chair reviews the output before any use.

### PR-OCF-010 Escalate

```
Role: you assist the Design Authority Chair at OmniCapital. Use case: Standard Option Finder (AIU-OCF-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: reject a request. The chair decides.

Human check: Design Authority Chair reviews the output before any use.

## AIU-OCF-03 Pattern Suggester (Recommend)

Owner: AI Pattern Advice Reviewer (OCF-A02). Suggests an extension pattern with reasons.

### PR-OCF-011 Explain

```
Role: you assist the AI Pattern Advice Reviewer at OmniCapital. Use case: Pattern Suggester (AIU-OCF-03). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: approve a pattern. The design authority decides.

Human check: AI Pattern Advice Reviewer reviews the output before any use.

### PR-OCF-012 Draft

```
Role: you assist the AI Pattern Advice Reviewer at OmniCapital. Use case: Pattern Suggester (AIU-OCF-03). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the customer onboarding app. Mark anything you are unsure of.
```

Guardrail: Never: approve a pattern. The design authority decides.

Human check: AI Pattern Advice Reviewer reviews the output before any use.

### PR-OCF-013 Check

```
Role: you assist the AI Pattern Advice Reviewer at OmniCapital. Use case: Pattern Suggester (AIU-OCF-03). Check the draft below against regulator change rules, customer data protection and the clean core policy. List each problem with the line it affects.
```

Guardrail: Never: approve a pattern. The design authority decides.

Human check: AI Pattern Advice Reviewer reviews the output before any use.

### PR-OCF-014 Explain a result

```
Role: you assist the AI Pattern Advice Reviewer at OmniCapital. Use case: Pattern Suggester (AIU-OCF-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a pattern. The design authority decides.

Human check: AI Pattern Advice Reviewer reviews the output before any use.

### PR-OCF-015 Escalate

```
Role: you assist the AI Pattern Advice Reviewer at OmniCapital. Use case: Pattern Suggester (AIU-OCF-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a pattern. The design authority decides.

Human check: AI Pattern Advice Reviewer reviews the output before any use.

## AIU-OCF-04 Non-Released API Finder (Monitor)

Owner: Integration Architect (OCF-R06). Finds code calling interfaces that are not released.

### PR-OCF-016 Explain

```
Role: you assist the Integration Architect at OmniCapital. Use case: Non-Released API Finder (AIU-OCF-04). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: change code. Blocks the release.

Human check: Integration Architect reviews the output before any use.

### PR-OCF-017 Draft

```
Role: you assist the Integration Architect at OmniCapital. Use case: Non-Released API Finder (AIU-OCF-04). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the close checklist app. Mark anything you are unsure of.
```

Guardrail: Never: change code. Blocks the release.

Human check: Integration Architect reviews the output before any use.

### PR-OCF-018 Check

```
Role: you assist the Integration Architect at OmniCapital. Use case: Non-Released API Finder (AIU-OCF-04). Check the draft below against regulator change rules, customer data protection and the clean core policy. List each problem with the line it affects.
```

Guardrail: Never: change code. Blocks the release.

Human check: Integration Architect reviews the output before any use.

### PR-OCF-019 Explain a result

```
Role: you assist the Integration Architect at OmniCapital. Use case: Non-Released API Finder (AIU-OCF-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change code. Blocks the release.

Human check: Integration Architect reviews the output before any use.

### PR-OCF-020 Escalate

```
Role: you assist the Integration Architect at OmniCapital. Use case: Non-Released API Finder (AIU-OCF-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change code. Blocks the release.

Human check: Integration Architect reviews the output before any use.

## AIU-OCF-05 Modification Finder (Monitor)

Owner: Chief Architect (OCF-R01). Finds modifications to the core.

### PR-OCF-021 Explain

```
Role: you assist the Chief Architect at OmniCapital. Use case: Modification Finder (AIU-OCF-05). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: remove a modification. Reports only.

Human check: Chief Architect reviews the output before any use.

### PR-OCF-022 Draft

```
Role: you assist the Chief Architect at OmniCapital. Use case: Modification Finder (AIU-OCF-05). Using only the approved inputs below, draft the output for lending and servicing operations for the loan approval workflow. Mark anything you are unsure of.
```

Guardrail: Never: remove a modification. Reports only.

Human check: Chief Architect reviews the output before any use.

### PR-OCF-023 Check

```
Role: you assist the Chief Architect at OmniCapital. Use case: Modification Finder (AIU-OCF-05). Check the draft below against regulator change rules, customer data protection and the clean core policy. List each problem with the line it affects.
```

Guardrail: Never: remove a modification. Reports only.

Human check: Chief Architect reviews the output before any use.

### PR-OCF-024 Explain a result

```
Role: you assist the Chief Architect at OmniCapital. Use case: Modification Finder (AIU-OCF-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: remove a modification. Reports only.

Human check: Chief Architect reviews the output before any use.

### PR-OCF-025 Escalate

```
Role: you assist the Chief Architect at OmniCapital. Use case: Modification Finder (AIU-OCF-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: remove a modification. Reports only.

Human check: Chief Architect reviews the output before any use.

## AIU-OCF-06 Test Drafter (Draft)

Owner: DevOps Engineer (OCF-R08). Drafts unit tests for new code.

### PR-OCF-026 Explain

```
Role: you assist the DevOps Engineer at OmniCapital. Use case: Test Drafter (AIU-OCF-06). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: approve a release. The developer reviews.

Human check: DevOps Engineer reviews the output before any use.

### PR-OCF-027 Draft

```
Role: you assist the DevOps Engineer at OmniCapital. Use case: Test Drafter (AIU-OCF-06). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the customer onboarding app. Mark anything you are unsure of.
```

Guardrail: Never: approve a release. The developer reviews.

Human check: DevOps Engineer reviews the output before any use.

### PR-OCF-028 Check

```
Role: you assist the DevOps Engineer at OmniCapital. Use case: Test Drafter (AIU-OCF-06). Check the draft below against regulator change rules, customer data protection and the clean core policy. List each problem with the line it affects.
```

Guardrail: Never: approve a release. The developer reviews.

Human check: DevOps Engineer reviews the output before any use.

### PR-OCF-029 Explain a result

```
Role: you assist the DevOps Engineer at OmniCapital. Use case: Test Drafter (AIU-OCF-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a release. The developer reviews.

Human check: DevOps Engineer reviews the output before any use.

### PR-OCF-030 Escalate

```
Role: you assist the DevOps Engineer at OmniCapital. Use case: Test Drafter (AIU-OCF-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a release. The developer reviews.

Human check: DevOps Engineer reviews the output before any use.

## AIU-OCF-07 Secret Leak Scanner (Monitor)

Owner: Security Architect (OCF-R07). Finds secrets written in code.

### PR-OCF-031 Explain

```
Role: you assist the Security Architect at OmniCapital. Use case: Secret Leak Scanner (AIU-OCF-07). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: change code. Blocks and alerts.

Human check: Security Architect reviews the output before any use.

### PR-OCF-032 Draft

```
Role: you assist the Security Architect at OmniCapital. Use case: Secret Leak Scanner (AIU-OCF-07). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the close checklist app. Mark anything you are unsure of.
```

Guardrail: Never: change code. Blocks and alerts.

Human check: Security Architect reviews the output before any use.

### PR-OCF-033 Check

```
Role: you assist the Security Architect at OmniCapital. Use case: Secret Leak Scanner (AIU-OCF-07). Check the draft below against regulator change rules, customer data protection and the clean core policy. List each problem with the line it affects.
```

Guardrail: Never: change code. Blocks and alerts.

Human check: Security Architect reviews the output before any use.

### PR-OCF-034 Explain a result

```
Role: you assist the Security Architect at OmniCapital. Use case: Secret Leak Scanner (AIU-OCF-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change code. Blocks and alerts.

Human check: Security Architect reviews the output before any use.

### PR-OCF-035 Escalate

```
Role: you assist the Security Architect at OmniCapital. Use case: Secret Leak Scanner (AIU-OCF-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change code. Blocks and alerts.

Human check: Security Architect reviews the output before any use.

## AIU-OCF-08 Upgrade Impact Checker (Recommend)

Owner: Extension Developer (OCF-R04). Lists extensions affected by a core upgrade.

### PR-OCF-036 Explain

```
Role: you assist the Extension Developer at OmniCapital. Use case: Upgrade Impact Checker (AIU-OCF-08). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: approve an upgrade. The owner decides.

Human check: Extension Developer reviews the output before any use.

### PR-OCF-037 Draft

```
Role: you assist the Extension Developer at OmniCapital. Use case: Upgrade Impact Checker (AIU-OCF-08). Using only the approved inputs below, draft the output for lending and servicing operations for the loan approval workflow. Mark anything you are unsure of.
```

Guardrail: Never: approve an upgrade. The owner decides.

Human check: Extension Developer reviews the output before any use.

### PR-OCF-038 Check

```
Role: you assist the Extension Developer at OmniCapital. Use case: Upgrade Impact Checker (AIU-OCF-08). Check the draft below against regulator change rules, customer data protection and the clean core policy. List each problem with the line it affects.
```

Guardrail: Never: approve an upgrade. The owner decides.

Human check: Extension Developer reviews the output before any use.

### PR-OCF-039 Explain a result

```
Role: you assist the Extension Developer at OmniCapital. Use case: Upgrade Impact Checker (AIU-OCF-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve an upgrade. The owner decides.

Human check: Extension Developer reviews the output before any use.

### PR-OCF-040 Escalate

```
Role: you assist the Extension Developer at OmniCapital. Use case: Upgrade Impact Checker (AIU-OCF-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve an upgrade. The owner decides.

Human check: Extension Developer reviews the output before any use.

## AIU-OCF-09 Platform Cost Watcher (Monitor)

Owner: BTP Platform Architect (OCF-R03). Finds services above their cost limit.

### PR-OCF-041 Explain

```
Role: you assist the BTP Platform Architect at OmniCapital. Use case: Platform Cost Watcher (AIU-OCF-09). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: stop a service. Alerts the owner.

Human check: BTP Platform Architect reviews the output before any use.

### PR-OCF-042 Draft

```
Role: you assist the BTP Platform Architect at OmniCapital. Use case: Platform Cost Watcher (AIU-OCF-09). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the customer onboarding app. Mark anything you are unsure of.
```

Guardrail: Never: stop a service. Alerts the owner.

Human check: BTP Platform Architect reviews the output before any use.

### PR-OCF-043 Check

```
Role: you assist the BTP Platform Architect at OmniCapital. Use case: Platform Cost Watcher (AIU-OCF-09). Check the draft below against regulator change rules, customer data protection and the clean core policy. List each problem with the line it affects.
```

Guardrail: Never: stop a service. Alerts the owner.

Human check: BTP Platform Architect reviews the output before any use.

### PR-OCF-044 Explain a result

```
Role: you assist the BTP Platform Architect at OmniCapital. Use case: Platform Cost Watcher (AIU-OCF-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: stop a service. Alerts the owner.

Human check: BTP Platform Architect reviews the output before any use.

### PR-OCF-045 Escalate

```
Role: you assist the BTP Platform Architect at OmniCapital. Use case: Platform Cost Watcher (AIU-OCF-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: stop a service. Alerts the owner.

Human check: BTP Platform Architect reviews the output before any use.

## AIU-OCF-10 Extension Health Narrator (Draft)

Owner: AI Platform Narrative Steward (OCF-A03). Explains extension health and cost in plain words.

### PR-OCF-046 Explain

```
Role: you assist the AI Platform Narrative Steward at OmniCapital. Use case: Extension Health Narrator (AIU-OCF-10). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Platform Narrative Steward reviews the output before any use.

### PR-OCF-047 Draft

```
Role: you assist the AI Platform Narrative Steward at OmniCapital. Use case: Extension Health Narrator (AIU-OCF-10). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the close checklist app. Mark anything you are unsure of.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Platform Narrative Steward reviews the output before any use.

### PR-OCF-048 Check

```
Role: you assist the AI Platform Narrative Steward at OmniCapital. Use case: Extension Health Narrator (AIU-OCF-10). Check the draft below against regulator change rules, customer data protection and the clean core policy. List each problem with the line it affects.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Platform Narrative Steward reviews the output before any use.

### PR-OCF-049 Explain a result

```
Role: you assist the AI Platform Narrative Steward at OmniCapital. Use case: Extension Health Narrator (AIU-OCF-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Platform Narrative Steward reviews the output before any use.

### PR-OCF-050 Escalate

```
Role: you assist the AI Platform Narrative Steward at OmniCapital. Use case: Extension Health Narrator (AIU-OCF-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change priorities. Uses supplied data only.

Human check: AI Platform Narrative Steward reviews the output before any use.

## AIU-OCF-11 Duty Conflict Checker (Monitor)

Owner: Extension Controls Analyst (OCF-R09). Finds people who built and approved the same release.

### PR-OCF-051 Explain

```
Role: you assist the Extension Controls Analyst at OmniCapital. Use case: Duty Conflict Checker (AIU-OCF-11). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Extension Controls Analyst reviews the output before any use.

### PR-OCF-052 Draft

```
Role: you assist the Extension Controls Analyst at OmniCapital. Use case: Duty Conflict Checker (AIU-OCF-11). Using only the approved inputs below, draft the output for lending and servicing operations for the loan approval workflow. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Extension Controls Analyst reviews the output before any use.

### PR-OCF-053 Check

```
Role: you assist the Extension Controls Analyst at OmniCapital. Use case: Duty Conflict Checker (AIU-OCF-11). Check the draft below against regulator change rules, customer data protection and the clean core policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Extension Controls Analyst reviews the output before any use.

### PR-OCF-054 Explain a result

```
Role: you assist the Extension Controls Analyst at OmniCapital. Use case: Duty Conflict Checker (AIU-OCF-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Extension Controls Analyst reviews the output before any use.

### PR-OCF-055 Escalate

```
Role: you assist the Extension Controls Analyst at OmniCapital. Use case: Duty Conflict Checker (AIU-OCF-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Extension Controls Analyst reviews the output before any use.

## AIU-OCF-12 In-App AI Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OCF-A04). Checks whether AI features in extensions treat user groups fairly.

### PR-OCF-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: In-App AI Fairness Auditor (AIU-OCF-12). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: change a feature. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: In-App AI Fairness Auditor (AIU-OCF-12). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the customer onboarding app. Mark anything you are unsure of.
```

Guardrail: Never: change a feature. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: In-App AI Fairness Auditor (AIU-OCF-12). Check the draft below against regulator change rules, customer data protection and the clean core policy. List each problem with the line it affects.
```

Guardrail: Never: change a feature. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: In-App AI Fairness Auditor (AIU-OCF-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a feature. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: In-App AI Fairness Auditor (AIU-OCF-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a feature. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
