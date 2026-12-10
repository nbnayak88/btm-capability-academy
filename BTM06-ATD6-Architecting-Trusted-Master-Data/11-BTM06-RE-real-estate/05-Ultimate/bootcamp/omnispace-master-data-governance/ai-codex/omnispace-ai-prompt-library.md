# OmniSpace AI prompt library (BTM06)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OSP-01 Duplicate Suggester (Recommend)

Owner: AI Matching Reviewer (OSP-A02). Suggests likely duplicate records with a score.

### PR-OSP-001 Explain

```
Role: you assist the AI Matching Reviewer at OmniSpace. Use case: Duplicate Suggester (AIU-OSP-01). Explain in plain words what this use case does for development and construction delivery, and list what it must never do.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OSP-002 Draft

```
Role: you assist the AI Matching Reviewer at OmniSpace. Use case: Duplicate Suggester (AIU-OSP-01). Using only the approved inputs below, draft the output for facilities and service management for contractor data. Mark anything you are unsure of.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OSP-003 Check

```
Role: you assist the AI Matching Reviewer at OmniSpace. Use case: Duplicate Suggester (AIU-OSP-01). Check the draft below against tenant data protection, lease accounting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OSP-004 Explain a result

```
Role: you assist the AI Matching Reviewer at OmniSpace. Use case: Duplicate Suggester (AIU-OSP-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OSP-005 Escalate

```
Role: you assist the AI Matching Reviewer at OmniSpace. Use case: Duplicate Suggester (AIU-OSP-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

## AIU-OSP-02 Rule Suggester (Recommend)

Owner: AI Data Quality Assistant Owner (OSP-A01). Suggests quality rules from data patterns.

### PR-OSP-006 Explain

```
Role: you assist the AI Data Quality Assistant Owner at OmniSpace. Use case: Rule Suggester (AIU-OSP-02). Explain in plain words what this use case does for lease-to-cash, and list what it must never do.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OSP-007 Draft

```
Role: you assist the AI Data Quality Assistant Owner at OmniSpace. Use case: Rule Suggester (AIU-OSP-02). Using only the approved inputs below, draft the output for development and construction delivery for tenant data. Mark anything you are unsure of.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OSP-008 Check

```
Role: you assist the AI Data Quality Assistant Owner at OmniSpace. Use case: Rule Suggester (AIU-OSP-02). Check the draft below against tenant data protection, lease accounting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OSP-009 Explain a result

```
Role: you assist the AI Data Quality Assistant Owner at OmniSpace. Use case: Rule Suggester (AIU-OSP-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OSP-010 Escalate

```
Role: you assist the AI Data Quality Assistant Owner at OmniSpace. Use case: Rule Suggester (AIU-OSP-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

## AIU-OSP-03 Request Pre-Checker (Monitor)

Owner: Data Steward (OSP-R03). Checks a change request for missing or wrong values.

### PR-OSP-011 Explain

```
Role: you assist the Data Steward at OmniSpace. Use case: Request Pre-Checker (AIU-OSP-03). Explain in plain words what this use case does for facilities and service management, and list what it must never do.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OSP-012 Draft

```
Role: you assist the Data Steward at OmniSpace. Use case: Request Pre-Checker (AIU-OSP-03). Using only the approved inputs below, draft the output for lease-to-cash for property and unit data. Mark anything you are unsure of.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OSP-013 Check

```
Role: you assist the Data Steward at OmniSpace. Use case: Request Pre-Checker (AIU-OSP-03). Check the draft below against tenant data protection, lease accounting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OSP-014 Explain a result

```
Role: you assist the Data Steward at OmniSpace. Use case: Request Pre-Checker (AIU-OSP-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OSP-015 Escalate

```
Role: you assist the Data Steward at OmniSpace. Use case: Request Pre-Checker (AIU-OSP-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

## AIU-OSP-04 Address Validator (Monitor)

Owner: Data Steward (OSP-R03). Checks addresses against reference data.

### PR-OSP-016 Explain

```
Role: you assist the Data Steward at OmniSpace. Use case: Address Validator (AIU-OSP-04). Explain in plain words what this use case does for development and construction delivery, and list what it must never do.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OSP-017 Draft

```
Role: you assist the Data Steward at OmniSpace. Use case: Address Validator (AIU-OSP-04). Using only the approved inputs below, draft the output for facilities and service management for contractor data. Mark anything you are unsure of.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OSP-018 Check

```
Role: you assist the Data Steward at OmniSpace. Use case: Address Validator (AIU-OSP-04). Check the draft below against tenant data protection, lease accounting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OSP-019 Explain a result

```
Role: you assist the Data Steward at OmniSpace. Use case: Address Validator (AIU-OSP-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OSP-020 Escalate

```
Role: you assist the Data Steward at OmniSpace. Use case: Address Validator (AIU-OSP-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

## AIU-OSP-05 Field Definition Drafter (Draft)

Owner: Master Data Architect (OSP-R04). Drafts plain-language field definitions.

### PR-OSP-021 Explain

```
Role: you assist the Master Data Architect at OmniSpace. Use case: Field Definition Drafter (AIU-OSP-05). Explain in plain words what this use case does for lease-to-cash, and list what it must never do.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OSP-022 Draft

```
Role: you assist the Master Data Architect at OmniSpace. Use case: Field Definition Drafter (AIU-OSP-05). Using only the approved inputs below, draft the output for development and construction delivery for tenant data. Mark anything you are unsure of.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OSP-023 Check

```
Role: you assist the Master Data Architect at OmniSpace. Use case: Field Definition Drafter (AIU-OSP-05). Check the draft below against tenant data protection, lease accounting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OSP-024 Explain a result

```
Role: you assist the Master Data Architect at OmniSpace. Use case: Field Definition Drafter (AIU-OSP-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OSP-025 Escalate

```
Role: you assist the Master Data Architect at OmniSpace. Use case: Field Definition Drafter (AIU-OSP-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

## AIU-OSP-06 Cleansing Proposal Drafter (Draft)

Owner: Data Quality Analyst (OSP-R05). Drafts a cleansing plan from profiling results.

### PR-OSP-026 Explain

```
Role: you assist the Data Quality Analyst at OmniSpace. Use case: Cleansing Proposal Drafter (AIU-OSP-06). Explain in plain words what this use case does for facilities and service management, and list what it must never do.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OSP-027 Draft

```
Role: you assist the Data Quality Analyst at OmniSpace. Use case: Cleansing Proposal Drafter (AIU-OSP-06). Using only the approved inputs below, draft the output for lease-to-cash for property and unit data. Mark anything you are unsure of.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OSP-028 Check

```
Role: you assist the Data Quality Analyst at OmniSpace. Use case: Cleansing Proposal Drafter (AIU-OSP-06). Check the draft below against tenant data protection, lease accounting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OSP-029 Explain a result

```
Role: you assist the Data Quality Analyst at OmniSpace. Use case: Cleansing Proposal Drafter (AIU-OSP-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OSP-030 Escalate

```
Role: you assist the Data Quality Analyst at OmniSpace. Use case: Cleansing Proposal Drafter (AIU-OSP-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

## AIU-OSP-07 Distribution Failure Watcher (Monitor)

Owner: Integration Architect (OSP-R06). Finds records that did not reach a system.

### PR-OSP-031 Explain

```
Role: you assist the Integration Architect at OmniSpace. Use case: Distribution Failure Watcher (AIU-OSP-07). Explain in plain words what this use case does for development and construction delivery, and list what it must never do.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OSP-032 Draft

```
Role: you assist the Integration Architect at OmniSpace. Use case: Distribution Failure Watcher (AIU-OSP-07). Using only the approved inputs below, draft the output for facilities and service management for contractor data. Mark anything you are unsure of.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OSP-033 Check

```
Role: you assist the Integration Architect at OmniSpace. Use case: Distribution Failure Watcher (AIU-OSP-07). Check the draft below against tenant data protection, lease accounting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OSP-034 Explain a result

```
Role: you assist the Integration Architect at OmniSpace. Use case: Distribution Failure Watcher (AIU-OSP-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OSP-035 Escalate

```
Role: you assist the Integration Architect at OmniSpace. Use case: Distribution Failure Watcher (AIU-OSP-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

## AIU-OSP-08 Migration Reconciler (Monitor)

Owner: Data Migration Lead (OSP-R07). Compares counts and values after a load.

### PR-OSP-036 Explain

```
Role: you assist the Data Migration Lead at OmniSpace. Use case: Migration Reconciler (AIU-OSP-08). Explain in plain words what this use case does for lease-to-cash, and list what it must never do.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OSP-037 Draft

```
Role: you assist the Data Migration Lead at OmniSpace. Use case: Migration Reconciler (AIU-OSP-08). Using only the approved inputs below, draft the output for development and construction delivery for tenant data. Mark anything you are unsure of.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OSP-038 Check

```
Role: you assist the Data Migration Lead at OmniSpace. Use case: Migration Reconciler (AIU-OSP-08). Check the draft below against tenant data protection, lease accounting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OSP-039 Explain a result

```
Role: you assist the Data Migration Lead at OmniSpace. Use case: Migration Reconciler (AIU-OSP-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OSP-040 Escalate

```
Role: you assist the Data Migration Lead at OmniSpace. Use case: Migration Reconciler (AIU-OSP-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

## AIU-OSP-09 Quality Drop Explainer (Draft)

Owner: AI Data Narrative Steward (OSP-A03). Explains in plain words why a score fell.

### PR-OSP-041 Explain

```
Role: you assist the AI Data Narrative Steward at OmniSpace. Use case: Quality Drop Explainer (AIU-OSP-09). Explain in plain words what this use case does for facilities and service management, and list what it must never do.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OSP-042 Draft

```
Role: you assist the AI Data Narrative Steward at OmniSpace. Use case: Quality Drop Explainer (AIU-OSP-09). Using only the approved inputs below, draft the output for lease-to-cash for property and unit data. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OSP-043 Check

```
Role: you assist the AI Data Narrative Steward at OmniSpace. Use case: Quality Drop Explainer (AIU-OSP-09). Check the draft below against tenant data protection, lease accounting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OSP-044 Explain a result

```
Role: you assist the AI Data Narrative Steward at OmniSpace. Use case: Quality Drop Explainer (AIU-OSP-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OSP-045 Escalate

```
Role: you assist the AI Data Narrative Steward at OmniSpace. Use case: Quality Drop Explainer (AIU-OSP-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

## AIU-OSP-10 Local Edit Detector (Monitor)

Owner: Data Steward (OSP-R03). Finds master data changed directly in a receiving system.

### PR-OSP-046 Explain

```
Role: you assist the Data Steward at OmniSpace. Use case: Local Edit Detector (AIU-OSP-10). Explain in plain words what this use case does for development and construction delivery, and list what it must never do.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OSP-047 Draft

```
Role: you assist the Data Steward at OmniSpace. Use case: Local Edit Detector (AIU-OSP-10). Using only the approved inputs below, draft the output for facilities and service management for contractor data. Mark anything you are unsure of.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OSP-048 Check

```
Role: you assist the Data Steward at OmniSpace. Use case: Local Edit Detector (AIU-OSP-10). Check the draft below against tenant data protection, lease accounting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OSP-049 Explain a result

```
Role: you assist the Data Steward at OmniSpace. Use case: Local Edit Detector (AIU-OSP-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OSP-050 Escalate

```
Role: you assist the Data Steward at OmniSpace. Use case: Local Edit Detector (AIU-OSP-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

## AIU-OSP-11 Sensitive Field Watcher (Monitor)

Owner: Data Controls Analyst (OSP-R09). Finds sensitive fields seen by people without need.

### PR-OSP-051 Explain

```
Role: you assist the Data Controls Analyst at OmniSpace. Use case: Sensitive Field Watcher (AIU-OSP-11). Explain in plain words what this use case does for lease-to-cash, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OSP-052 Draft

```
Role: you assist the Data Controls Analyst at OmniSpace. Use case: Sensitive Field Watcher (AIU-OSP-11). Using only the approved inputs below, draft the output for development and construction delivery for tenant data. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OSP-053 Check

```
Role: you assist the Data Controls Analyst at OmniSpace. Use case: Sensitive Field Watcher (AIU-OSP-11). Check the draft below against tenant data protection, lease accounting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OSP-054 Explain a result

```
Role: you assist the Data Controls Analyst at OmniSpace. Use case: Sensitive Field Watcher (AIU-OSP-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OSP-055 Escalate

```
Role: you assist the Data Controls Analyst at OmniSpace. Use case: Sensitive Field Watcher (AIU-OSP-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

## AIU-OSP-12 Matching Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OSP-A04). Checks whether matching works worse for names from some regions.

### PR-OSP-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Matching Fairness Auditor (AIU-OSP-12). Explain in plain words what this use case does for facilities and service management, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OSP-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Matching Fairness Auditor (AIU-OSP-12). Using only the approved inputs below, draft the output for lease-to-cash for property and unit data. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OSP-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Matching Fairness Auditor (AIU-OSP-12). Check the draft below against tenant data protection, lease accounting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OSP-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Matching Fairness Auditor (AIU-OSP-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OSP-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniSpace. Use case: Matching Fairness Auditor (AIU-OSP-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
