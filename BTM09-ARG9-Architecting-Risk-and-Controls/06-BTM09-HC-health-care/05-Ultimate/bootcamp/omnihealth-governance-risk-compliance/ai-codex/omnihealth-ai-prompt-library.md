# OmniHealth AI prompt library (BTM09)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OHS-01 Anomaly Spotter (Monitor)

Owner: AI Control Monitoring Owner (OHS-A01). Finds unusual transactions that may break a control.

### PR-OHS-001 Explain

```
Role: you assist the AI Control Monitoring Owner at OmniHealth. Use case: Anomaly Spotter (AIU-OHS-01). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: block a transaction. Alerts the control owner.

Human check: AI Control Monitoring Owner reviews the output before any use.

### PR-OHS-002 Draft

```
Role: you assist the AI Control Monitoring Owner at OmniHealth. Use case: Anomaly Spotter (AIU-OHS-01). Using only the approved inputs below, draft the output for finance, billing and claims for billing accuracy controls. Mark anything you are unsure of.
```

Guardrail: Never: block a transaction. Alerts the control owner.

Human check: AI Control Monitoring Owner reviews the output before any use.

### PR-OHS-003 Check

```
Role: you assist the AI Control Monitoring Owner at OmniHealth. Use case: Anomaly Spotter (AIU-OHS-01). Check the draft below against patient safety, controlled drug rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: block a transaction. Alerts the control owner.

Human check: AI Control Monitoring Owner reviews the output before any use.

### PR-OHS-004 Explain a result

