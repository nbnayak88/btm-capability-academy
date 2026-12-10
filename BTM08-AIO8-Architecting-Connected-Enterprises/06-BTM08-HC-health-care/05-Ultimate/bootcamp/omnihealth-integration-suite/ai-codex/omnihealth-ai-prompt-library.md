# OmniHealth AI prompt library (BTM08)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OHS-01 Mapping Suggester (Recommend)

Owner: AI Mapping Assistant Owner (OHS-A01). Suggests field mappings between two message formats.

### PR-OHS-001 Explain

```
Role: you assist the AI Mapping Assistant Owner at OmniHealth. Use case: Mapping Suggester (AIU-OHS-01). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OHS-002 Draft

```
Role: you assist the AI Mapping Assistant Owner at OmniHealth. Use case: Mapping Suggester (AIU-OHS-01). Using only the approved inputs below, draft the output for finance, billing and claims for the pharmacy stock feed. Mark anything you are unsure of.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OHS-003 Check

```
Role: you assist the AI Mapping Assistant Owner at OmniHealth. Use case: Mapping Suggester (AIU-OHS-01). Check the draft below against patient data protection, clinical safety and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OHS-004 Explain a result

```
Role: you assist the AI Mapping Assistant Owner at OmniHealth. Use case: Mapping Suggester (AIU-OHS-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

### PR-OHS-005 Escalate

```
Role: you assist the AI Mapping Assistant Owner at OmniHealth. Use case: Mapping Suggester (AIU-OHS-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a mapping. The developer tests first.

Human check: AI Mapping Assistant Owner reviews the output before any use.

## AIU-OHS-02 Flow Drafter (Draft)

Owner: AI Flow Design Reviewer (OHS-A02). Drafts an integration flow from a description.

### PR-OHS-006 Explain

```
Role: you assist the AI Flow Design Reviewer at OmniHealth. Use case: Flow Drafter (AIU-OHS-02). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OHS-007 Draft

```
Role: you assist the AI Flow Design Reviewer at OmniHealth. Use case: Flow Drafter (AIU-OHS-02). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the supplier order exchange. Mark anything you are unsure of.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OHS-008 Check

```
Role: you assist the AI Flow Design Reviewer at OmniHealth. Use case: Flow Drafter (AIU-OHS-02). Check the draft below against patient data protection, clinical safety and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OHS-009 Explain a result

```
Role: you assist the AI Flow Design Reviewer at OmniHealth. Use case: Flow Drafter (AIU-OHS-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

### PR-OHS-010 Escalate

```
Role: you assist the AI Flow Design Reviewer at OmniHealth. Use case: Flow Drafter (AIU-OHS-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: deploy a flow. The architect reviews.

Human check: AI Flow Design Reviewer reviews the output before any use.

## AIU-OHS-03 Point-to-Point Finder (Monitor)

Owner: Integration Architect (OHS-R02). Finds links that bypass the platform.

### PR-OHS-011 Explain

```
Role: you assist the Integration Architect at OmniHealth. Use case: Point-to-Point Finder (AIU-OHS-03). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OHS-012 Draft

```
Role: you assist the Integration Architect at OmniHealth. Use case: Point-to-Point Finder (AIU-OHS-03). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the clinical system interface. Mark anything you are unsure of.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OHS-013 Check

```
Role: you assist the Integration Architect at OmniHealth. Use case: Point-to-Point Finder (AIU-OHS-03). Check the draft below against patient data protection, clinical safety and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OHS-014 Explain a result

```
Role: you assist the Integration Architect at OmniHealth. Use case: Point-to-Point Finder (AIU-OHS-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

### PR-OHS-015 Escalate

```
Role: you assist the Integration Architect at OmniHealth. Use case: Point-to-Point Finder (AIU-OHS-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: block a link. Reports only.

Human check: Integration Architect reviews the output before any use.

## AIU-OHS-04 Standard Content Finder (Recommend)

Owner: Integration Architect (OHS-R02). Suggests prebuilt content for an interface need.

### PR-OHS-016 Explain

```
Role: you assist the Integration Architect at OmniHealth. Use case: Standard Content Finder (AIU-OHS-04). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OHS-017 Draft

```
Role: you assist the Integration Architect at OmniHealth. Use case: Standard Content Finder (AIU-OHS-04). Using only the approved inputs below, draft the output for finance, billing and claims for the pharmacy stock feed. Mark anything you are unsure of.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OHS-018 Check

```
Role: you assist the Integration Architect at OmniHealth. Use case: Standard Content Finder (AIU-OHS-04). Check the draft below against patient data protection, clinical safety and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OHS-019 Explain a result

```
Role: you assist the Integration Architect at OmniHealth. Use case: Standard Content Finder (AIU-OHS-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

### PR-OHS-020 Escalate

```
Role: you assist the Integration Architect at OmniHealth. Use case: Standard Content Finder (AIU-OHS-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: choose a pattern. The architect decides.

Human check: Integration Architect reviews the output before any use.

## AIU-OHS-05 API Doc Drafter (Draft)

Owner: API Product Owner (OHS-R03). Drafts API documentation from the design.

### PR-OHS-021 Explain

```
Role: you assist the API Product Owner at OmniHealth. Use case: API Doc Drafter (AIU-OHS-05). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OHS-022 Draft

```
Role: you assist the API Product Owner at OmniHealth. Use case: API Doc Drafter (AIU-OHS-05). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the supplier order exchange. Mark anything you are unsure of.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OHS-023 Check

```
Role: you assist the API Product Owner at OmniHealth. Use case: API Doc Drafter (AIU-OHS-05). Check the draft below against patient data protection, clinical safety and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OHS-024 Explain a result

```
Role: you assist the API Product Owner at OmniHealth. Use case: API Doc Drafter (AIU-OHS-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

### PR-OHS-025 Escalate

```
Role: you assist the API Product Owner at OmniHealth. Use case: API Doc Drafter (AIU-OHS-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish an api. The owner approves.

Human check: API Product Owner reviews the output before any use.

## AIU-OHS-06 Failure Pattern Watcher (Monitor)

Owner: Integration Operations Analyst (OHS-R08). Groups failures by cause.

### PR-OHS-026 Explain

```
Role: you assist the Integration Operations Analyst at OmniHealth. Use case: Failure Pattern Watcher (AIU-OHS-06). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OHS-027 Draft

```
Role: you assist the Integration Operations Analyst at OmniHealth. Use case: Failure Pattern Watcher (AIU-OHS-06). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the clinical system interface. Mark anything you are unsure of.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OHS-028 Check

```
Role: you assist the Integration Operations Analyst at OmniHealth. Use case: Failure Pattern Watcher (AIU-OHS-06). Check the draft below against patient data protection, clinical safety and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OHS-029 Explain a result

```
Role: you assist the Integration Operations Analyst at OmniHealth. Use case: Failure Pattern Watcher (AIU-OHS-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

### PR-OHS-030 Escalate

```
Role: you assist the Integration Operations Analyst at OmniHealth. Use case: Failure Pattern Watcher (AIU-OHS-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: reprocess messages. Alerts only.

Human check: Integration Operations Analyst reviews the output before any use.

## AIU-OHS-07 Reject Reason Explainer (Draft)

Owner: Data Owner (OHS-R07). Explains in plain words why a message was rejected.

### PR-OHS-031 Explain

```
Role: you assist the Data Owner at OmniHealth. Use case: Reject Reason Explainer (AIU-OHS-07). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OHS-032 Draft

```
Role: you assist the Data Owner at OmniHealth. Use case: Reject Reason Explainer (AIU-OHS-07). Using only the approved inputs below, draft the output for finance, billing and claims for the pharmacy stock feed. Mark anything you are unsure of.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OHS-033 Check

```
Role: you assist the Data Owner at OmniHealth. Use case: Reject Reason Explainer (AIU-OHS-07). Check the draft below against patient data protection, clinical safety and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OHS-034 Explain a result

```
Role: you assist the Data Owner at OmniHealth. Use case: Reject Reason Explainer (AIU-OHS-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

### PR-OHS-035 Escalate

```
Role: you assist the Data Owner at OmniHealth. Use case: Reject Reason Explainer (AIU-OHS-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: fix data. The owner decides.

Human check: Data Owner reviews the output before any use.

## AIU-OHS-08 Partner Delay Watcher (Monitor)

Owner: Partner Onboarding Lead (OHS-R06). Finds partners whose messages arrive late.

### PR-OHS-036 Explain

```
Role: you assist the Partner Onboarding Lead at OmniHealth. Use case: Partner Delay Watcher (AIU-OHS-08). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OHS-037 Draft

```
Role: you assist the Partner Onboarding Lead at OmniHealth. Use case: Partner Delay Watcher (AIU-OHS-08). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the supplier order exchange. Mark anything you are unsure of.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OHS-038 Check

```
Role: you assist the Partner Onboarding Lead at OmniHealth. Use case: Partner Delay Watcher (AIU-OHS-08). Check the draft below against patient data protection, clinical safety and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OHS-039 Explain a result

```
Role: you assist the Partner Onboarding Lead at OmniHealth. Use case: Partner Delay Watcher (AIU-OHS-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

### PR-OHS-040 Escalate

```
Role: you assist the Partner Onboarding Lead at OmniHealth. Use case: Partner Delay Watcher (AIU-OHS-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: contact a partner. Alerts only.

Human check: Partner Onboarding Lead reviews the output before any use.

## AIU-OHS-09 Certificate Expiry Watcher (Monitor)

Owner: Integration Security Architect (OHS-R09). Finds certificates close to expiry.

### PR-OHS-041 Explain

```
Role: you assist the Integration Security Architect at OmniHealth. Use case: Certificate Expiry Watcher (AIU-OHS-09). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OHS-042 Draft

```
Role: you assist the Integration Security Architect at OmniHealth. Use case: Certificate Expiry Watcher (AIU-OHS-09). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the clinical system interface. Mark anything you are unsure of.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OHS-043 Check

```
Role: you assist the Integration Security Architect at OmniHealth. Use case: Certificate Expiry Watcher (AIU-OHS-09). Check the draft below against patient data protection, clinical safety and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OHS-044 Explain a result

```
Role: you assist the Integration Security Architect at OmniHealth. Use case: Certificate Expiry Watcher (AIU-OHS-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

### PR-OHS-045 Escalate

```
Role: you assist the Integration Security Architect at OmniHealth. Use case: Certificate Expiry Watcher (AIU-OHS-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: replace a certificate. Alerts the owner.

Human check: Integration Security Architect reviews the output before any use.

## AIU-OHS-10 Incident Summary Drafter (Draft)

Owner: AI Incident Narrative Steward (OHS-A03). Drafts an incident summary from logs.

### PR-OHS-046 Explain

```
Role: you assist the AI Incident Narrative Steward at OmniHealth. Use case: Incident Summary Drafter (AIU-OHS-10). Explain in plain words what this use case does for clinical procurement and theatre services, and list what it must never do.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OHS-047 Draft

```
Role: you assist the AI Incident Narrative Steward at OmniHealth. Use case: Incident Summary Drafter (AIU-OHS-10). Using only the approved inputs below, draft the output for finance, billing and claims for the pharmacy stock feed. Mark anything you are unsure of.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OHS-048 Check

```
Role: you assist the AI Incident Narrative Steward at OmniHealth. Use case: Incident Summary Drafter (AIU-OHS-10). Check the draft below against patient data protection, clinical safety and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OHS-049 Explain a result

```
Role: you assist the AI Incident Narrative Steward at OmniHealth. Use case: Incident Summary Drafter (AIU-OHS-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

### PR-OHS-050 Escalate

```
Role: you assist the AI Incident Narrative Steward at OmniHealth. Use case: Incident Summary Drafter (AIU-OHS-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: close an incident. Uses supplied logs only.

Human check: AI Incident Narrative Steward reviews the output before any use.

## AIU-OHS-11 Duty Conflict Checker (Monitor)

Owner: Integration Controls Analyst (OHS-R10). Finds people who built and deployed the same flow.

### PR-OHS-051 Explain

```
Role: you assist the Integration Controls Analyst at OmniHealth. Use case: Duty Conflict Checker (AIU-OHS-11). Explain in plain words what this use case does for patient-facing supply and pharmacy, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OHS-052 Draft

```
Role: you assist the Integration Controls Analyst at OmniHealth. Use case: Duty Conflict Checker (AIU-OHS-11). Using only the approved inputs below, draft the output for clinical procurement and theatre services for the supplier order exchange. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OHS-053 Check

```
Role: you assist the Integration Controls Analyst at OmniHealth. Use case: Duty Conflict Checker (AIU-OHS-11). Check the draft below against patient data protection, clinical safety and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OHS-054 Explain a result

```
Role: you assist the Integration Controls Analyst at OmniHealth. Use case: Duty Conflict Checker (AIU-OHS-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

### PR-OHS-055 Escalate

```
Role: you assist the Integration Controls Analyst at OmniHealth. Use case: Duty Conflict Checker (AIU-OHS-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Integration Controls Analyst reviews the output before any use.

## AIU-OHS-12 Partner Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OHS-A04). Checks whether automated handling treats smaller partners worse.

### PR-OHS-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Partner Fairness Auditor (AIU-OHS-12). Explain in plain words what this use case does for finance, billing and claims, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Partner Fairness Auditor (AIU-OHS-12). Using only the approved inputs below, draft the output for patient-facing supply and pharmacy for the clinical system interface. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Partner Fairness Auditor (AIU-OHS-12). Check the draft below against patient data protection, clinical safety and the integration policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Partner Fairness Auditor (AIU-OHS-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OHS-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniHealth. Use case: Partner Fairness Auditor (AIU-OHS-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
