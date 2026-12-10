# OmniVibe AI prompt library (BTM08)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OVC-01 Mapping Suggester (Recommend)

Owner: AI Mapping Assistant Owner (OVC-A01). Suggests field mappings between two message formats.

### PR-OVC-001 Explain

```
Role: you assist the AI Mapping Assistant Owner at OmniVibe. Use case: Mapping Suggester (AIU-OVC-01). Explain in plain words what this use case does for omnichannel order-to-cash, and list what it must never do.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OVC-002 Draft

```
Role: you assist the AI Mapping Assistant Owner at OmniVibe. Use case: Mapping Suggester (AIU-OVC-01). Using only the approved inputs below, draft the output for store operations and returns for the carrier tracking exchange. Mark anything you are unsure of.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OVC-003 Check

```
Role: you assist the AI Mapping Assistant Owner at OmniVibe. Use case: Mapping Suggester (AIU-OVC-01). Check the draft below against payment security, consumer privacy and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OVC-004 Explain a result

```
Role: you assist the AI Mapping Assistant Owner at OmniVibe. Use case: Mapping Suggester (AIU-OVC-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OVC-005 Escalate

```
Role: you assist the AI Mapping Assistant Owner at OmniVibe. Use case: Mapping Suggester (AIU-OVC-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

## AIU-OVC-02 Flow Drafter (Draft)

Owner: AI Flow Design Reviewer (OVC-A02). Drafts an integration flow from a description.

### PR-OVC-006 Explain

```
Role: you assist the AI Flow Design Reviewer at OmniVibe. Use case: Flow Drafter (AIU-OVC-02). Explain in plain words what this use case does for merchandise planning and buying, and list what it must never do.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OVC-007 Draft

```
Role: you assist the AI Flow Design Reviewer at OmniVibe. Use case: Flow Drafter (AIU-OVC-02). Using only the approved inputs below, draft the output for omnichannel order-to-cash for the store sales interface. Mark anything you are unsure of.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OVC-008 Check

```
Role: you assist the AI Flow Design Reviewer at OmniVibe. Use case: Flow Drafter (AIU-OVC-02). Check the draft below against payment security, consumer privacy and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OVC-009 Explain a result

```
Role: you assist the AI Flow Design Reviewer at OmniVibe. Use case: Flow Drafter (AIU-OVC-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OVC-010 Escalate

```
Role: you assist the AI Flow Design Reviewer at OmniVibe. Use case: Flow Drafter (AIU-OVC-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

## AIU-OVC-03 Point-to-Point Finder (Monitor)

Owner: Integration Architect (OVC-R02). Finds links that bypass the platform.

### PR-OVC-011 Explain

```
Role: you assist the Integration Architect at OmniVibe. Use case: Point-to-Point Finder (AIU-OVC-03). Explain in plain words what this use case does for store operations and returns, and list what it must never do.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OVC-012 Draft

```
Role: you assist the Integration Architect at OmniVibe. Use case: Point-to-Point Finder (AIU-OVC-03). Using only the approved inputs below, draft the output for merchandise planning and buying for the marketplace order feed. Mark anything you are unsure of.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OVC-013 Check

```
Role: you assist the Integration Architect at OmniVibe. Use case: Point-to-Point Finder (AIU-OVC-03). Check the draft below against payment security, consumer privacy and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OVC-014 Explain a result

```
Role: you assist the Integration Architect at OmniVibe. Use case: Point-to-Point Finder (AIU-OVC-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OVC-015 Escalate

```
Role: you assist the Integration Architect at OmniVibe. Use case: Point-to-Point Finder (AIU-OVC-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

## AIU-OVC-04 Standard Content Finder (Recommend)

Owner: Integration Architect (OVC-R02). Suggests prebuilt content for an interface need.

### PR-OVC-016 Explain

```
Role: you assist the Integration Architect at OmniVibe. Use case: Standard Content Finder (AIU-OVC-04). Explain in plain words what this use case does for omnichannel order-to-cash, and list what it must never do.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OVC-017 Draft

```
Role: you assist the Integration Architect at OmniVibe. Use case: Standard Content Finder (AIU-OVC-04). Using only the approved inputs below, draft the output for store operations and returns for the carrier tracking exchange. Mark anything you are unsure of.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OVC-018 Check

```
Role: you assist the Integration Architect at OmniVibe. Use case: Standard Content Finder (AIU-OVC-04). Check the draft below against payment security, consumer privacy and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OVC-019 Explain a result

```
Role: you assist the Integration Architect at OmniVibe. Use case: Standard Content Finder (AIU-OVC-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OVC-020 Escalate

```
Role: you assist the Integration Architect at OmniVibe. Use case: Standard Content Finder (AIU-OVC-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

## AIU-OVC-05 API Doc Drafter (Draft)

Owner: API Product Owner (OVC-R03). Drafts API documentation from the design.

### PR-OVC-021 Explain

```
Role: you assist the API Product Owner at OmniVibe. Use case: API Doc Drafter (AIU-OVC-05). Explain in plain words what this use case does for merchandise planning and buying, and list what it must never do.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OVC-022 Draft

```
Role: you assist the API Product Owner at OmniVibe. Use case: API Doc Drafter (AIU-OVC-05). Using only the approved inputs below, draft the output for omnichannel order-to-cash for the store sales interface. Mark anything you are unsure of.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OVC-023 Check

```
Role: you assist the API Product Owner at OmniVibe. Use case: API Doc Drafter (AIU-OVC-05). Check the draft below against payment security, consumer privacy and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OVC-024 Explain a result

```
Role: you assist the API Product Owner at OmniVibe. Use case: API Doc Drafter (AIU-OVC-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OVC-025 Escalate

```
Role: you assist the API Product Owner at OmniVibe. Use case: API Doc Drafter (AIU-OVC-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

## AIU-OVC-06 Failure Pattern Watcher (Monitor)

Owner: Integration Operations Analyst (OVC-R08). Groups failures by cause.

### PR-OVC-026 Explain

```
Role: you assist the Integration Operations Analyst at OmniVibe. Use case: Failure Pattern Watcher (AIU-OVC-06). Explain in plain words what this use case does for store operations and returns, and list what it must never do.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OVC-027 Draft

```
Role: you assist the Integration Operations Analyst at OmniVibe. Use case: Failure Pattern Watcher (AIU-OVC-06). Using only the approved inputs below, draft the output for merchandise planning and buying for the marketplace order feed. Mark anything you are unsure of.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OVC-028 Check

```
Role: you assist the Integration Operations Analyst at OmniVibe. Use case: Failure Pattern Watcher (AIU-OVC-06). Check the draft below against payment security, consumer privacy and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OVC-029 Explain a result

```
Role: you assist the Integration Operations Analyst at OmniVibe. Use case: Failure Pattern Watcher (AIU-OVC-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OVC-030 Escalate

```
Role: you assist the Integration Operations Analyst at OmniVibe. Use case: Failure Pattern Watcher (AIU-OVC-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

## AIU-OVC-07 Reject Reason Explainer (Draft)

Owner: Data Owner (OVC-R07). Explains in plain words why a message was rejected.

### PR-OVC-031 Explain

```
Role: you assist the Data Owner at OmniVibe. Use case: Reject Reason Explainer (AIU-OVC-07). Explain in plain words what this use case does for omnichannel order-to-cash, and list what it must never do.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OVC-032 Draft

```
Role: you assist the Data Owner at OmniVibe. Use case: Reject Reason Explainer (AIU-OVC-07). Using only the approved inputs below, draft the output for store operations and returns for the carrier tracking exchange. Mark anything you are unsure of.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OVC-033 Check

```
Role: you assist the Data Owner at OmniVibe. Use case: Reject Reason Explainer (AIU-OVC-07). Check the draft below against payment security, consumer privacy and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OVC-034 Explain a result

```
Role: you assist the Data Owner at OmniVibe. Use case: Reject Reason Explainer (AIU-OVC-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OVC-035 Escalate

```
Role: you assist the Data Owner at OmniVibe. Use case: Reject Reason Explainer (AIU-OVC-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

## AIU-OVC-08 Partner Delay Watcher (Monitor)

Owner: Partner Onboarding Lead (OVC-R06). Finds partners whose messages arrive late.

### PR-OVC-036 Explain

```
Role: you assist the Partner Onboarding Lead at OmniVibe. Use case: Partner Delay Watcher (AIU-OVC-08). Explain in plain words what this use case does for merchandise planning and buying, and list what it must never do.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OVC-037 Draft

```
Role: you assist the Partner Onboarding Lead at OmniVibe. Use case: Partner Delay Watcher (AIU-OVC-08). Using only the approved inputs below, draft the output for omnichannel order-to-cash for the store sales interface. Mark anything you are unsure of.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OVC-038 Check

```
Role: you assist the Partner Onboarding Lead at OmniVibe. Use case: Partner Delay Watcher (AIU-OVC-08). Check the draft below against payment security, consumer privacy and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OVC-039 Explain a result

```
Role: you assist the Partner Onboarding Lead at OmniVibe. Use case: Partner Delay Watcher (AIU-OVC-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OVC-040 Escalate

```
Role: you assist the Partner Onboarding Lead at OmniVibe. Use case: Partner Delay Watcher (AIU-OVC-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

## AIU-OVC-09 Certificate Expiry Watcher (Monitor)

Owner: Integration Security Architect (OVC-R09). Finds certificates close to expiry.

### PR-OVC-041 Explain

```
Role: you assist the Integration Security Architect at OmniVibe. Use case: Certificate Expiry Watcher (AIU-OVC-09). Explain in plain words what this use case does for store operations and returns, and list what it must never do.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OVC-042 Draft

```
Role: you assist the Integration Security Architect at OmniVibe. Use case: Certificate Expiry Watcher (AIU-OVC-09). Using only the approved inputs below, draft the output for merchandise planning and buying for the marketplace order feed. Mark anything you are unsure of.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OVC-043 Check

```
Role: you assist the Integration Security Architect at OmniVibe. Use case: Certificate Expiry Watcher (AIU-OVC-09). Check the draft below against payment security, consumer privacy and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OVC-044 Explain a result

```
Role: you assist the Integration Security Architect at OmniVibe. Use case: Certificate Expiry Watcher (AIU-OVC-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OVC-045 Escalate

```
Role: you assist the Integration Security Architect at OmniVibe. Use case: Certificate Expiry Watcher (AIU-OVC-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

## AIU-OVC-10 Incident Summary Drafter (Draft)

Owner: AI Incident Narrative Steward (OVC-A03). Drafts an incident summary from logs.

### PR-OVC-046 Explain

```
Role: you assist the AI Incident Narrative Steward at OmniVibe. Use case: Incident Summary Drafter (AIU-OVC-10). Explain in plain words what this use case does for omnichannel order-to-cash, and list what it must never do.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OVC-047 Draft

```
Role: you assist the AI Incident Narrative Steward at OmniVibe. Use case: Incident Summary Drafter (AIU-OVC-10). Using only the approved inputs below, draft the output for store operations and returns for the carrier tracking exchange. Mark anything you are unsure of.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OVC-048 Check

```
Role: you assist the AI Incident Narrative Steward at OmniVibe. Use case: Incident Summary Drafter (AIU-OVC-10). Check the draft below against payment security, consumer privacy and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OVC-049 Explain a result

```
Role: you assist the AI Incident Narrative Steward at OmniVibe. Use case: Incident Summary Drafter (AIU-OVC-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OVC-050 Escalate

```
Role: you assist the AI Incident Narrative Steward at OmniVibe. Use case: Incident Summary Drafter (AIU-OVC-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

## AIU-OVC-11 Duty Conflict Checker (Monitor)

Owner: Integration Controls Analyst (OVC-R10). Finds people who built and deployed the same flow.

### PR-OVC-051 Explain

```
Role: you assist the Integration Controls Analyst at OmniVibe. Use case: Duty Conflict Checker (AIU-OVC-11). Explain in plain words what this use case does for merchandise planning and buying, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OVC-052 Draft

```
Role: you assist the Integration Controls Analyst at OmniVibe. Use case: Duty Conflict Checker (AIU-OVC-11). Using only the approved inputs below, draft the output for omnichannel order-to-cash for the store sales interface. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OVC-053 Check

```
Role: you assist the Integration Controls Analyst at OmniVibe. Use case: Duty Conflict Checker (AIU-OVC-11). Check the draft below against payment security, consumer privacy and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OVC-054 Explain a result

```
Role: you assist the Integration Controls Analyst at OmniVibe. Use case: Duty Conflict Checker (AIU-OVC-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OVC-055 Escalate

```
Role: you assist the Integration Controls Analyst at OmniVibe. Use case: Duty Conflict Checker (AIU-OVC-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

## AIU-OVC-12 Partner Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OVC-A04). Checks whether automated handling treats smaller partners worse.

### PR-OVC-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Partner Fairness Auditor (AIU-OVC-12). Explain in plain words what this use case does for store operations and returns, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVC-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Partner Fairness Auditor (AIU-OVC-12). Using only the approved inputs below, draft the output for merchandise planning and buying for the marketplace order feed. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVC-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Partner Fairness Auditor (AIU-OVC-12). Check the draft below against payment security, consumer privacy and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVC-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Partner Fairness Auditor (AIU-OVC-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVC-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Partner Fairness Auditor (AIU-OVC-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
