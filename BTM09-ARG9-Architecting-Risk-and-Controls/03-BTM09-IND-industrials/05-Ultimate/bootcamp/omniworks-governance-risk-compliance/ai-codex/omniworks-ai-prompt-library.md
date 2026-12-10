# OmniWorks AI prompt library (BTM09)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OW-01 Anomaly Spotter (Monitor)

Owner: AI Control Monitoring Owner (OW-A01). Finds unusual transactions that may break a control.

### PR-OW-001 Explain

```
Role: you assist the AI Control Monitoring Owner at OmniWorks. Use case: Anomaly Spotter (AIU-OW-01). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: block a transaction. Alerts the control owner.

Human check: AI Control Monitoring Owner reviews the output before any use.

### PR-OW-002 Draft

```
Role: you assist the AI Control Monitoring Owner at OmniWorks. Use case: Anomaly Spotter (AIU-OW-01). Using only the approved inputs below, draft the output for field service and spare parts for warranty claim controls. Mark anything you are unsure of.
```

Guardrail: Never: block a transaction. Alerts the control owner.

Human check: AI Control Monitoring Owner reviews the output before any use.

### PR-OW-003 Check

```
Role: you assist the AI Control Monitoring Owner at OmniWorks. Use case: Anomaly Spotter (AIU-OW-01). Check the draft below against export control rules, contract accounting and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: block a transaction. Alerts the control owner.

Human check: AI Control Monitoring Owner reviews the output before any use.

### PR-OW-004 Explain a result

