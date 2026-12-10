# OmniDaily AI prompt library (BTM08)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-ODG-01 Mapping Suggester (Recommend)

Owner: AI Mapping Assistant Owner (ODG-A01). Suggests field mappings between two message formats.

### PR-ODG-001 Explain

```
Role: you assist the AI Mapping Assistant Owner at OmniDaily. Use case: Mapping Suggester (AIU-ODG-01). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-ODG-002 Draft

```
Role: you assist the AI Mapping Assistant Owner at OmniDaily. Use case: Mapping Suggester (AIU-ODG-01). Using only the approved inputs below, draft the output for quality, recall and food safety for the distributor stock interface. Mark anything you are unsure of.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-ODG-003 Check

```
Role: you assist the AI Mapping Assistant Owner at OmniDaily. Use case: Mapping Suggester (AIU-ODG-01). Check the draft below against food traceability, retailer agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-ODG-004 Explain a result

```
Role: you assist the AI Mapping Assistant Owner at OmniDaily. Use case: Mapping Suggester (AIU-ODG-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-ODG-005 Escalate

```
Role: you assist the AI Mapping Assistant Owner at OmniDaily. Use case: Mapping Suggester (AIU-ODG-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

## AIU-ODG-02 Flow Drafter (Draft)

Owner: AI Flow Design Reviewer (ODG-A02). Drafts an integration flow from a description.

### PR-ODG-006 Explain

```
Role: you assist the AI Flow Design Reviewer at OmniDaily. Use case: Flow Drafter (AIU-ODG-02). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-ODG-007 Draft

```
Role: you assist the AI Flow Design Reviewer at OmniDaily. Use case: Flow Drafter (AIU-ODG-02). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for the quality data feed. Mark anything you are unsure of.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-ODG-008 Check

```
Role: you assist the AI Flow Design Reviewer at OmniDaily. Use case: Flow Drafter (AIU-ODG-02). Check the draft below against food traceability, retailer agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-ODG-009 Explain a result

```
Role: you assist the AI Flow Design Reviewer at OmniDaily. Use case: Flow Drafter (AIU-ODG-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-ODG-010 Escalate

```
Role: you assist the AI Flow Design Reviewer at OmniDaily. Use case: Flow Drafter (AIU-ODG-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

## AIU-ODG-03 Point-to-Point Finder (Monitor)

Owner: Integration Architect (ODG-R02). Finds links that bypass the platform.

### PR-ODG-011 Explain

```
Role: you assist the Integration Architect at OmniDaily. Use case: Point-to-Point Finder (AIU-ODG-03). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-ODG-012 Draft

```
Role: you assist the Integration Architect at OmniDaily. Use case: Point-to-Point Finder (AIU-ODG-03). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for the retailer order exchange. Mark anything you are unsure of.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-ODG-013 Check

```
Role: you assist the Integration Architect at OmniDaily. Use case: Point-to-Point Finder (AIU-ODG-03). Check the draft below against food traceability, retailer agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-ODG-014 Explain a result

```
Role: you assist the Integration Architect at OmniDaily. Use case: Point-to-Point Finder (AIU-ODG-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-ODG-015 Escalate

```
Role: you assist the Integration Architect at OmniDaily. Use case: Point-to-Point Finder (AIU-ODG-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

## AIU-ODG-04 Standard Content Finder (Recommend)

Owner: Integration Architect (ODG-R02). Suggests prebuilt content for an interface need.

### PR-ODG-016 Explain

```
Role: you assist the Integration Architect at OmniDaily. Use case: Standard Content Finder (AIU-ODG-04). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-ODG-017 Draft

```
Role: you assist the Integration Architect at OmniDaily. Use case: Standard Content Finder (AIU-ODG-04). Using only the approved inputs below, draft the output for quality, recall and food safety for the distributor stock interface. Mark anything you are unsure of.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-ODG-018 Check

```
Role: you assist the Integration Architect at OmniDaily. Use case: Standard Content Finder (AIU-ODG-04). Check the draft below against food traceability, retailer agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-ODG-019 Explain a result

```
Role: you assist the Integration Architect at OmniDaily. Use case: Standard Content Finder (AIU-ODG-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-ODG-020 Escalate

```
Role: you assist the Integration Architect at OmniDaily. Use case: Standard Content Finder (AIU-ODG-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

## AIU-ODG-05 API Doc Drafter (Draft)

Owner: API Product Owner (ODG-R03). Drafts API documentation from the design.

### PR-ODG-021 Explain

```
Role: you assist the API Product Owner at OmniDaily. Use case: API Doc Drafter (AIU-ODG-05). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-ODG-022 Draft

```
Role: you assist the API Product Owner at OmniDaily. Use case: API Doc Drafter (AIU-ODG-05). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for the quality data feed. Mark anything you are unsure of.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-ODG-023 Check

```
Role: you assist the API Product Owner at OmniDaily. Use case: API Doc Drafter (AIU-ODG-05). Check the draft below against food traceability, retailer agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-ODG-024 Explain a result

```
Role: you assist the API Product Owner at OmniDaily. Use case: API Doc Drafter (AIU-ODG-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-ODG-025 Escalate

```
Role: you assist the API Product Owner at OmniDaily. Use case: API Doc Drafter (AIU-ODG-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

## AIU-ODG-06 Failure Pattern Watcher (Monitor)

Owner: Integration Operations Analyst (ODG-R08). Groups failures by cause.

### PR-ODG-026 Explain

```
Role: you assist the Integration Operations Analyst at OmniDaily. Use case: Failure Pattern Watcher (AIU-ODG-06). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-ODG-027 Draft

```
Role: you assist the Integration Operations Analyst at OmniDaily. Use case: Failure Pattern Watcher (AIU-ODG-06). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for the retailer order exchange. Mark anything you are unsure of.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-ODG-028 Check

```
Role: you assist the Integration Operations Analyst at OmniDaily. Use case: Failure Pattern Watcher (AIU-ODG-06). Check the draft below against food traceability, retailer agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-ODG-029 Explain a result

```
Role: you assist the Integration Operations Analyst at OmniDaily. Use case: Failure Pattern Watcher (AIU-ODG-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-ODG-030 Escalate

```
Role: you assist the Integration Operations Analyst at OmniDaily. Use case: Failure Pattern Watcher (AIU-ODG-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

## AIU-ODG-07 Reject Reason Explainer (Draft)

Owner: Data Owner (ODG-R07). Explains in plain words why a message was rejected.

### PR-ODG-031 Explain

```
Role: you assist the Data Owner at OmniDaily. Use case: Reject Reason Explainer (AIU-ODG-07). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-ODG-032 Draft

```
Role: you assist the Data Owner at OmniDaily. Use case: Reject Reason Explainer (AIU-ODG-07). Using only the approved inputs below, draft the output for quality, recall and food safety for the distributor stock interface. Mark anything you are unsure of.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-ODG-033 Check

```
Role: you assist the Data Owner at OmniDaily. Use case: Reject Reason Explainer (AIU-ODG-07). Check the draft below against food traceability, retailer agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-ODG-034 Explain a result

```
Role: you assist the Data Owner at OmniDaily. Use case: Reject Reason Explainer (AIU-ODG-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-ODG-035 Escalate

```
Role: you assist the Data Owner at OmniDaily. Use case: Reject Reason Explainer (AIU-ODG-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

## AIU-ODG-08 Partner Delay Watcher (Monitor)

Owner: Partner Onboarding Lead (ODG-R06). Finds partners whose messages arrive late.

### PR-ODG-036 Explain

```
Role: you assist the Partner Onboarding Lead at OmniDaily. Use case: Partner Delay Watcher (AIU-ODG-08). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-ODG-037 Draft

```
Role: you assist the Partner Onboarding Lead at OmniDaily. Use case: Partner Delay Watcher (AIU-ODG-08). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for the quality data feed. Mark anything you are unsure of.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-ODG-038 Check

```
Role: you assist the Partner Onboarding Lead at OmniDaily. Use case: Partner Delay Watcher (AIU-ODG-08). Check the draft below against food traceability, retailer agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-ODG-039 Explain a result

```
Role: you assist the Partner Onboarding Lead at OmniDaily. Use case: Partner Delay Watcher (AIU-ODG-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-ODG-040 Escalate

```
Role: you assist the Partner Onboarding Lead at OmniDaily. Use case: Partner Delay Watcher (AIU-ODG-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

## AIU-ODG-09 Certificate Expiry Watcher (Monitor)

Owner: Integration Security Architect (ODG-R09). Finds certificates close to expiry.

### PR-ODG-041 Explain

```
Role: you assist the Integration Security Architect at OmniDaily. Use case: Certificate Expiry Watcher (AIU-ODG-09). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-ODG-042 Draft

```
Role: you assist the Integration Security Architect at OmniDaily. Use case: Certificate Expiry Watcher (AIU-ODG-09). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for the retailer order exchange. Mark anything you are unsure of.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-ODG-043 Check

```
Role: you assist the Integration Security Architect at OmniDaily. Use case: Certificate Expiry Watcher (AIU-ODG-09). Check the draft below against food traceability, retailer agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-ODG-044 Explain a result

```
Role: you assist the Integration Security Architect at OmniDaily. Use case: Certificate Expiry Watcher (AIU-ODG-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-ODG-045 Escalate

```
Role: you assist the Integration Security Architect at OmniDaily. Use case: Certificate Expiry Watcher (AIU-ODG-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

## AIU-ODG-10 Incident Summary Drafter (Draft)

Owner: AI Incident Narrative Steward (ODG-A03). Drafts an incident summary from logs.

### PR-ODG-046 Explain

```
Role: you assist the AI Incident Narrative Steward at OmniDaily. Use case: Incident Summary Drafter (AIU-ODG-10). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-ODG-047 Draft

```
Role: you assist the AI Incident Narrative Steward at OmniDaily. Use case: Incident Summary Drafter (AIU-ODG-10). Using only the approved inputs below, draft the output for quality, recall and food safety for the distributor stock interface. Mark anything you are unsure of.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-ODG-048 Check

```
Role: you assist the AI Incident Narrative Steward at OmniDaily. Use case: Incident Summary Drafter (AIU-ODG-10). Check the draft below against food traceability, retailer agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-ODG-049 Explain a result

```
Role: you assist the AI Incident Narrative Steward at OmniDaily. Use case: Incident Summary Drafter (AIU-ODG-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-ODG-050 Escalate

```
Role: you assist the AI Incident Narrative Steward at OmniDaily. Use case: Incident Summary Drafter (AIU-ODG-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

## AIU-ODG-11 Duty Conflict Checker (Monitor)

Owner: Integration Controls Analyst (ODG-R10). Finds people who built and deployed the same flow.

### PR-ODG-051 Explain

```
Role: you assist the Integration Controls Analyst at OmniDaily. Use case: Duty Conflict Checker (AIU-ODG-11). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-ODG-052 Draft

```
Role: you assist the Integration Controls Analyst at OmniDaily. Use case: Duty Conflict Checker (AIU-ODG-11). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for the quality data feed. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-ODG-053 Check

```
Role: you assist the Integration Controls Analyst at OmniDaily. Use case: Duty Conflict Checker (AIU-ODG-11). Check the draft below against food traceability, retailer agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-ODG-054 Explain a result

```
Role: you assist the Integration Controls Analyst at OmniDaily. Use case: Duty Conflict Checker (AIU-ODG-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-ODG-055 Escalate

```
Role: you assist the Integration Controls Analyst at OmniDaily. Use case: Duty Conflict Checker (AIU-ODG-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

## AIU-ODG-12 Partner Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (ODG-A04). Checks whether automated handling treats smaller partners worse.

### PR-ODG-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Partner Fairness Auditor (AIU-ODG-12). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Partner Fairness Auditor (AIU-ODG-12). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for the retailer order exchange. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Partner Fairness Auditor (AIU-ODG-12). Check the draft below against food traceability, retailer agreements and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Partner Fairness Auditor (AIU-ODG-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Partner Fairness Auditor (AIU-ODG-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
