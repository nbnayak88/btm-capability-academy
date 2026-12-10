# OmniCapital AI prompt library (BTM08)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OCF-01 Mapping Suggester (Recommend)

Owner: AI Mapping Assistant Owner (OCF-A01). Suggests field mappings between two message formats.

### PR-OCF-001 Explain

```
Role: you assist the AI Mapping Assistant Owner at OmniCapital. Use case: Mapping Suggester (AIU-OCF-01). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OCF-002 Draft

```
Role: you assist the AI Mapping Assistant Owner at OmniCapital. Use case: Mapping Suggester (AIU-OCF-01). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the market data interface. Mark anything you are unsure of.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OCF-003 Check

```
Role: you assist the AI Mapping Assistant Owner at OmniCapital. Use case: Mapping Suggester (AIU-OCF-01). Check the draft below against payment security, regulator rules and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OCF-004 Explain a result

```
Role: you assist the AI Mapping Assistant Owner at OmniCapital. Use case: Mapping Suggester (AIU-OCF-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OCF-005 Escalate

```
Role: you assist the AI Mapping Assistant Owner at OmniCapital. Use case: Mapping Suggester (AIU-OCF-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

## AIU-OCF-02 Flow Drafter (Draft)

Owner: AI Flow Design Reviewer (OCF-A02). Drafts an integration flow from a description.

### PR-OCF-006 Explain

```
Role: you assist the AI Flow Design Reviewer at OmniCapital. Use case: Flow Drafter (AIU-OCF-02). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OCF-007 Draft

```
Role: you assist the AI Flow Design Reviewer at OmniCapital. Use case: Flow Drafter (AIU-OCF-02). Using only the approved inputs below, draft the output for lending and servicing operations for the regulator reporting feed. Mark anything you are unsure of.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OCF-008 Check

```
Role: you assist the AI Flow Design Reviewer at OmniCapital. Use case: Flow Drafter (AIU-OCF-02). Check the draft below against payment security, regulator rules and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OCF-009 Explain a result

```
Role: you assist the AI Flow Design Reviewer at OmniCapital. Use case: Flow Drafter (AIU-OCF-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OCF-010 Escalate

```
Role: you assist the AI Flow Design Reviewer at OmniCapital. Use case: Flow Drafter (AIU-OCF-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

## AIU-OCF-03 Point-to-Point Finder (Monitor)

Owner: Integration Architect (OCF-R02). Finds links that bypass the platform.

### PR-OCF-011 Explain

```
Role: you assist the Integration Architect at OmniCapital. Use case: Point-to-Point Finder (AIU-OCF-03). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OCF-012 Draft

```
Role: you assist the Integration Architect at OmniCapital. Use case: Point-to-Point Finder (AIU-OCF-03). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the payment exchange. Mark anything you are unsure of.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OCF-013 Check

```
Role: you assist the Integration Architect at OmniCapital. Use case: Point-to-Point Finder (AIU-OCF-03). Check the draft below against payment security, regulator rules and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OCF-014 Explain a result

```
Role: you assist the Integration Architect at OmniCapital. Use case: Point-to-Point Finder (AIU-OCF-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OCF-015 Escalate

```
Role: you assist the Integration Architect at OmniCapital. Use case: Point-to-Point Finder (AIU-OCF-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

## AIU-OCF-04 Standard Content Finder (Recommend)

Owner: Integration Architect (OCF-R02). Suggests prebuilt content for an interface need.

### PR-OCF-016 Explain

```
Role: you assist the Integration Architect at OmniCapital. Use case: Standard Content Finder (AIU-OCF-04). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OCF-017 Draft

```
Role: you assist the Integration Architect at OmniCapital. Use case: Standard Content Finder (AIU-OCF-04). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the market data interface. Mark anything you are unsure of.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OCF-018 Check

```
Role: you assist the Integration Architect at OmniCapital. Use case: Standard Content Finder (AIU-OCF-04). Check the draft below against payment security, regulator rules and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OCF-019 Explain a result

```
Role: you assist the Integration Architect at OmniCapital. Use case: Standard Content Finder (AIU-OCF-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OCF-020 Escalate

```
Role: you assist the Integration Architect at OmniCapital. Use case: Standard Content Finder (AIU-OCF-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

## AIU-OCF-05 API Doc Drafter (Draft)

Owner: API Product Owner (OCF-R03). Drafts API documentation from the design.

### PR-OCF-021 Explain

```
Role: you assist the API Product Owner at OmniCapital. Use case: API Doc Drafter (AIU-OCF-05). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OCF-022 Draft

```
Role: you assist the API Product Owner at OmniCapital. Use case: API Doc Drafter (AIU-OCF-05). Using only the approved inputs below, draft the output for lending and servicing operations for the regulator reporting feed. Mark anything you are unsure of.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OCF-023 Check

```
Role: you assist the API Product Owner at OmniCapital. Use case: API Doc Drafter (AIU-OCF-05). Check the draft below against payment security, regulator rules and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OCF-024 Explain a result

```
Role: you assist the API Product Owner at OmniCapital. Use case: API Doc Drafter (AIU-OCF-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OCF-025 Escalate

```
Role: you assist the API Product Owner at OmniCapital. Use case: API Doc Drafter (AIU-OCF-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

## AIU-OCF-06 Failure Pattern Watcher (Monitor)

Owner: Integration Operations Analyst (OCF-R08). Groups failures by cause.

### PR-OCF-026 Explain

```
Role: you assist the Integration Operations Analyst at OmniCapital. Use case: Failure Pattern Watcher (AIU-OCF-06). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OCF-027 Draft

```
Role: you assist the Integration Operations Analyst at OmniCapital. Use case: Failure Pattern Watcher (AIU-OCF-06). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the payment exchange. Mark anything you are unsure of.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OCF-028 Check

```
Role: you assist the Integration Operations Analyst at OmniCapital. Use case: Failure Pattern Watcher (AIU-OCF-06). Check the draft below against payment security, regulator rules and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OCF-029 Explain a result

```
Role: you assist the Integration Operations Analyst at OmniCapital. Use case: Failure Pattern Watcher (AIU-OCF-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OCF-030 Escalate

```
Role: you assist the Integration Operations Analyst at OmniCapital. Use case: Failure Pattern Watcher (AIU-OCF-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

## AIU-OCF-07 Reject Reason Explainer (Draft)

Owner: Data Owner (OCF-R07). Explains in plain words why a message was rejected.

### PR-OCF-031 Explain

```
Role: you assist the Data Owner at OmniCapital. Use case: Reject Reason Explainer (AIU-OCF-07). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OCF-032 Draft

```
Role: you assist the Data Owner at OmniCapital. Use case: Reject Reason Explainer (AIU-OCF-07). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the market data interface. Mark anything you are unsure of.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OCF-033 Check

```
Role: you assist the Data Owner at OmniCapital. Use case: Reject Reason Explainer (AIU-OCF-07). Check the draft below against payment security, regulator rules and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OCF-034 Explain a result

```
Role: you assist the Data Owner at OmniCapital. Use case: Reject Reason Explainer (AIU-OCF-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OCF-035 Escalate

```
Role: you assist the Data Owner at OmniCapital. Use case: Reject Reason Explainer (AIU-OCF-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

## AIU-OCF-08 Partner Delay Watcher (Monitor)

Owner: Partner Onboarding Lead (OCF-R06). Finds partners whose messages arrive late.

### PR-OCF-036 Explain

```
Role: you assist the Partner Onboarding Lead at OmniCapital. Use case: Partner Delay Watcher (AIU-OCF-08). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OCF-037 Draft

```
Role: you assist the Partner Onboarding Lead at OmniCapital. Use case: Partner Delay Watcher (AIU-OCF-08). Using only the approved inputs below, draft the output for lending and servicing operations for the regulator reporting feed. Mark anything you are unsure of.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OCF-038 Check

```
Role: you assist the Partner Onboarding Lead at OmniCapital. Use case: Partner Delay Watcher (AIU-OCF-08). Check the draft below against payment security, regulator rules and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OCF-039 Explain a result

```
Role: you assist the Partner Onboarding Lead at OmniCapital. Use case: Partner Delay Watcher (AIU-OCF-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OCF-040 Escalate

```
Role: you assist the Partner Onboarding Lead at OmniCapital. Use case: Partner Delay Watcher (AIU-OCF-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

## AIU-OCF-09 Certificate Expiry Watcher (Monitor)

Owner: Integration Security Architect (OCF-R09). Finds certificates close to expiry.

### PR-OCF-041 Explain

```
Role: you assist the Integration Security Architect at OmniCapital. Use case: Certificate Expiry Watcher (AIU-OCF-09). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OCF-042 Draft

```
Role: you assist the Integration Security Architect at OmniCapital. Use case: Certificate Expiry Watcher (AIU-OCF-09). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the payment exchange. Mark anything you are unsure of.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OCF-043 Check

```
Role: you assist the Integration Security Architect at OmniCapital. Use case: Certificate Expiry Watcher (AIU-OCF-09). Check the draft below against payment security, regulator rules and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OCF-044 Explain a result

```
Role: you assist the Integration Security Architect at OmniCapital. Use case: Certificate Expiry Watcher (AIU-OCF-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OCF-045 Escalate

```
Role: you assist the Integration Security Architect at OmniCapital. Use case: Certificate Expiry Watcher (AIU-OCF-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

## AIU-OCF-10 Incident Summary Drafter (Draft)

Owner: AI Incident Narrative Steward (OCF-A03). Drafts an incident summary from logs.

### PR-OCF-046 Explain

```
Role: you assist the AI Incident Narrative Steward at OmniCapital. Use case: Incident Summary Drafter (AIU-OCF-10). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OCF-047 Draft

```
Role: you assist the AI Incident Narrative Steward at OmniCapital. Use case: Incident Summary Drafter (AIU-OCF-10). Using only the approved inputs below, draft the output for financial close and regulatory reporting for the market data interface. Mark anything you are unsure of.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OCF-048 Check

```
Role: you assist the AI Incident Narrative Steward at OmniCapital. Use case: Incident Summary Drafter (AIU-OCF-10). Check the draft below against payment security, regulator rules and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OCF-049 Explain a result

```
Role: you assist the AI Incident Narrative Steward at OmniCapital. Use case: Incident Summary Drafter (AIU-OCF-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OCF-050 Escalate

```
Role: you assist the AI Incident Narrative Steward at OmniCapital. Use case: Incident Summary Drafter (AIU-OCF-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

## AIU-OCF-11 Duty Conflict Checker (Monitor)

Owner: Integration Controls Analyst (OCF-R10). Finds people who built and deployed the same flow.

### PR-OCF-051 Explain

```
Role: you assist the Integration Controls Analyst at OmniCapital. Use case: Duty Conflict Checker (AIU-OCF-11). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OCF-052 Draft

```
Role: you assist the Integration Controls Analyst at OmniCapital. Use case: Duty Conflict Checker (AIU-OCF-11). Using only the approved inputs below, draft the output for lending and servicing operations for the regulator reporting feed. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OCF-053 Check

```
Role: you assist the Integration Controls Analyst at OmniCapital. Use case: Duty Conflict Checker (AIU-OCF-11). Check the draft below against payment security, regulator rules and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OCF-054 Explain a result

```
Role: you assist the Integration Controls Analyst at OmniCapital. Use case: Duty Conflict Checker (AIU-OCF-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OCF-055 Escalate

```
Role: you assist the Integration Controls Analyst at OmniCapital. Use case: Duty Conflict Checker (AIU-OCF-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

## AIU-OCF-12 Partner Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OCF-A04). Checks whether automated handling treats smaller partners worse.

### PR-OCF-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Partner Fairness Auditor (AIU-OCF-12). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Partner Fairness Auditor (AIU-OCF-12). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for the payment exchange. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Partner Fairness Auditor (AIU-OCF-12). Check the draft below against payment security, regulator rules and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Partner Fairness Auditor (AIU-OCF-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Partner Fairness Auditor (AIU-OCF-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