```
Role: you assist the AI Control Monitoring Owner at OmniWorks. Use case: Anomaly Spotter (AIU-OW-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: block a transaction. Alerts the control owner.

Human check: AI Control Monitoring Owner reviews the output before any use.

### PR-OW-005 Escalate

```
Role: you assist the AI Control Monitoring Owner at OmniWorks. Use case: Anomaly Spotter (AIU-OW-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: block a transaction. Alerts the control owner.

Human check: AI Control Monitoring Owner reviews the output before any use.

## AIU-OW-02 Risk Suggester (Recommend)

Owner: AI Risk Suggestion Reviewer (OW-A02). Suggests risks from process changes and past issues.

### PR-OW-006 Explain

```
Role: you assist the AI Risk Suggestion Reviewer at OmniWorks. Use case: Risk Suggester (AIU-OW-02). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: rate a risk. The risk owner decides.

Human check: AI Risk Suggestion Reviewer reviews the output before any use.

### PR-OW-007 Draft

```
Role: you assist the AI Risk Suggestion Reviewer at OmniWorks. Use case: Risk Suggester (AIU-OW-02). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for project cost controls. Mark anything you are unsure of.
```

Guardrail: Never: rate a risk. The risk owner decides.

Human check: AI Risk Suggestion Reviewer reviews the output before any use.

### PR-OW-008 Check

```
Role: you assist the AI Risk Suggestion Reviewer at OmniWorks. Use case: Risk Suggester (AIU-OW-02). Check the draft below against export control rules, contract accounting and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: rate a risk. The risk owner decides.

Human check: AI Risk Suggestion Reviewer reviews the output before any use.

### PR-OW-009 Explain a result

```
Role: you assist the AI Risk Suggestion Reviewer at OmniWorks. Use case: Risk Suggester (AIU-OW-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: rate a risk. The risk owner decides.

Human check: AI Risk Suggestion Reviewer reviews the output before any use.

### PR-OW-010 Escalate

```
Role: you assist the AI Risk Suggestion Reviewer at OmniWorks. Use case: Risk Suggester (AIU-OW-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: rate a risk. The risk owner decides.

Human check: AI Risk Suggestion Reviewer reviews the output before any use.

## AIU-OW-03 Control Gap Finder (Recommend)

Owner: Internal Controls Lead (OW-R04). Finds key risks with no or weak controls.

### PR-OW-011 Explain

```
Role: you assist the Internal Controls Lead at OmniWorks. Use case: Control Gap Finder (AIU-OW-03). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: approve a control. The lead decides.

Human check: Internal Controls Lead reviews the output before any use.

### PR-OW-012 Draft

```
Role: you assist the Internal Controls Lead at OmniWorks. Use case: Control Gap Finder (AIU-OW-03). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for export control checks. Mark anything you are unsure of.
```

Guardrail: Never: approve a control. The lead decides.

Human check: Internal Controls Lead reviews the output before any use.

### PR-OW-013 Check

```
Role: you assist the Internal Controls Lead at OmniWorks. Use case: Control Gap Finder (AIU-OW-03). Check the draft below against export control rules, contract accounting and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: approve a control. The lead decides.

Human check: Internal Controls Lead reviews the output before any use.

### PR-OW-014 Explain a result

```
Role: you assist the Internal Controls Lead at OmniWorks. Use case: Control Gap Finder (AIU-OW-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a control. The lead decides.

Human check: Internal Controls Lead reviews the output before any use.

### PR-OW-015 Escalate

```
Role: you assist the Internal Controls Lead at OmniWorks. Use case: Control Gap Finder (AIU-OW-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a control. The lead decides.

Human check: Internal Controls Lead reviews the output before any use.

## AIU-OW-04 Access Conflict Checker (Monitor)

Owner: Access Governance Lead (OW-R05). Checks access requests against the duty rule set.

### PR-OW-016 Explain

```
Role: you assist the Access Governance Lead at OmniWorks. Use case: Access Conflict Checker (AIU-OW-04). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: grant access. The approver decides.

Human check: Access Governance Lead reviews the output before any use.

### PR-OW-017 Draft

```
Role: you assist the Access Governance Lead at OmniWorks. Use case: Access Conflict Checker (AIU-OW-04). Using only the approved inputs below, draft the output for field service and spare parts for warranty claim controls. Mark anything you are unsure of.
```

Guardrail: Never: grant access. The approver decides.

Human check: Access Governance Lead reviews the output before any use.

### PR-OW-018 Check

```
Role: you assist the Access Governance Lead at OmniWorks. Use case: Access Conflict Checker (AIU-OW-04). Check the draft below against export control rules, contract accounting and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: grant access. The approver decides.

Human check: Access Governance Lead reviews the output before any use.

### PR-OW-019 Explain a result

```
Role: you assist the Access Governance Lead at OmniWorks. Use case: Access Conflict Checker (AIU-OW-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: grant access. The approver decides.

Human check: Access Governance Lead reviews the output before any use.

### PR-OW-020 Escalate

```
Role: you assist the Access Governance Lead at OmniWorks. Use case: Access Conflict Checker (AIU-OW-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: grant access. The approver decides.

Human check: Access Governance Lead reviews the output before any use.

## AIU-OW-05 Emergency Access Reviewer (Monitor)

Owner: Access Governance Lead (OW-R05). Flags unusual actions during emergency access.

### PR-OW-021 Explain

```
Role: you assist the Access Governance Lead at OmniWorks. Use case: Emergency Access Reviewer (AIU-OW-05). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: remove access. Reports to the owner.

Human check: Access Governance Lead reviews the output before any use.

### PR-OW-022 Draft

```
Role: you assist the Access Governance Lead at OmniWorks. Use case: Emergency Access Reviewer (AIU-OW-05). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for project cost controls. Mark anything you are unsure of.
```

Guardrail: Never: remove access. Reports to the owner.

Human check: Access Governance Lead reviews the output before any use.

### PR-OW-023 Check

```
Role: you assist the Access Governance Lead at OmniWorks. Use case: Emergency Access Reviewer (AIU-OW-05). Check the draft below against export control rules, contract accounting and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: remove access. Reports to the owner.

Human check: Access Governance Lead reviews the output before any use.

### PR-OW-024 Explain a result

```
Role: you assist the Access Governance Lead at OmniWorks. Use case: Emergency Access Reviewer (AIU-OW-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: remove access. Reports to the owner.

Human check: Access Governance Lead reviews the output before any use.

### PR-OW-025 Escalate

```
Role: you assist the Access Governance Lead at OmniWorks. Use case: Emergency Access Reviewer (AIU-OW-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: remove access. Reports to the owner.

Human check: Access Governance Lead reviews the output before any use.

## AIU-OW-06 Evidence Collector (Draft)

Owner: Control Tester (OW-R06). Gathers evidence for a control test from system logs.

### PR-OW-026 Explain

```
Role: you assist the Control Tester at OmniWorks. Use case: Evidence Collector (AIU-OW-06). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: sign a test. The tester reviews.

Human check: Control Tester reviews the output before any use.

### PR-OW-027 Draft

```
Role: you assist the Control Tester at OmniWorks. Use case: Evidence Collector (AIU-OW-06). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for export control checks. Mark anything you are unsure of.
```

Guardrail: Never: sign a test. The tester reviews.

Human check: Control Tester reviews the output before any use.

### PR-OW-028 Check

```
Role: you assist the Control Tester at OmniWorks. Use case: Evidence Collector (AIU-OW-06). Check the draft below against export control rules, contract accounting and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: sign a test. The tester reviews.

Human check: Control Tester reviews the output before any use.

### PR-OW-029 Explain a result

```
Role: you assist the Control Tester at OmniWorks. Use case: Evidence Collector (AIU-OW-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: sign a test. The tester reviews.

Human check: Control Tester reviews the output before any use.

### PR-OW-030 Escalate

```
Role: you assist the Control Tester at OmniWorks. Use case: Evidence Collector (AIU-OW-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: sign a test. The tester reviews.

Human check: Control Tester reviews the output before any use.

## AIU-OW-07 Root Cause Drafter (Draft)

Owner: Control Owner (OW-R03). Drafts a root cause for a control issue.

### PR-OW-031 Explain

```
Role: you assist the Control Owner at OmniWorks. Use case: Root Cause Drafter (AIU-OW-07). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: close an issue. The owner approves.

Human check: Control Owner reviews the output before any use.

### PR-OW-032 Draft

```
Role: you assist the Control Owner at OmniWorks. Use case: Root Cause Drafter (AIU-OW-07). Using only the approved inputs below, draft the output for field service and spare parts for warranty claim controls. Mark anything you are unsure of.
```

Guardrail: Never: close an issue. The owner approves.

Human check: Control Owner reviews the output before any use.

### PR-OW-033 Check

```
Role: you assist the Control Owner at OmniWorks. Use case: Root Cause Drafter (AIU-OW-07). Check the draft below against export control rules, contract accounting and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: close an issue. The owner approves.

Human check: Control Owner reviews the output before any use.

### PR-OW-034 Explain a result

```
Role: you assist the Control Owner at OmniWorks. Use case: Root Cause Drafter (AIU-OW-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: close an issue. The owner approves.

Human check: Control Owner reviews the output before any use.

### PR-OW-035 Escalate

```
Role: you assist the Control Owner at OmniWorks. Use case: Root Cause Drafter (AIU-OW-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: close an issue. The owner approves.

Human check: Control Owner reviews the output before any use.

## AIU-OW-08 Rule Change Watcher (Monitor)

Owner: Compliance Officer (OW-R07). Finds new external rules that affect policies.

### PR-OW-036 Explain

```
Role: you assist the Compliance Officer at OmniWorks. Use case: Rule Change Watcher (AIU-OW-08). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: change a policy. Alerts the officer.

Human check: Compliance Officer reviews the output before any use.

### PR-OW-037 Draft

```
Role: you assist the Compliance Officer at OmniWorks. Use case: Rule Change Watcher (AIU-OW-08). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for project cost controls. Mark anything you are unsure of.
```

Guardrail: Never: change a policy. Alerts the officer.

Human check: Compliance Officer reviews the output before any use.

### PR-OW-038 Check

```
Role: you assist the Compliance Officer at OmniWorks. Use case: Rule Change Watcher (AIU-OW-08). Check the draft below against export control rules, contract accounting and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: change a policy. Alerts the officer.

Human check: Compliance Officer reviews the output before any use.

### PR-OW-039 Explain a result

```
Role: you assist the Compliance Officer at OmniWorks. Use case: Rule Change Watcher (AIU-OW-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a policy. Alerts the officer.

Human check: Compliance Officer reviews the output before any use.

### PR-OW-040 Escalate

```
Role: you assist the Compliance Officer at OmniWorks. Use case: Rule Change Watcher (AIU-OW-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a policy. Alerts the officer.

Human check: Compliance Officer reviews the output before any use.

## AIU-OW-09 Policy Drafter (Draft)

Owner: Compliance Officer (OW-R07). Drafts policy text from a rule change.

### PR-OW-041 Explain

```
Role: you assist the Compliance Officer at OmniWorks. Use case: Policy Drafter (AIU-OW-09). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: publish a policy. The owner approves.

Human check: Compliance Officer reviews the output before any use.

### PR-OW-042 Draft

```
Role: you assist the Compliance Officer at OmniWorks. Use case: Policy Drafter (AIU-OW-09). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for export control checks. Mark anything you are unsure of.
```

Guardrail: Never: publish a policy. The owner approves.

Human check: Compliance Officer reviews the output before any use.

### PR-OW-043 Check

```
Role: you assist the Compliance Officer at OmniWorks. Use case: Policy Drafter (AIU-OW-09). Check the draft below against export control rules, contract accounting and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: publish a policy. The owner approves.

Human check: Compliance Officer reviews the output before any use.

### PR-OW-044 Explain a result

```
Role: you assist the Compliance Officer at OmniWorks. Use case: Policy Drafter (AIU-OW-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a policy. The owner approves.

Human check: Compliance Officer reviews the output before any use.

### PR-OW-045 Escalate

```
Role: you assist the Compliance Officer at OmniWorks. Use case: Policy Drafter (AIU-OW-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a policy. The owner approves.

Human check: Compliance Officer reviews the output before any use.

## AIU-OW-10 Risk Report Narrator (Draft)

Owner: AI Risk Narrative Steward (OW-A03). Drafts the plain-language risk summary for leadership.

### PR-OW-046 Explain

```
Role: you assist the AI Risk Narrative Steward at OmniWorks. Use case: Risk Report Narrator (AIU-OW-10). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: send a report. Uses supplied data only.

Human check: AI Risk Narrative Steward reviews the output before any use.

### PR-OW-047 Draft

```
Role: you assist the AI Risk Narrative Steward at OmniWorks. Use case: Risk Report Narrator (AIU-OW-10). Using only the approved inputs below, draft the output for field service and spare parts for warranty claim controls. Mark anything you are unsure of.
```

Guardrail: Never: send a report. Uses supplied data only.

Human check: AI Risk Narrative Steward reviews the output before any use.

### PR-OW-048 Check

```
Role: you assist the AI Risk Narrative Steward at OmniWorks. Use case: Risk Report Narrator (AIU-OW-10). Check the draft below against export control rules, contract accounting and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: send a report. Uses supplied data only.

Human check: AI Risk Narrative Steward reviews the output before any use.

### PR-OW-049 Explain a result

```
Role: you assist the AI Risk Narrative Steward at OmniWorks. Use case: Risk Report Narrator (AIU-OW-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: send a report. Uses supplied data only.

Human check: AI Risk Narrative Steward reviews the output before any use.

### PR-OW-050 Escalate

```
Role: you assist the AI Risk Narrative Steward at OmniWorks. Use case: Risk Report Narrator (AIU-OW-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: send a report. Uses supplied data only.

Human check: AI Risk Narrative Steward reviews the output before any use.

## AIU-OW-11 Audit Request Tracker (Monitor)

Owner: Internal Auditor (OW-R08). Finds audit requests close to their due date.

### PR-OW-051 Explain

```
Role: you assist the Internal Auditor at OmniWorks. Use case: Audit Request Tracker (AIU-OW-11). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: answer a request. Alerts only.

Human check: Internal Auditor reviews the output before any use.

### PR-OW-052 Draft

```
Role: you assist the Internal Auditor at OmniWorks. Use case: Audit Request Tracker (AIU-OW-11). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for project cost controls. Mark anything you are unsure of.
```

Guardrail: Never: answer a request. Alerts only.

Human check: Internal Auditor reviews the output before any use.

### PR-OW-053 Check

```
Role: you assist the Internal Auditor at OmniWorks. Use case: Audit Request Tracker (AIU-OW-11). Check the draft below against export control rules, contract accounting and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: answer a request. Alerts only.

Human check: Internal Auditor reviews the output before any use.

### PR-OW-054 Explain a result

```
Role: you assist the Internal Auditor at OmniWorks. Use case: Audit Request Tracker (AIU-OW-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: answer a request. Alerts only.

Human check: Internal Auditor reviews the output before any use.

### PR-OW-055 Escalate

```
Role: you assist the Internal Auditor at OmniWorks. Use case: Audit Request Tracker (AIU-OW-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: answer a request. Alerts only.

Human check: Internal Auditor reviews the output before any use.

## AIU-OW-12 Monitoring Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OW-A04). Checks whether anomaly flags fall unfairly on some teams or regions.

### PR-OW-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Monitoring Fairness Auditor (AIU-OW-12). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Monitoring Fairness Auditor (AIU-OW-12). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for export control checks. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Monitoring Fairness Auditor (AIU-OW-12). Check the draft below against export control rules, contract accounting and the internal control policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Monitoring Fairness Auditor (AIU-OW-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Monitoring Fairness Auditor (AIU-OW-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