```
Role: you assist the AI Control Monitoring Owner at OmniHealth. Use case: Anomaly Spotter (AIU-OHS-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: block a transaction. Alerts the control owner.

Human check: AI Control Monitoring Owner reviews the output before any use.

### PR-OHS-005 Escalate

```
Role: you assist the AI Control Monitoring Owner at OmniHealth. Use case: Anomaly Spotter (AIU-OHS-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: block a transaction. Alerts the control owner.

Human check: AI Control Monitoring Owner reviews the output before any use.

## AIU-OHS-02 Risk Suggester (Recommend)

Owner: AI Risk Suggestion Reviewer (OHS-A02). Suggests risks from process changes and past issues.

### PR-OHS-006 Explain

```
Role: you assist the AI Risk Suggestion Reviewer at OmniHealth. Use case: Risk Suggester (AIU-OHS-02). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: rate a risk. The risk owner decides.

Human check: AI Risk Suggestion Reviewer reviews the output before any use.

### PR-OHS-007 Draft

```
Role: you assist the AI Risk Suggestion Reviewer at OmniHealth. Use case: Risk Suggester (AIU-OHS-02). Using only the approved inputs below, draft the output for clinical procurement and theatre services for clinical supply controls. Mark anything you are unsure of.
```

Guardrail: Never: rate a risk. The risk owner decides.

Human check: AI Risk Suggestion Reviewer reviews the output before any use.

### PR-OHS-008 Check

```
Role: you assist the AI Risk Suggestion Reviewer at OmniHealth. Use case: Risk Suggester (AIU-OHS-02). Check the draft below against patient safety, controlled drug rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: rate a risk. The risk owner decides.

Human check: AI Risk Suggestion Reviewer reviews the output before any use.

### PR-OHS-009 Explain a result

```
Role: you assist the AI Risk Suggestion Reviewer at OmniHealth. Use case: Risk Suggester (AIU-OHS-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: rate a risk. The risk owner decides.

Human check: AI Risk Suggestion Reviewer reviews the output before any use.

### PR-OHS-010 Escalate

```
Role: you assist the AI Risk Suggestion Reviewer at OmniHealth. Use case: Risk Suggester (AIU-OHS-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: rate a risk. The risk owner decides.

Human check: AI Risk Suggestion Reviewer reviews the output before any use.

## AIU-OHS-03 Control Gap Finder (Recommend)

Owner: Internal Controls Lead (OHS-R04). Finds key risks with no or weak controls.

### PR-OHS-011 Explain

```
Role: you assist the Internal Controls Lead at OmniHealth. Use case: Control Gap Finder (AIU-OHS-03). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: approve a control. The lead decides.

Human check: Internal Controls Lead reviews the output before any use.

### PR-OHS-012 Draft

```
Role: you assist the Internal Controls Lead at OmniHealth. Use case: Control Gap Finder (AIU-OHS-03). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for controlled drug controls. Mark anything you are unsure of.
```

Guardrail: Never: approve a control. The lead decides.

Human check: Internal Controls Lead reviews the output before any use.

### PR-OHS-013 Check

```
Role: you assist the Internal Controls Lead at OmniHealth. Use case: Control Gap Finder (AIU-OHS-03). Check the draft below against patient safety, controlled drug rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: approve a control. The lead decides.

Human check: Internal Controls Lead reviews the output before any use.

### PR-OHS-014 Explain a result

```
Role: you assist the Internal Controls Lead at OmniHealth. Use case: Control Gap Finder (AIU-OHS-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a control. The lead decides.

Human check: Internal Controls Lead reviews the output before any use.

### PR-OHS-015 Escalate

```
Role: you assist the Internal Controls Lead at OmniHealth. Use case: Control Gap Finder (AIU-OHS-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a control. The lead decides.

Human check: Internal Controls Lead reviews the output before any use.

## AIU-OHS-04 Access Conflict Checker (Monitor)

Owner: Access Governance Lead (OHS-R05). Checks access requests against the duty rule set.

### PR-OHS-016 Explain

```
Role: you assist the Access Governance Lead at OmniHealth. Use case: Access Conflict Checker (AIU-OHS-04). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: grant access. The approver decides.

Human check: Access Governance Lead reviews the output before any use.

### PR-OHS-017 Draft

```
Role: you assist the Access Governance Lead at OmniHealth. Use case: Access Conflict Checker (AIU-OHS-04). Using only the approved inputs below, draft the output for finance, billing and claims for billing accuracy controls. Mark anything you are unsure of.
```

Guardrail: Never: grant access. The approver decides.

Human check: Access Governance Lead reviews the output before any use.

### PR-OHS-018 Check

```
Role: you assist the Access Governance Lead at OmniHealth. Use case: Access Conflict Checker (AIU-OHS-04). Check the draft below against patient safety, controlled drug rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: grant access. The approver decides.

Human check: Access Governance Lead reviews the output before any use.

### PR-OHS-019 Explain a result

```
Role: you assist the Access Governance Lead at OmniHealth. Use case: Access Conflict Checker (AIU-OHS-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: grant access. The approver decides.

Human check: Access Governance Lead reviews the output before any use.

### PR-OHS-020 Escalate

```
Role: you assist the Access Governance Lead at OmniHealth. Use case: Access Conflict Checker (AIU-OHS-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: grant access. The approver decides.

Human check: Access Governance Lead reviews the output before any use.

## AIU-OHS-05 Emergency Access Reviewer (Monitor)

Owner: Access Governance Lead (OHS-R05). Flags unusual actions during emergency access.

### PR-OHS-021 Explain

```
Role: you assist the Access Governance Lead at OmniHealth. Use case: Emergency Access Reviewer (AIU-OHS-05). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: remove access. Reports to the owner.

Human check: Access Governance Lead reviews the output before any use.

### PR-OHS-022 Draft

```
Role: you assist the Access Governance Lead at OmniHealth. Use case: Emergency Access Reviewer (AIU-OHS-05). Using only the approved inputs below, draft the output for clinical procurement and theatre services for clinical supply controls. Mark anything you are unsure of.
```

Guardrail: Never: remove access. Reports to the owner.

Human check: Access Governance Lead reviews the output before any use.

### PR-OHS-023 Check

```
Role: you assist the Access Governance Lead at OmniHealth. Use case: Emergency Access Reviewer (AIU-OHS-05). Check the draft below against patient safety, controlled drug rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: remove access. Reports to the owner.

Human check: Access Governance Lead reviews the output before any use.

### PR-OHS-024 Explain a result

```
Role: you assist the Access Governance Lead at OmniHealth. Use case: Emergency Access Reviewer (AIU-OHS-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: remove access. Reports to the owner.

Human check: Access Governance Lead reviews the output before any use.

### PR-OHS-025 Escalate

```
Role: you assist the Access Governance Lead at OmniHealth. Use case: Emergency Access Reviewer (AIU-OHS-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: remove access. Reports to the owner.

Human check: Access Governance Lead reviews the output before any use.

## AIU-OHS-06 Evidence Collector (Draft)

Owner: Control Tester (OHS-R06). Gathers evidence for a control test from system logs.

### PR-OHS-026 Explain

```
Role: you assist the Control Tester at OmniHealth. Use case: Evidence Collector (AIU-OHS-06). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: sign a test. The tester reviews.

Human check: Control Tester reviews the output before any use.

### PR-OHS-027 Draft

```
Role: you assist the Control Tester at OmniHealth. Use case: Evidence Collector (AIU-OHS-06). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for controlled drug controls. Mark anything you are unsure of.
```

Guardrail: Never: sign a test. The tester reviews.

Human check: Control Tester reviews the output before any use.

### PR-OHS-028 Check

```
Role: you assist the Control Tester at OmniHealth. Use case: Evidence Collector (AIU-OHS-06). Check the draft below against patient safety, controlled drug rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: sign a test. The tester reviews.

Human check: Control Tester reviews the output before any use.

### PR-OHS-029 Explain a result

```
Role: you assist the Control Tester at OmniHealth. Use case: Evidence Collector (AIU-OHS-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: sign a test. The tester reviews.

Human check: Control Tester reviews the output before any use.

### PR-OHS-030 Escalate

```
Role: you assist the Control Tester at OmniHealth. Use case: Evidence Collector (AIU-OHS-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: sign a test. The tester reviews.

Human check: Control Tester reviews the output before any use.

## AIU-OHS-07 Root Cause Drafter (Draft)

Owner: Control Owner (OHS-R03). Drafts a root cause for a control issue.

### PR-OHS-031 Explain

```
Role: you assist the Control Owner at OmniHealth. Use case: Root Cause Drafter (AIU-OHS-07). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: close an issue. The owner approves.

Human check: Control Owner reviews the output before any use.

### PR-OHS-032 Draft

```
Role: you assist the Control Owner at OmniHealth. Use case: Root Cause Drafter (AIU-OHS-07). Using only the approved inputs below, draft the output for finance, billing and claims for billing accuracy controls. Mark anything you are unsure of.
```

Guardrail: Never: close an issue. The owner approves.

Human check: Control Owner reviews the output before any use.

### PR-OHS-033 Check

```
Role: you assist the Control Owner at OmniHealth. Use case: Root Cause Drafter (AIU-OHS-07). Check the draft below against patient safety, controlled drug rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: close an issue. The owner approves.

Human check: Control Owner reviews the output before any use.

### PR-OHS-034 Explain a result

```
Role: you assist the Control Owner at OmniHealth. Use case: Root Cause Drafter (AIU-OHS-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: close an issue. The owner approves.

Human check: Control Owner reviews the output before any use.

### PR-OHS-035 Escalate

```
Role: you assist the Control Owner at OmniHealth. Use case: Root Cause Drafter (AIU-OHS-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: close an issue. The owner approves.

Human check: Control Owner reviews the output before any use.

## AIU-OHS-08 Rule Change Watcher (Monitor)

Owner: Compliance Officer (OHS-R07). Finds new external rules that affect policies.

### PR-OHS-036 Explain

```
Role: you assist the Compliance Officer at OmniHealth. Use case: Rule Change Watcher (AIU-OHS-08). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: change a policy. Alerts the officer.

Human check: Compliance Officer reviews the output before any use.

### PR-OHS-037 Draft

```
Role: you assist the Compliance Officer at OmniHealth. Use case: Rule Change Watcher (AIU-OHS-08). Using only the approved inputs below, draft the output for clinical procurement and theatre services for clinical supply controls. Mark anything you are unsure of.
```

Guardrail: Never: change a policy. Alerts the officer.

Human check: Compliance Officer reviews the output before any use.

### PR-OHS-038 Check

```
Role: you assist the Compliance Officer at OmniHealth. Use case: Rule Change Watcher (AIU-OHS-08). Check the draft below against patient safety, controlled drug rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: change a policy. Alerts the officer.

Human check: Compliance Officer reviews the output before any use.

### PR-OHS-039 Explain a result

```
Role: you assist the Compliance Officer at OmniHealth. Use case: Rule Change Watcher (AIU-OHS-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a policy. Alerts the officer.

Human check: Compliance Officer reviews the output before any use.

### PR-OHS-040 Escalate

```
Role: you assist the Compliance Officer at OmniHealth. Use case: Rule Change Watcher (AIU-OHS-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a policy. Alerts the officer.

Human check: Compliance Officer reviews the output before any use.

## AIU-OHS-09 Policy Drafter (Draft)

Owner: Compliance Officer (OHS-R07). Drafts policy text from a rule change.

### PR-OHS-041 Explain

```
Role: you assist the Compliance Officer at OmniHealth. Use case: Policy Drafter (AIU-OHS-09). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: publish a policy. The owner approves.

Human check: Compliance Officer reviews the output before any use.

### PR-OHS-042 Draft

```
Role: you assist the Compliance Officer at OmniHealth. Use case: Policy Drafter (AIU-OHS-09). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for controlled drug controls. Mark anything you are unsure of.
```

Guardrail: Never: publish a policy. The owner approves.

Human check: Compliance Officer reviews the output before any use.

### PR-OHS-043 Check

```
Role: you assist the Compliance Officer at OmniHealth. Use case: Policy Drafter (AIU-OHS-09). Check the draft below against patient safety, controlled drug rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: publish a policy. The owner approves.

Human check: Compliance Officer reviews the output before any use.

### PR-OHS-044 Explain a result

```
Role: you assist the Compliance Officer at OmniHealth. Use case: Policy Drafter (AIU-OHS-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a policy. The owner approves.

Human check: Compliance Officer reviews the output before any use.

### PR-OHS-045 Escalate

```
Role: you assist the Compliance Officer at OmniHealth. Use case: Policy Drafter (AIU-OHS-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a policy. The owner approves.

Human check: Compliance Officer reviews the output before any use.

## AIU-OHS-10 Risk Report Narrator (Draft)

Owner: AI Risk Narrative Steward (OHS-A03). Drafts the plain-language risk summary for leadership.

### PR-OHS-046 Explain

```
Role: you assist the AI Risk Narrative Steward at OmniHealth. Use case: Risk Report Narrator (AIU-OHS-10). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: send a report. Uses supplied data only.

Human check: AI Risk Narrative Steward reviews the output before any use.

### PR-OHS-047 Draft

```
Role: you assist the AI Risk Narrative Steward at OmniHealth. Use case: Risk Report Narrator (AIU-OHS-10). Using only the approved inputs below, draft the output for finance, billing and claims for billing accuracy controls. Mark anything you are unsure of.
```

Guardrail: Never: send a report. Uses supplied data only.

Human check: AI Risk Narrative Steward reviews the output before any use.

### PR-OHS-048 Check

```
Role: you assist the AI Risk Narrative Steward at OmniHealth. Use case: Risk Report Narrator (AIU-OHS-10). Check the draft below against patient safety, controlled drug rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: send a report. Uses supplied data only.

Human check: AI Risk Narrative Steward reviews the output before any use.

### PR-OHS-049 Explain a result

```
Role: you assist the AI Risk Narrative Steward at OmniHealth. Use case: Risk Report Narrator (AIU-OHS-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: send a report. Uses supplied data only.

Human check: AI Risk Narrative Steward reviews the output before any use.

### PR-OHS-050 Escalate

```
Role: you assist the AI Risk Narrative Steward at OmniHealth. Use case: Risk Report Narrator (AIU-OHS-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: send a report. Uses supplied data only.

Human check: AI Risk Narrative Steward reviews the output before any use.

## AIU-OHS-11 Audit Request Tracker (Monitor)

Owner: Internal Auditor (OHS-R08). Finds audit requests close to their due date.

### PR-OHS-051 Explain

```
Role: you assist the Internal Auditor at OmniHealth. Use case: Audit Request Tracker (AIU-OHS-11). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: answer a request. Alerts only.

Human check: Internal Auditor reviews the output before any use.

### PR-OHS-052 Draft

```
Role: you assist the Internal Auditor at OmniHealth. Use case: Audit Request Tracker (AIU-OHS-11). Using only the approved inputs below, draft the output for clinical procurement and theatre services for clinical supply controls. Mark anything you are unsure of.
```

Guardrail: Never: answer a request. Alerts only.

Human check: Internal Auditor reviews the output before any use.

### PR-OHS-053 Check

```
Role: you assist the Internal Auditor at OmniHealth. Use case: Audit Request Tracker (AIU-OHS-11). Check the draft below against patient safety, controlled drug rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: answer a request. Alerts only.

Human check: Internal Auditor reviews the output before any use.

### PR-OHS-054 Explain a result

```
Role: you assist the Internal Auditor at OmniHealth. Use case: Audit Request Tracker (AIU-OHS-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: answer a request. Alerts only.

Human check: Internal Auditor reviews the output before any use.

### PR-OHS-055 Escalate

```
Role: you assist the Internal Auditor at OmniHealth. Use case: Audit Request Tracker (AIU-OHS-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: answer a request. Alerts only.

Human check: Internal Auditor reviews the output before any use.

## AIU-OHS-12 Monitoring Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OHS-A04). Checks whether anomaly flags fall unfairly on some teams or regions.

### PR-OHS-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Monitoring Fairness Auditor (AIU-OHS-12). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Monitoring Fairness Auditor (AIU-OHS-12). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for controlled drug controls. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Monitoring Fairness Auditor (AIU-OHS-12). Check the draft below against patient safety, controlled drug rules and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Monitoring Fairness Auditor (AIU-OHS-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Monitoring Fairness Auditor (AIU-OHS-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
