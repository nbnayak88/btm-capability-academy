# OmniWorks AI prompt library (BTM08)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OW-01 Mapping Suggester (Recommend)

Owner: AI Mapping Assistant Owner (OW-A01). Suggests field mappings between two message formats.

### PR-OW-001 Explain

```
Role: you assist the AI Mapping Assistant Owner at OmniWorks. Use case: Mapping Suggester (AIU-OW-01). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OW-002 Draft

```
Role: you assist the AI Mapping Assistant Owner at OmniWorks. Use case: Mapping Suggester (AIU-OW-01). Using only the approved inputs below, draft the output for field service and spare parts for the service ticket interface. Mark anything you are unsure of.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OW-003 Check

```
Role: you assist the AI Mapping Assistant Owner at OmniWorks. Use case: Mapping Suggester (AIU-OW-01). Check the draft below against export control rules, supplier agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OW-004 Explain a result

```
Role: you assist the AI Mapping Assistant Owner at OmniWorks. Use case: Mapping Suggester (AIU-OW-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OW-005 Escalate

```
Role: you assist the AI Mapping Assistant Owner at OmniWorks. Use case: Mapping Suggester (AIU-OW-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

## AIU-OW-02 Flow Drafter (Draft)

Owner: AI Flow Design Reviewer (OW-A02). Drafts an integration flow from a description.

### PR-OW-006 Explain

```
Role: you assist the AI Flow Design Reviewer at OmniWorks. Use case: Flow Drafter (AIU-OW-02). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OW-007 Draft

```
Role: you assist the AI Flow Design Reviewer at OmniWorks. Use case: Flow Drafter (AIU-OW-02). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for the engineering data feed. Mark anything you are unsure of.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OW-008 Check

```
Role: you assist the AI Flow Design Reviewer at OmniWorks. Use case: Flow Drafter (AIU-OW-02). Check the draft below against export control rules, supplier agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OW-009 Explain a result

```
Role: you assist the AI Flow Design Reviewer at OmniWorks. Use case: Flow Drafter (AIU-OW-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OW-010 Escalate

```
Role: you assist the AI Flow Design Reviewer at OmniWorks. Use case: Flow Drafter (AIU-OW-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

## AIU-OW-03 Point-to-Point Finder (Monitor)

Owner: Integration Architect (OW-R02). Finds links that bypass the platform.

### PR-OW-011 Explain

```
Role: you assist the Integration Architect at OmniWorks. Use case: Point-to-Point Finder (AIU-OW-03). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OW-012 Draft

```
Role: you assist the Integration Architect at OmniWorks. Use case: Point-to-Point Finder (AIU-OW-03). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for the supplier order exchange. Mark anything you are unsure of.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OW-013 Check

```
Role: you assist the Integration Architect at OmniWorks. Use case: Point-to-Point Finder (AIU-OW-03). Check the draft below against export control rules, supplier agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OW-014 Explain a result

```
Role: you assist the Integration Architect at OmniWorks. Use case: Point-to-Point Finder (AIU-OW-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OW-015 Escalate

```
Role: you assist the Integration Architect at OmniWorks. Use case: Point-to-Point Finder (AIU-OW-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

## AIU-OW-04 Standard Content Finder (Recommend)

Owner: Integration Architect (OW-R02). Suggests prebuilt content for an interface need.

### PR-OW-016 Explain

```
Role: you assist the Integration Architect at OmniWorks. Use case: Standard Content Finder (AIU-OW-04). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OW-017 Draft

```
Role: you assist the Integration Architect at OmniWorks. Use case: Standard Content Finder (AIU-OW-04). Using only the approved inputs below, draft the output for field service and spare parts for the service ticket interface. Mark anything you are unsure of.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OW-018 Check

```
Role: you assist the Integration Architect at OmniWorks. Use case: Standard Content Finder (AIU-OW-04). Check the draft below against export control rules, supplier agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OW-019 Explain a result

```
Role: you assist the Integration Architect at OmniWorks. Use case: Standard Content Finder (AIU-OW-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OW-020 Escalate

```
Role: you assist the Integration Architect at OmniWorks. Use case: Standard Content Finder (AIU-OW-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

## AIU-OW-05 API Doc Drafter (Draft)

Owner: API Product Owner (OW-R03). Drafts API documentation from the design.

### PR-OW-021 Explain

```
Role: you assist the API Product Owner at OmniWorks. Use case: API Doc Drafter (AIU-OW-05). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OW-022 Draft

```
Role: you assist the API Product Owner at OmniWorks. Use case: API Doc Drafter (AIU-OW-05). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for the engineering data feed. Mark anything you are unsure of.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OW-023 Check

```
Role: you assist the API Product Owner at OmniWorks. Use case: API Doc Drafter (AIU-OW-05). Check the draft below against export control rules, supplier agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OW-024 Explain a result

```
Role: you assist the API Product Owner at OmniWorks. Use case: API Doc Drafter (AIU-OW-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OW-025 Escalate

```
Role: you assist the API Product Owner at OmniWorks. Use case: API Doc Drafter (AIU-OW-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

## AIU-OW-06 Failure Pattern Watcher (Monitor)

Owner: Integration Operations Analyst (OW-R08). Groups failures by cause.

### PR-OW-026 Explain

```
Role: you assist the Integration Operations Analyst at OmniWorks. Use case: Failure Pattern Watcher (AIU-OW-06). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OW-027 Draft

```
Role: you assist the Integration Operations Analyst at OmniWorks. Use case: Failure Pattern Watcher (AIU-OW-06). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for the supplier order exchange. Mark anything you are unsure of.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OW-028 Check

```
Role: you assist the Integration Operations Analyst at OmniWorks. Use case: Failure Pattern Watcher (AIU-OW-06). Check the draft below against export control rules, supplier agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OW-029 Explain a result

```
Role: you assist the Integration Operations Analyst at OmniWorks. Use case: Failure Pattern Watcher (AIU-OW-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OW-030 Escalate

```
Role: you assist the Integration Operations Analyst at OmniWorks. Use case: Failure Pattern Watcher (AIU-OW-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

## AIU-OW-07 Reject Reason Explainer (Draft)

Owner: Data Owner (OW-R07). Explains in plain words why a message was rejected.

### PR-OW-031 Explain

```
Role: you assist the Data Owner at OmniWorks. Use case: Reject Reason Explainer (AIU-OW-07). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OW-032 Draft

```
Role: you assist the Data Owner at OmniWorks. Use case: Reject Reason Explainer (AIU-OW-07). Using only the approved inputs below, draft the output for field service and spare parts for the service ticket interface. Mark anything you are unsure of.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OW-033 Check

```
Role: you assist the Data Owner at OmniWorks. Use case: Reject Reason Explainer (AIU-OW-07). Check the draft below against export control rules, supplier agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OW-034 Explain a result

```
Role: you assist the Data Owner at OmniWorks. Use case: Reject Reason Explainer (AIU-OW-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OW-035 Escalate

```
Role: you assist the Data Owner at OmniWorks. Use case: Reject Reason Explainer (AIU-OW-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

## AIU-OW-08 Partner Delay Watcher (Monitor)

Owner: Partner Onboarding Lead (OW-R06). Finds partners whose messages arrive late.

### PR-OW-036 Explain

```
Role: you assist the Partner Onboarding Lead at OmniWorks. Use case: Partner Delay Watcher (AIU-OW-08). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OW-037 Draft

```
Role: you assist the Partner Onboarding Lead at OmniWorks. Use case: Partner Delay Watcher (AIU-OW-08). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for the engineering data feed. Mark anything you are unsure of.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OW-038 Check

```
Role: you assist the Partner Onboarding Lead at OmniWorks. Use case: Partner Delay Watcher (AIU-OW-08). Check the draft below against export control rules, supplier agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OW-039 Explain a result

```
Role: you assist the Partner Onboarding Lead at OmniWorks. Use case: Partner Delay Watcher (AIU-OW-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OW-040 Escalate

```
Role: you assist the Partner Onboarding Lead at OmniWorks. Use case: Partner Delay Watcher (AIU-OW-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

## AIU-OW-09 Certificate Expiry Watcher (Monitor)

Owner: Integration Security Architect (OW-R09). Finds certificates close to expiry.

### PR-OW-041 Explain

```
Role: you assist the Integration Security Architect at OmniWorks. Use case: Certificate Expiry Watcher (AIU-OW-09). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OW-042 Draft

```
Role: you assist the Integration Security Architect at OmniWorks. Use case: Certificate Expiry Watcher (AIU-OW-09). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for the supplier order exchange. Mark anything you are unsure of.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OW-043 Check

```
Role: you assist the Integration Security Architect at OmniWorks. Use case: Certificate Expiry Watcher (AIU-OW-09). Check the draft below against export control rules, supplier agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OW-044 Explain a result

```
Role: you assist the Integration Security Architect at OmniWorks. Use case: Certificate Expiry Watcher (AIU-OW-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OW-045 Escalate

```
Role: you assist the Integration Security Architect at OmniWorks. Use case: Certificate Expiry Watcher (AIU-OW-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

## AIU-OW-10 Incident Summary Drafter (Draft)

Owner: AI Incident Narrative Steward (OW-A03). Drafts an incident summary from logs.

### PR-OW-046 Explain

```
Role: you assist the AI Incident Narrative Steward at OmniWorks. Use case: Incident Summary Drafter (AIU-OW-10). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OW-047 Draft

```
Role: you assist the AI Incident Narrative Steward at OmniWorks. Use case: Incident Summary Drafter (AIU-OW-10). Using only the approved inputs below, draft the output for field service and spare parts for the service ticket interface. Mark anything you are unsure of.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OW-048 Check

```
Role: you assist the AI Incident Narrative Steward at OmniWorks. Use case: Incident Summary Drafter (AIU-OW-10). Check the draft below against export control rules, supplier agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OW-049 Explain a result

```
Role: you assist the AI Incident Narrative Steward at OmniWorks. Use case: Incident Summary Drafter (AIU-OW-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OW-050 Escalate

```
Role: you assist the AI Incident Narrative Steward at OmniWorks. Use case: Incident Summary Drafter (AIU-OW-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

## AIU-OW-11 Duty Conflict Checker (Monitor)

Owner: Integration Controls Analyst (OW-R10). Finds people who built and deployed the same flow.

### PR-OW-051 Explain

```
Role: you assist the Integration Controls Analyst at OmniWorks. Use case: Duty Conflict Checker (AIU-OW-11). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OW-052 Draft

```
Role: you assist the Integration Controls Analyst at OmniWorks. Use case: Duty Conflict Checker (AIU-OW-11). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for the engineering data feed. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OW-053 Check

```
Role: you assist the Integration Controls Analyst at OmniWorks. Use case: Duty Conflict Checker (AIU-OW-11). Check the draft below against export control rules, supplier agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OW-054 Explain a result

```
Role: you assist the Integration Controls Analyst at OmniWorks. Use case: Duty Conflict Checker (AIU-OW-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OW-055 Escalate

```
Role: you assist the Integration Controls Analyst at OmniWorks. Use case: Duty Conflict Checker (AIU-OW-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

## AIU-OW-12 Partner Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OW-A04). Checks whether automated handling treats smaller partners worse.

### PR-OW-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Partner Fairness Auditor (AIU-OW-12). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Partner Fairness Auditor (AIU-OW-12). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for the supplier order exchange. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Partner Fairness Auditor (AIU-OW-12). Check the draft below against export control rules, supplier agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Partner Fairness Auditor (AIU-OW-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Partner Fairness Auditor (AIU-OW-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
