# OmniConnect AI prompt library (BTM09)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OCN-01 Anomaly Spotter (Monitor)

Owner: AI Control Monitoring Owner (OCN-A01). Finds unusual transactions that may break a control.

### PR-OCN-001 Explain

```
Role: you assist the AI Control Monitoring Owner at OmniConnect. Use case: Anomaly Spotter (AIU-OCN-01). Explain in plain words what this use case does for network build and operations, and list what it must never do.
```

Guardrail: Never: block a transaction. Alerts the control owner.

Human check: AI Control Monitoring Owner reviews the output before any use.

### PR-OCN-002 Draft

```
Role: you assist the AI Control Monitoring Owner at OmniConnect. Use case: Anomaly Spotter (AIU-OCN-01). Using only the approved inputs below, draft the output for billing, collections and care for network capex controls. Mark anything you are unsure of.
```

Guardrail: Never: block a transaction. Alerts the control owner.

Human check: AI Control Monitoring Owner reviews the output before any use.

### PR-OCN-003 Check

```
Role: you assist the AI Control Monitoring Owner at OmniConnect. Use case: Anomaly Spotter (AIU-OCN-01). Check the draft below against subscriber protection, regulator billing rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: block a transaction. Alerts the control owner.

Human check: AI Control Monitoring Owner reviews the output before any use.

### PR-OCN-004 Explain a result

```
Role: you assist the AI Control Monitoring Owner at OmniConnect. Use case: Anomaly Spotter (AIU-OCN-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: block a transaction. Alerts the control owner.

Human check: AI Control Monitoring Owner reviews the output before any use.

### PR-OCN-005 Escalate

```
Role: you assist the AI Control Monitoring Owner at OmniConnect. Use case: Anomaly Spotter (AIU-OCN-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: block a transaction. Alerts the control owner.

Human check: AI Control Monitoring Owner reviews the output before any use.

## AIU-OCN-02 Risk Suggester (Recommend)

Owner: AI Risk Suggestion Reviewer (OCN-A02). Suggests risks from process changes and past issues.

### PR-OCN-006 Explain

```
Role: you assist the AI Risk Suggestion Reviewer at OmniConnect. Use case: Risk Suggester (AIU-OCN-02). Explain in plain words what this use case does for order-to-activate for subscribers, and list what it must never do.
```

Guardrail: Never: rate a risk. The risk owner decides.

Human check: AI Risk Suggestion Reviewer reviews the output before any use.

### PR-OCN-007 Draft

```
Role: you assist the AI Risk Suggestion Reviewer at OmniConnect. Use case: Risk Suggester (AIU-OCN-02). Using only the approved inputs below, draft the output for network build and operations for subscriber data access controls. Mark anything you are unsure of.
```

Guardrail: Never: rate a risk. The risk owner decides.

Human check: AI Risk Suggestion Reviewer reviews the output before any use.

### PR-OCN-008 Check

```
Role: you assist the AI Risk Suggestion Reviewer at OmniConnect. Use case: Risk Suggester (AIU-OCN-02). Check the draft below against subscriber protection, regulator billing rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: rate a risk. The risk owner decides.

Human check: AI Risk Suggestion Reviewer reviews the output before any use.

### PR-OCN-009 Explain a result

```
Role: you assist the AI Risk Suggestion Reviewer at OmniConnect. Use case: Risk Suggester (AIU-OCN-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: rate a risk. The risk owner decides.

Human check: AI Risk Suggestion Reviewer reviews the output before any use.

### PR-OCN-010 Escalate

```
Role: you assist the AI Risk Suggestion Reviewer at OmniConnect. Use case: Risk Suggester (AIU-OCN-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: rate a risk. The risk owner decides.

Human check: AI Risk Suggestion Reviewer reviews the output before any use.

## AIU-OCN-03 Control Gap Finder (Recommend)

Owner: Internal Controls Lead (OCN-R04). Finds key risks with no or weak controls.

### PR-OCN-011 Explain

```
Role: you assist the Internal Controls Lead at OmniConnect. Use case: Control Gap Finder (AIU-OCN-03). Explain in plain words what this use case does for billing, collections and care, and list what it must never do.
```

Guardrail: Never: approve a control. The lead decides.

Human check: Internal Controls Lead reviews the output before any use.

### PR-OCN-012 Draft

```
Role: you assist the Internal Controls Lead at OmniConnect. Use case: Control Gap Finder (AIU-OCN-03). Using only the approved inputs below, draft the output for order-to-activate for subscribers for billing accuracy controls. Mark anything you are unsure of.
```

Guardrail: Never: approve a control. The lead decides.

Human check: Internal Controls Lead reviews the output before any use.

### PR-OCN-013 Check

```
Role: you assist the Internal Controls Lead at OmniConnect. Use case: Control Gap Finder (AIU-OCN-03). Check the draft below against subscriber protection, regulator billing rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: approve a control. The lead decides.

Human check: Internal Controls Lead reviews the output before any use.

### PR-OCN-014 Explain a result

```
Role: you assist the Internal Controls Lead at OmniConnect. Use case: Control Gap Finder (AIU-OCN-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a control. The lead decides.

Human check: Internal Controls Lead reviews the output before any use.

### PR-OCN-015 Escalate

```
Role: you assist the Internal Controls Lead at OmniConnect. Use case: Control Gap Finder (AIU-OCN-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a control. The lead decides.

Human check: Internal Controls Lead reviews the output before any use.

## AIU-OCN-04 Access Conflict Checker (Monitor)

Owner: Access Governance Lead (OCN-R05). Checks access requests against the duty rule set.

### PR-OCN-016 Explain

```
Role: you assist the Access Governance Lead at OmniConnect. Use case: Access Conflict Checker (AIU-OCN-04). Explain in plain words what this use case does for network build and operations, and list what it must never do.
```

Guardrail: Never: grant access. The approver decides.

Human check: Access Governance Lead reviews the output before any use.

### PR-OCN-017 Draft

```
Role: you assist the Access Governance Lead at OmniConnect. Use case: Access Conflict Checker (AIU-OCN-04). Using only the approved inputs below, draft the output for billing, collections and care for network capex controls. Mark anything you are unsure of.
```

Guardrail: Never: grant access. The approver decides.

Human check: Access Governance Lead reviews the output before any use.

### PR-OCN-018 Check

```
Role: you assist the Access Governance Lead at OmniConnect. Use case: Access Conflict Checker (AIU-OCN-04). Check the draft below against subscriber protection, regulator billing rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: grant access. The approver decides.

Human check: Access Governance Lead reviews the output before any use.

### PR-OCN-019 Explain a result

```
Role: you assist the Access Governance Lead at OmniConnect. Use case: Access Conflict Checker (AIU-OCN-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: grant access. The approver decides.

Human check: Access Governance Lead reviews the output before any use.

### PR-OCN-020 Escalate

```
Role: you assist the Access Governance Lead at OmniConnect. Use case: Access Conflict Checker (AIU-OCN-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: grant access. The approver decides.

Human check: Access Governance Lead reviews the output before any use.

## AIU-OCN-05 Emergency Access Reviewer (Monitor)

Owner: Access Governance Lead (OCN-R05). Flags unusual actions during emergency access.

### PR-OCN-021 Explain

```
Role: you assist the Access Governance Lead at OmniConnect. Use case: Emergency Access Reviewer (AIU-OCN-05). Explain in plain words what this use case does for order-to-activate for subscribers, and list what it must never do.
```

Guardrail: Never: remove access. Reports to the owner.

Human check: Access Governance Lead reviews the output before any use.

### PR-OCN-022 Draft

```
Role: you assist the Access Governance Lead at OmniConnect. Use case: Emergency Access Reviewer (AIU-OCN-05). Using only the approved inputs below, draft the output for network build and operations for subscriber data access controls. Mark anything you are unsure of.
```

Guardrail: Never: remove access. Reports to the owner.

Human check: Access Governance Lead reviews the output before any use.

### PR-OCN-023 Check

```
Role: you assist the Access Governance Lead at OmniConnect. Use case: Emergency Access Reviewer (AIU-OCN-05). Check the draft below against subscriber protection, regulator billing rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: remove access. Reports to the owner.

Human check: Access Governance Lead reviews the output before any use.

### PR-OCN-024 Explain a result

```
Role: you assist the Access Governance Lead at OmniConnect. Use case: Emergency Access Reviewer (AIU-OCN-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: remove access. Reports to the owner.

Human check: Access Governance Lead reviews the output before any use.

### PR-OCN-025 Escalate

```
Role: you assist the Access Governance Lead at OmniConnect. Use case: Emergency Access Reviewer (AIU-OCN-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: remove access. Reports to the owner.

Human check: Access Governance Lead reviews the output before any use.

## AIU-OCN-06 Evidence Collector (Draft)

Owner: Control Tester (OCN-R06). Gathers evidence for a control test from system logs.

### PR-OCN-026 Explain

```
Role: you assist the Control Tester at OmniConnect. Use case: Evidence Collector (AIU-OCN-06). Explain in plain words what this use case does for billing, collections and care, and list what it must never do.
```

Guardrail: Never: sign a test. The tester reviews.

Human check: Control Tester reviews the output before any use.

### PR-OCN-027 Draft

```
Role: you assist the Control Tester at OmniConnect. Use case: Evidence Collector (AIU-OCN-06). Using only the approved inputs below, draft the output for order-to-activate for subscribers for billing accuracy controls. Mark anything you are unsure of.
```

Guardrail: Never: sign a test. The tester reviews.

Human check: Control Tester reviews the output before any use.

### PR-OCN-028 Check

```
Role: you assist the Control Tester at OmniConnect. Use case: Evidence Collector (AIU-OCN-06). Check the draft below against subscriber protection, regulator billing rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: sign a test. The tester reviews.

Human check: Control Tester reviews the output before any use.

### PR-OCN-029 Explain a result

```
Role: you assist the Control Tester at OmniConnect. Use case: Evidence Collector (AIU-OCN-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: sign a test. The tester reviews.

Human check: Control Tester reviews the output before any use.

### PR-OCN-030 Escalate

```
Role: you assist the Control Tester at OmniConnect. Use case: Evidence Collector (AIU-OCN-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: sign a test. The tester reviews.

Human check: Control Tester reviews the output before any use.

## AIU-OCN-07 Root Cause Drafter (Draft)

Owner: Control Owner (OCN-R03). Drafts a root cause for a control issue.

### PR-OCN-031 Explain

```
Role: you assist the Control Owner at OmniConnect. Use case: Root Cause Drafter (AIU-OCN-07). Explain in plain words what this use case does for network build and operations, and list what it must never do.
```

Guardrail: Never: close an issue. The owner approves.

Human check: Control Owner reviews the output before any use.

### PR-OCN-032 Draft

```
Role: you assist the Control Owner at OmniConnect. Use case: Root Cause Drafter (AIU-OCN-07). Using only the approved inputs below, draft the output for billing, collections and care for network capex controls. Mark anything you are unsure of.
```

Guardrail: Never: close an issue. The owner approves.

Human check: Control Owner reviews the output before any use.

### PR-OCN-033 Check

```
Role: you assist the Control Owner at OmniConnect. Use case: Root Cause Drafter (AIU-OCN-07). Check the draft below against subscriber protection, regulator billing rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: close an issue. The owner approves.

Human check: Control Owner reviews the output before any use.

### PR-OCN-034 Explain a result

```
Role: you assist the Control Owner at OmniConnect. Use case: Root Cause Drafter (AIU-OCN-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: close an issue. The owner approves.

Human check: Control Owner reviews the output before any use.

### PR-OCN-035 Escalate

```
Role: you assist the Control Owner at OmniConnect. Use case: Root Cause Drafter (AIU-OCN-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: close an issue. The owner approves.

Human check: Control Owner reviews the output before any use.

## AIU-OCN-08 Rule Change Watcher (Monitor)

Owner: Compliance Officer (OCN-R07). Finds new external rules that affect policies.

### PR-OCN-036 Explain

```
Role: you assist the Compliance Officer at OmniConnect. Use case: Rule Change Watcher (AIU-OCN-08). Explain in plain words what this use case does for order-to-activate for subscribers, and list what it must never do.
```

Guardrail: Never: change a policy. Alerts the officer.

Human check: Compliance Officer reviews the output before any use.

### PR-OCN-037 Draft

```
Role: you assist the Compliance Officer at OmniConnect. Use case: Rule Change Watcher (AIU-OCN-08). Using only the approved inputs below, draft the output for network build and operations for subscriber data access controls. Mark anything you are unsure of.
```

Guardrail: Never: change a policy. Alerts the officer.

Human check: Compliance Officer reviews the output before any use.

### PR-OCN-038 Check

```
Role: you assist the Compliance Officer at OmniConnect. Use case: Rule Change Watcher (AIU-OCN-08). Check the draft below against subscriber protection, regulator billing rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: change a policy. Alerts the officer.

Human check: Compliance Officer reviews the output before any use.

### PR-OCN-039 Explain a result

```
Role: you assist the Compliance Officer at OmniConnect. Use case: Rule Change Watcher (AIU-OCN-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a policy. Alerts the officer.

Human check: Compliance Officer reviews the output before any use.

### PR-OCN-040 Escalate

```
Role: you assist the Compliance Officer at OmniConnect. Use case: Rule Change Watcher (AIU-OCN-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a policy. Alerts the officer.

Human check: Compliance Officer reviews the output before any use.

## AIU-OCN-09 Policy Drafter (Draft)

Owner: Compliance Officer (OCN-R07). Drafts policy text from a rule change.

### PR-OCN-041 Explain

```
Role: you assist the Compliance Officer at OmniConnect. Use case: Policy Drafter (AIU-OCN-09). Explain in plain words what this use case does for billing, collections and care, and list what it must never do.
```

Guardrail: Never: publish a policy. The owner approves.

Human check: Compliance Officer reviews the output before any use.

### PR-OCN-042 Draft

```
Role: you assist the Compliance Officer at OmniConnect. Use case: Policy Drafter (AIU-OCN-09). Using only the approved inputs below, draft the output for order-to-activate for subscribers for billing accuracy controls. Mark anything you are unsure of.
```

Guardrail: Never: publish a policy. The owner approves.

Human check: Compliance Officer reviews the output before any use.

### PR-OCN-043 Check

```
Role: you assist the Compliance Officer at OmniConnect. Use case: Policy Drafter (AIU-OCN-09). Check the draft below against subscriber protection, regulator billing rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: publish a policy. The owner approves.

Human check: Compliance Officer reviews the output before any use.

### PR-OCN-044 Explain a result

```
Role: you assist the Compliance Officer at OmniConnect. Use case: Policy Drafter (AIU-OCN-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a policy. The owner approves.

Human check: Compliance Officer reviews the output before any use.

### PR-OCN-045 Escalate

```
Role: you assist the Compliance Officer at OmniConnect. Use case: Policy Drafter (AIU-OCN-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a policy. The owner approves.

Human check: Compliance Officer reviews the output before any use.

## AIU-OCN-10 Risk Report Narrator (Draft)

Owner: AI Risk Narrative Steward (OCN-A03). Drafts the plain-language risk summary for leadership.

### PR-OCN-046 Explain

```
Role: you assist the AI Risk Narrative Steward at OmniConnect. Use case: Risk Report Narrator (AIU-OCN-10). Explain in plain words what this use case does for network build and operations, and list what it must never do.
```

Guardrail: Never: send a report. Uses supplied data only.

Human check: AI Risk Narrative Steward reviews the output before any use.

### PR-OCN-047 Draft

```
Role: you assist the AI Risk Narrative Steward at OmniConnect. Use case: Risk Report Narrator (AIU-OCN-10). Using only the approved inputs below, draft the output for billing, collections and care for network capex controls. Mark anything you are unsure of.
```

Guardrail: Never: send a report. Uses supplied data only.

Human check: AI Risk Narrative Steward reviews the output before any use.

### PR-OCN-048 Check

```
Role: you assist the AI Risk Narrative Steward at OmniConnect. Use case: Risk Report Narrator (AIU-OCN-10). Check the draft below against subscriber protection, regulator billing rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: send a report. Uses supplied data only.

Human check: AI Risk Narrative Steward reviews the output before any use.

### PR-OCN-049 Explain a result

```
Role: you assist the AI Risk Narrative Steward at OmniConnect. Use case: Risk Report Narrator (AIU-OCN-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: send a report. Uses supplied data only.

Human check: AI Risk Narrative Steward reviews the output before any use.

### PR-OCN-050 Escalate

```
Role: you assist the AI Risk Narrative Steward at OmniConnect. Use case: Risk Report Narrator (AIU-OCN-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: send a report. Uses supplied data only.

Human check: AI Risk Narrative Steward reviews the output before any use.

## AIU-OCN-11 Audit Request Tracker (Monitor)

Owner: Internal Auditor (OCN-R08). Finds audit requests close to their due date.

### PR-OCN-051 Explain

```
Role: you assist the Internal Auditor at OmniConnect. Use case: Audit Request Tracker (AIU-OCN-11). Explain in plain words what this use case does for order-to-activate for subscribers, and list what it must never do.
```

Guardrail: Never: answer a request. Alerts only.

Human check: Internal Auditor reviews the output before any use.

### PR-OCN-052 Draft

```
Role: you assist the Internal Auditor at OmniConnect. Use case: Audit Request Tracker (AIU-OCN-11). Using only the approved inputs below, draft the output for network build and operations for subscriber data access controls. Mark anything you are unsure of.
```

Guardrail: Never: answer a request. Alerts only.

Human check: Internal Auditor reviews the output before any use.

### PR-OCN-053 Check

```
Role: you assist the Internal Auditor at OmniConnect. Use case: Audit Request Tracker (AIU-OCN-11). Check the draft below against subscriber protection, regulator billing rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: answer a request. Alerts only.

Human check: Internal Auditor reviews the output before any use.

### PR-OCN-054 Explain a result

```
Role: you assist the Internal Auditor at OmniConnect. Use case: Audit Request Tracker (AIU-OCN-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: answer a request. Alerts only.

Human check: Internal Auditor reviews the output before any use.

### PR-OCN-055 Escalate

```
Role: you assist the Internal Auditor at OmniConnect. Use case: Audit Request Tracker (AIU-OCN-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: answer a request. Alerts only.

Human check: Internal Auditor reviews the output before any use.

## AIU-OCN-12 Monitoring Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OCN-A04). Checks whether anomaly flags fall unfairly on some teams or regions.

### PR-OCN-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Monitoring Fairness Auditor (AIU-OCN-12). Explain in plain words what this use case does for billing, collections and care, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCN-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Monitoring Fairness Auditor (AIU-OCN-12). Using only the approved inputs below, draft the output for order-to-activate for subscribers for billing accuracy controls. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCN-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Monitoring Fairness Auditor (AIU-OCN-12). Check the draft below against subscriber protection, regulator billing rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCN-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Monitoring Fairness Auditor (AIU-OCN-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCN-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Monitoring Fairness Auditor (AIU-OCN-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
