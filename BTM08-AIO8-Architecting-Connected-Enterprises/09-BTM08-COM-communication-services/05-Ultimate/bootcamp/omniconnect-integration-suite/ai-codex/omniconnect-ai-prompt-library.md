# OmniConnect AI prompt library (BTM08)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OCN-01 Mapping Suggester (Recommend)

Owner: AI Mapping Assistant Owner (OCN-A01). Suggests field mappings between two message formats.

### PR-OCN-001 Explain

```
Role: you assist the AI Mapping Assistant Owner at OmniConnect. Use case: Mapping Suggester (AIU-OCN-01). Explain in plain words what this use case does for network build and operations, and list what it must never do.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OCN-002 Draft

```
Role: you assist the AI Mapping Assistant Owner at OmniConnect. Use case: Mapping Suggester (AIU-OCN-01). Using only the approved inputs below, draft the output for billing, collections and care for the network inventory interface. Mark anything you are unsure of.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OCN-003 Check

```
Role: you assist the AI Mapping Assistant Owner at OmniConnect. Use case: Mapping Suggester (AIU-OCN-01). Check the draft below against subscriber protection, network security and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OCN-004 Explain a result

```
Role: you assist the AI Mapping Assistant Owner at OmniConnect. Use case: Mapping Suggester (AIU-OCN-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OCN-005 Escalate

```
Role: you assist the AI Mapping Assistant Owner at OmniConnect. Use case: Mapping Suggester (AIU-OCN-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

## AIU-OCN-02 Flow Drafter (Draft)

Owner: AI Flow Design Reviewer (OCN-A02). Drafts an integration flow from a description.

### PR-OCN-006 Explain

```
Role: you assist the AI Flow Design Reviewer at OmniConnect. Use case: Flow Drafter (AIU-OCN-02). Explain in plain words what this use case does for order-to-activate for subscribers, and list what it must never do.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OCN-007 Draft

```
Role: you assist the AI Flow Design Reviewer at OmniConnect. Use case: Flow Drafter (AIU-OCN-02). Using only the approved inputs below, draft the output for network build and operations for the billing usage feed. Mark anything you are unsure of.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OCN-008 Check

```
Role: you assist the AI Flow Design Reviewer at OmniConnect. Use case: Flow Drafter (AIU-OCN-02). Check the draft below against subscriber protection, network security and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OCN-009 Explain a result

```
Role: you assist the AI Flow Design Reviewer at OmniConnect. Use case: Flow Drafter (AIU-OCN-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OCN-010 Escalate

```
Role: you assist the AI Flow Design Reviewer at OmniConnect. Use case: Flow Drafter (AIU-OCN-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

## AIU-OCN-03 Point-to-Point Finder (Monitor)

Owner: Integration Architect (OCN-R02). Finds links that bypass the platform.

### PR-OCN-011 Explain

```
Role: you assist the Integration Architect at OmniConnect. Use case: Point-to-Point Finder (AIU-OCN-03). Explain in plain words what this use case does for billing, collections and care, and list what it must never do.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OCN-012 Draft

```
Role: you assist the Integration Architect at OmniConnect. Use case: Point-to-Point Finder (AIU-OCN-03). Using only the approved inputs below, draft the output for order-to-activate for subscribers for the activation event flow. Mark anything you are unsure of.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OCN-013 Check

```
Role: you assist the Integration Architect at OmniConnect. Use case: Point-to-Point Finder (AIU-OCN-03). Check the draft below against subscriber protection, network security and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OCN-014 Explain a result

```
Role: you assist the Integration Architect at OmniConnect. Use case: Point-to-Point Finder (AIU-OCN-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OCN-015 Escalate

```
Role: you assist the Integration Architect at OmniConnect. Use case: Point-to-Point Finder (AIU-OCN-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

## AIU-OCN-04 Standard Content Finder (Recommend)

Owner: Integration Architect (OCN-R02). Suggests prebuilt content for an interface need.

### PR-OCN-016 Explain

```
Role: you assist the Integration Architect at OmniConnect. Use case: Standard Content Finder (AIU-OCN-04). Explain in plain words what this use case does for network build and operations, and list what it must never do.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OCN-017 Draft

```
Role: you assist the Integration Architect at OmniConnect. Use case: Standard Content Finder (AIU-OCN-04). Using only the approved inputs below, draft the output for billing, collections and care for the network inventory interface. Mark anything you are unsure of.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OCN-018 Check

```
Role: you assist the Integration Architect at OmniConnect. Use case: Standard Content Finder (AIU-OCN-04). Check the draft below against subscriber protection, network security and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OCN-019 Explain a result

```
Role: you assist the Integration Architect at OmniConnect. Use case: Standard Content Finder (AIU-OCN-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OCN-020 Escalate

```
Role: you assist the Integration Architect at OmniConnect. Use case: Standard Content Finder (AIU-OCN-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

## AIU-OCN-05 API Doc Drafter (Draft)

Owner: API Product Owner (OCN-R03). Drafts API documentation from the design.

### PR-OCN-021 Explain

```
Role: you assist the API Product Owner at OmniConnect. Use case: API Doc Drafter (AIU-OCN-05). Explain in plain words what this use case does for order-to-activate for subscribers, and list what it must never do.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OCN-022 Draft

```
Role: you assist the API Product Owner at OmniConnect. Use case: API Doc Drafter (AIU-OCN-05). Using only the approved inputs below, draft the output for network build and operations for the billing usage feed. Mark anything you are unsure of.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OCN-023 Check

```
Role: you assist the API Product Owner at OmniConnect. Use case: API Doc Drafter (AIU-OCN-05). Check the draft below against subscriber protection, network security and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OCN-024 Explain a result

```
Role: you assist the API Product Owner at OmniConnect. Use case: API Doc Drafter (AIU-OCN-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OCN-025 Escalate

```
Role: you assist the API Product Owner at OmniConnect. Use case: API Doc Drafter (AIU-OCN-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

## AIU-OCN-06 Failure Pattern Watcher (Monitor)

Owner: Integration Operations Analyst (OCN-R08). Groups failures by cause.

### PR-OCN-026 Explain

```
Role: you assist the Integration Operations Analyst at OmniConnect. Use case: Failure Pattern Watcher (AIU-OCN-06). Explain in plain words what this use case does for billing, collections and care, and list what it must never do.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OCN-027 Draft

```
Role: you assist the Integration Operations Analyst at OmniConnect. Use case: Failure Pattern Watcher (AIU-OCN-06). Using only the approved inputs below, draft the output for order-to-activate for subscribers for the activation event flow. Mark anything you are unsure of.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OCN-028 Check

```
Role: you assist the Integration Operations Analyst at OmniConnect. Use case: Failure Pattern Watcher (AIU-OCN-06). Check the draft below against subscriber protection, network security and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OCN-029 Explain a result

```
Role: you assist the Integration Operations Analyst at OmniConnect. Use case: Failure Pattern Watcher (AIU-OCN-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OCN-030 Escalate

```
Role: you assist the Integration Operations Analyst at OmniConnect. Use case: Failure Pattern Watcher (AIU-OCN-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

## AIU-OCN-07 Reject Reason Explainer (Draft)

Owner: Data Owner (OCN-R07). Explains in plain words why a message was rejected.

### PR-OCN-031 Explain

```
Role: you assist the Data Owner at OmniConnect. Use case: Reject Reason Explainer (AIU-OCN-07). Explain in plain words what this use case does for network build and operations, and list what it must never do.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OCN-032 Draft

```
Role: you assist the Data Owner at OmniConnect. Use case: Reject Reason Explainer (AIU-OCN-07). Using only the approved inputs below, draft the output for billing, collections and care for the network inventory interface. Mark anything you are unsure of.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OCN-033 Check

```
Role: you assist the Data Owner at OmniConnect. Use case: Reject Reason Explainer (AIU-OCN-07). Check the draft below against subscriber protection, network security and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OCN-034 Explain a result

```
Role: you assist the Data Owner at OmniConnect. Use case: Reject Reason Explainer (AIU-OCN-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OCN-035 Escalate

```
Role: you assist the Data Owner at OmniConnect. Use case: Reject Reason Explainer (AIU-OCN-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

## AIU-OCN-08 Partner Delay Watcher (Monitor)

Owner: Partner Onboarding Lead (OCN-R06). Finds partners whose messages arrive late.

### PR-OCN-036 Explain

```
Role: you assist the Partner Onboarding Lead at OmniConnect. Use case: Partner Delay Watcher (AIU-OCN-08). Explain in plain words what this use case does for order-to-activate for subscribers, and list what it must never do.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OCN-037 Draft

```
Role: you assist the Partner Onboarding Lead at OmniConnect. Use case: Partner Delay Watcher (AIU-OCN-08). Using only the approved inputs below, draft the output for network build and operations for the billing usage feed. Mark anything you are unsure of.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OCN-038 Check

```
Role: you assist the Partner Onboarding Lead at OmniConnect. Use case: Partner Delay Watcher (AIU-OCN-08). Check the draft below against subscriber protection, network security and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OCN-039 Explain a result

```
Role: you assist the Partner Onboarding Lead at OmniConnect. Use case: Partner Delay Watcher (AIU-OCN-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OCN-040 Escalate

```
Role: you assist the Partner Onboarding Lead at OmniConnect. Use case: Partner Delay Watcher (AIU-OCN-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

## AIU-OCN-09 Certificate Expiry Watcher (Monitor)

Owner: Integration Security Architect (OCN-R09). Finds certificates close to expiry.

### PR-OCN-041 Explain

```
Role: you assist the Integration Security Architect at OmniConnect. Use case: Certificate Expiry Watcher (AIU-OCN-09). Explain in plain words what this use case does for billing, collections and care, and list what it must never do.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OCN-042 Draft

```
Role: you assist the Integration Security Architect at OmniConnect. Use case: Certificate Expiry Watcher (AIU-OCN-09). Using only the approved inputs below, draft the output for order-to-activate for subscribers for the activation event flow. Mark anything you are unsure of.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OCN-043 Check

```
Role: you assist the Integration Security Architect at OmniConnect. Use case: Certificate Expiry Watcher (AIU-OCN-09). Check the draft below against subscriber protection, network security and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OCN-044 Explain a result

```
Role: you assist the Integration Security Architect at OmniConnect. Use case: Certificate Expiry Watcher (AIU-OCN-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OCN-045 Escalate

```
Role: you assist the Integration Security Architect at OmniConnect. Use case: Certificate Expiry Watcher (AIU-OCN-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

## AIU-OCN-10 Incident Summary Drafter (Draft)

Owner: AI Incident Narrative Steward (OCN-A03). Drafts an incident summary from logs.

### PR-OCN-046 Explain

```
Role: you assist the AI Incident Narrative Steward at OmniConnect. Use case: Incident Summary Drafter (AIU-OCN-10). Explain in plain words what this use case does for network build and operations, and list what it must never do.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OCN-047 Draft

```
Role: you assist the AI Incident Narrative Steward at OmniConnect. Use case: Incident Summary Drafter (AIU-OCN-10). Using only the approved inputs below, draft the output for billing, collections and care for the network inventory interface. Mark anything you are unsure of.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OCN-048 Check

```
Role: you assist the AI Incident Narrative Steward at OmniConnect. Use case: Incident Summary Drafter (AIU-OCN-10). Check the draft below against subscriber protection, network security and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OCN-049 Explain a result

```
Role: you assist the AI Incident Narrative Steward at OmniConnect. Use case: Incident Summary Drafter (AIU-OCN-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OCN-050 Escalate

```
Role: you assist the AI Incident Narrative Steward at OmniConnect. Use case: Incident Summary Drafter (AIU-OCN-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

## AIU-OCN-11 Duty Conflict Checker (Monitor)

Owner: Integration Controls Analyst (OCN-R10). Finds people who built and deployed the same flow.

### PR-OCN-051 Explain

```
Role: you assist the Integration Controls Analyst at OmniConnect. Use case: Duty Conflict Checker (AIU-OCN-11). Explain in plain words what this use case does for order-to-activate for subscribers, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OCN-052 Draft

```
Role: you assist the Integration Controls Analyst at OmniConnect. Use case: Duty Conflict Checker (AIU-OCN-11). Using only the approved inputs below, draft the output for network build and operations for the billing usage feed. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OCN-053 Check

```
Role: you assist the Integration Controls Analyst at OmniConnect. Use case: Duty Conflict Checker (AIU-OCN-11). Check the draft below against subscriber protection, network security and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OCN-054 Explain a result

```
Role: you assist the Integration Controls Analyst at OmniConnect. Use case: Duty Conflict Checker (AIU-OCN-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OCN-055 Escalate

```
Role: you assist the Integration Controls Analyst at OmniConnect. Use case: Duty Conflict Checker (AIU-OCN-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

## AIU-OCN-12 Partner Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OCN-A04). Checks whether automated handling treats smaller partners worse.

### PR-OCN-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Partner Fairness Auditor (AIU-OCN-12). Explain in plain words what this use case does for billing, collections and care, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCN-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Partner Fairness Auditor (AIU-OCN-12). Using only the approved inputs below, draft the output for order-to-activate for subscribers for the activation event flow. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCN-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Partner Fairness Auditor (AIU-OCN-12). Check the draft below against subscriber protection, network security and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCN-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Partner Fairness Auditor (AIU-OCN-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCN-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Partner Fairness Auditor (AIU-OCN-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
