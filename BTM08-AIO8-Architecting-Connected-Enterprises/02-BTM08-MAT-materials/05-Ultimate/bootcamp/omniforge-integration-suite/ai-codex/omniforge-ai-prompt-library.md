# OmniForge AI prompt library (BTM08)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OMF-01 Mapping Suggester (Recommend)

Owner: AI Mapping Assistant Owner (OMF-A01). Suggests field mappings between two message formats.

### PR-OMF-001 Explain

```
Role: you assist the AI Mapping Assistant Owner at OmniForge. Use case: Mapping Suggester (AIU-OMF-01). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OMF-002 Draft

```
Role: you assist the AI Mapping Assistant Owner at OmniForge. Use case: Mapping Suggester (AIU-OMF-01). Using only the approved inputs below, draft the output for plant maintenance and energy use for the logistics partner exchange. Mark anything you are unsure of.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OMF-003 Check

```
Role: you assist the AI Mapping Assistant Owner at OmniForge. Use case: Mapping Suggester (AIU-OMF-01). Check the draft below against plant system separation, dealer contracts and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OMF-004 Explain a result

```
Role: you assist the AI Mapping Assistant Owner at OmniForge. Use case: Mapping Suggester (AIU-OMF-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OMF-005 Escalate

```
Role: you assist the AI Mapping Assistant Owner at OmniForge. Use case: Mapping Suggester (AIU-OMF-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

## AIU-OMF-02 Flow Drafter (Draft)

Owner: AI Flow Design Reviewer (OMF-A02). Drafts an integration flow from a description.

### PR-OMF-006 Explain

```
Role: you assist the AI Flow Design Reviewer at OmniForge. Use case: Flow Drafter (AIU-OMF-02). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OMF-007 Draft

```
Role: you assist the AI Flow Design Reviewer at OmniForge. Use case: Flow Drafter (AIU-OMF-02). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for the weighbridge feed. Mark anything you are unsure of.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OMF-008 Check

```
Role: you assist the AI Flow Design Reviewer at OmniForge. Use case: Flow Drafter (AIU-OMF-02). Check the draft below against plant system separation, dealer contracts and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OMF-009 Explain a result

```
Role: you assist the AI Flow Design Reviewer at OmniForge. Use case: Flow Drafter (AIU-OMF-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OMF-010 Escalate

```
Role: you assist the AI Flow Design Reviewer at OmniForge. Use case: Flow Drafter (AIU-OMF-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

## AIU-OMF-03 Point-to-Point Finder (Monitor)

Owner: Integration Architect (OMF-R02). Finds links that bypass the platform.

### PR-OMF-011 Explain

```
Role: you assist the Integration Architect at OmniForge. Use case: Point-to-Point Finder (AIU-OMF-03). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OMF-012 Draft

```
Role: you assist the Integration Architect at OmniForge. Use case: Point-to-Point Finder (AIU-OMF-03). Using only the approved inputs below, draft the output for quarry-to-kiln production for the dealer order interface. Mark anything you are unsure of.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OMF-013 Check

```
Role: you assist the Integration Architect at OmniForge. Use case: Point-to-Point Finder (AIU-OMF-03). Check the draft below against plant system separation, dealer contracts and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OMF-014 Explain a result

```
Role: you assist the Integration Architect at OmniForge. Use case: Point-to-Point Finder (AIU-OMF-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OMF-015 Escalate

```
Role: you assist the Integration Architect at OmniForge. Use case: Point-to-Point Finder (AIU-OMF-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

## AIU-OMF-04 Standard Content Finder (Recommend)

Owner: Integration Architect (OMF-R02). Suggests prebuilt content for an interface need.

### PR-OMF-016 Explain

```
Role: you assist the Integration Architect at OmniForge. Use case: Standard Content Finder (AIU-OMF-04). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OMF-017 Draft

```
Role: you assist the Integration Architect at OmniForge. Use case: Standard Content Finder (AIU-OMF-04). Using only the approved inputs below, draft the output for plant maintenance and energy use for the logistics partner exchange. Mark anything you are unsure of.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OMF-018 Check

```
Role: you assist the Integration Architect at OmniForge. Use case: Standard Content Finder (AIU-OMF-04). Check the draft below against plant system separation, dealer contracts and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OMF-019 Explain a result

```
Role: you assist the Integration Architect at OmniForge. Use case: Standard Content Finder (AIU-OMF-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OMF-020 Escalate

```
Role: you assist the Integration Architect at OmniForge. Use case: Standard Content Finder (AIU-OMF-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

## AIU-OMF-05 API Doc Drafter (Draft)

Owner: API Product Owner (OMF-R03). Drafts API documentation from the design.

### PR-OMF-021 Explain

```
Role: you assist the API Product Owner at OmniForge. Use case: API Doc Drafter (AIU-OMF-05). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OMF-022 Draft

```
Role: you assist the API Product Owner at OmniForge. Use case: API Doc Drafter (AIU-OMF-05). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for the weighbridge feed. Mark anything you are unsure of.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OMF-023 Check

```
Role: you assist the API Product Owner at OmniForge. Use case: API Doc Drafter (AIU-OMF-05). Check the draft below against plant system separation, dealer contracts and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OMF-024 Explain a result

```
Role: you assist the API Product Owner at OmniForge. Use case: API Doc Drafter (AIU-OMF-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OMF-025 Escalate

```
Role: you assist the API Product Owner at OmniForge. Use case: API Doc Drafter (AIU-OMF-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

## AIU-OMF-06 Failure Pattern Watcher (Monitor)

Owner: Integration Operations Analyst (OMF-R08). Groups failures by cause.

### PR-OMF-026 Explain

```
Role: you assist the Integration Operations Analyst at OmniForge. Use case: Failure Pattern Watcher (AIU-OMF-06). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OMF-027 Draft

```
Role: you assist the Integration Operations Analyst at OmniForge. Use case: Failure Pattern Watcher (AIU-OMF-06). Using only the approved inputs below, draft the output for quarry-to-kiln production for the dealer order interface. Mark anything you are unsure of.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OMF-028 Check

```
Role: you assist the Integration Operations Analyst at OmniForge. Use case: Failure Pattern Watcher (AIU-OMF-06). Check the draft below against plant system separation, dealer contracts and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OMF-029 Explain a result

```
Role: you assist the Integration Operations Analyst at OmniForge. Use case: Failure Pattern Watcher (AIU-OMF-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OMF-030 Escalate

```
Role: you assist the Integration Operations Analyst at OmniForge. Use case: Failure Pattern Watcher (AIU-OMF-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

## AIU-OMF-07 Reject Reason Explainer (Draft)

Owner: Data Owner (OMF-R07). Explains in plain words why a message was rejected.

### PR-OMF-031 Explain

```
Role: you assist the Data Owner at OmniForge. Use case: Reject Reason Explainer (AIU-OMF-07). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OMF-032 Draft

```
Role: you assist the Data Owner at OmniForge. Use case: Reject Reason Explainer (AIU-OMF-07). Using only the approved inputs below, draft the output for plant maintenance and energy use for the logistics partner exchange. Mark anything you are unsure of.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OMF-033 Check

```
Role: you assist the Data Owner at OmniForge. Use case: Reject Reason Explainer (AIU-OMF-07). Check the draft below against plant system separation, dealer contracts and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OMF-034 Explain a result

```
Role: you assist the Data Owner at OmniForge. Use case: Reject Reason Explainer (AIU-OMF-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OMF-035 Escalate

```
Role: you assist the Data Owner at OmniForge. Use case: Reject Reason Explainer (AIU-OMF-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

## AIU-OMF-08 Partner Delay Watcher (Monitor)

Owner: Partner Onboarding Lead (OMF-R06). Finds partners whose messages arrive late.

### PR-OMF-036 Explain

```
Role: you assist the Partner Onboarding Lead at OmniForge. Use case: Partner Delay Watcher (AIU-OMF-08). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OMF-037 Draft

```
Role: you assist the Partner Onboarding Lead at OmniForge. Use case: Partner Delay Watcher (AIU-OMF-08). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for the weighbridge feed. Mark anything you are unsure of.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OMF-038 Check

```
Role: you assist the Partner Onboarding Lead at OmniForge. Use case: Partner Delay Watcher (AIU-OMF-08). Check the draft below against plant system separation, dealer contracts and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OMF-039 Explain a result

```
Role: you assist the Partner Onboarding Lead at OmniForge. Use case: Partner Delay Watcher (AIU-OMF-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OMF-040 Escalate

```
Role: you assist the Partner Onboarding Lead at OmniForge. Use case: Partner Delay Watcher (AIU-OMF-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

## AIU-OMF-09 Certificate Expiry Watcher (Monitor)

Owner: Integration Security Architect (OMF-R09). Finds certificates close to expiry.

### PR-OMF-041 Explain

```
Role: you assist the Integration Security Architect at OmniForge. Use case: Certificate Expiry Watcher (AIU-OMF-09). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OMF-042 Draft

```
Role: you assist the Integration Security Architect at OmniForge. Use case: Certificate Expiry Watcher (AIU-OMF-09). Using only the approved inputs below, draft the output for quarry-to-kiln production for the dealer order interface. Mark anything you are unsure of.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OMF-043 Check

```
Role: you assist the Integration Security Architect at OmniForge. Use case: Certificate Expiry Watcher (AIU-OMF-09). Check the draft below against plant system separation, dealer contracts and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OMF-044 Explain a result

```
Role: you assist the Integration Security Architect at OmniForge. Use case: Certificate Expiry Watcher (AIU-OMF-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OMF-045 Escalate

```
Role: you assist the Integration Security Architect at OmniForge. Use case: Certificate Expiry Watcher (AIU-OMF-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

## AIU-OMF-10 Incident Summary Drafter (Draft)

Owner: AI Incident Narrative Steward (OMF-A03). Drafts an incident summary from logs.

### PR-OMF-046 Explain

```
Role: you assist the AI Incident Narrative Steward at OmniForge. Use case: Incident Summary Drafter (AIU-OMF-10). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OMF-047 Draft

```
Role: you assist the AI Incident Narrative Steward at OmniForge. Use case: Incident Summary Drafter (AIU-OMF-10). Using only the approved inputs below, draft the output for plant maintenance and energy use for the logistics partner exchange. Mark anything you are unsure of.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OMF-048 Check

```
Role: you assist the AI Incident Narrative Steward at OmniForge. Use case: Incident Summary Drafter (AIU-OMF-10). Check the draft below against plant system separation, dealer contracts and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OMF-049 Explain a result

```
Role: you assist the AI Incident Narrative Steward at OmniForge. Use case: Incident Summary Drafter (AIU-OMF-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OMF-050 Escalate

```
Role: you assist the AI Incident Narrative Steward at OmniForge. Use case: Incident Summary Drafter (AIU-OMF-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

## AIU-OMF-11 Duty Conflict Checker (Monitor)

Owner: Integration Controls Analyst (OMF-R10). Finds people who built and deployed the same flow.

### PR-OMF-051 Explain

```
Role: you assist the Integration Controls Analyst at OmniForge. Use case: Duty Conflict Checker (AIU-OMF-11). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OMF-052 Draft

```
Role: you assist the Integration Controls Analyst at OmniForge. Use case: Duty Conflict Checker (AIU-OMF-11). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for the weighbridge feed. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OMF-053 Check

```
Role: you assist the Integration Controls Analyst at OmniForge. Use case: Duty Conflict Checker (AIU-OMF-11). Check the draft below against plant system separation, dealer contracts and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OMF-054 Explain a result

```
Role: you assist the Integration Controls Analyst at OmniForge. Use case: Duty Conflict Checker (AIU-OMF-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OMF-055 Escalate

```
Role: you assist the Integration Controls Analyst at OmniForge. Use case: Duty Conflict Checker (AIU-OMF-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

## AIU-OMF-12 Partner Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OMF-A04). Checks whether automated handling treats smaller partners worse.

### PR-OMF-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Partner Fairness Auditor (AIU-OMF-12). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Partner Fairness Auditor (AIU-OMF-12). Using only the approved inputs below, draft the output for quarry-to-kiln production for the dealer order interface. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Partner Fairness Auditor (AIU-OMF-12). Check the draft below against plant system separation, dealer contracts and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Partner Fairness Auditor (AIU-OMF-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Partner Fairness Auditor (AIU-OMF-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
