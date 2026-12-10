# OmniTech AI prompt library (BTM06)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OTS-01 Duplicate Suggester (Recommend)

Owner: AI Matching Reviewer (OTS-A02). Suggests likely duplicate records with a score.

### PR-OTS-001 Explain

```
Role: you assist the AI Matching Reviewer at OmniTech. Use case: Duplicate Suggester (AIU-OTS-01). Explain in plain words what this use case does for service delivery and provisioning, and list what it must never do.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OTS-002 Draft

```
Role: you assist the AI Matching Reviewer at OmniTech. Use case: Duplicate Suggester (AIU-OTS-01). Using only the approved inputs below, draft the output for partner and channel operations for partner data. Mark anything you are unsure of.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OTS-003 Check

```
Role: you assist the AI Matching Reviewer at OmniTech. Use case: Duplicate Suggester (AIU-OTS-01). Check the draft below against data residency, contract terms and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OTS-004 Explain a result

```
Role: you assist the AI Matching Reviewer at OmniTech. Use case: Duplicate Suggester (AIU-OTS-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OTS-005 Escalate

```
Role: you assist the AI Matching Reviewer at OmniTech. Use case: Duplicate Suggester (AIU-OTS-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

## AIU-OTS-02 Rule Suggester (Recommend)

Owner: AI Data Quality Assistant Owner (OTS-A01). Suggests quality rules from data patterns.

### PR-OTS-006 Explain

```
Role: you assist the AI Data Quality Assistant Owner at OmniTech. Use case: Rule Suggester (AIU-OTS-02). Explain in plain words what this use case does for quote-to-cash for subscriptions, and list what it must never do.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OTS-007 Draft

```
Role: you assist the AI Data Quality Assistant Owner at OmniTech. Use case: Rule Suggester (AIU-OTS-02). Using only the approved inputs below, draft the output for service delivery and provisioning for product and price data. Mark anything you are unsure of.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OTS-008 Check

```
Role: you assist the AI Data Quality Assistant Owner at OmniTech. Use case: Rule Suggester (AIU-OTS-02). Check the draft below against data residency, contract terms and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OTS-009 Explain a result

```
Role: you assist the AI Data Quality Assistant Owner at OmniTech. Use case: Rule Suggester (AIU-OTS-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OTS-010 Escalate

```
Role: you assist the AI Data Quality Assistant Owner at OmniTech. Use case: Rule Suggester (AIU-OTS-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

## AIU-OTS-03 Request Pre-Checker (Monitor)

Owner: Data Steward (OTS-R03). Checks a change request for missing or wrong values.

### PR-OTS-011 Explain

```
Role: you assist the Data Steward at OmniTech. Use case: Request Pre-Checker (AIU-OTS-03). Explain in plain words what this use case does for partner and channel operations, and list what it must never do.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OTS-012 Draft

```
Role: you assist the Data Steward at OmniTech. Use case: Request Pre-Checker (AIU-OTS-03). Using only the approved inputs below, draft the output for quote-to-cash for subscriptions for customer and contract data. Mark anything you are unsure of.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OTS-013 Check

```
Role: you assist the Data Steward at OmniTech. Use case: Request Pre-Checker (AIU-OTS-03). Check the draft below against data residency, contract terms and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OTS-014 Explain a result

```
Role: you assist the Data Steward at OmniTech. Use case: Request Pre-Checker (AIU-OTS-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OTS-015 Escalate

```
Role: you assist the Data Steward at OmniTech. Use case: Request Pre-Checker (AIU-OTS-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

## AIU-OTS-04 Address Validator (Monitor)

Owner: Data Steward (OTS-R03). Checks addresses against reference data.

### PR-OTS-016 Explain

```
Role: you assist the Data Steward at OmniTech. Use case: Address Validator (AIU-OTS-04). Explain in plain words what this use case does for service delivery and provisioning, and list what it must never do.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OTS-017 Draft

```
Role: you assist the Data Steward at OmniTech. Use case: Address Validator (AIU-OTS-04). Using only the approved inputs below, draft the output for partner and channel operations for partner data. Mark anything you are unsure of.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OTS-018 Check

```
Role: you assist the Data Steward at OmniTech. Use case: Address Validator (AIU-OTS-04). Check the draft below against data residency, contract terms and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OTS-019 Explain a result

```
Role: you assist the Data Steward at OmniTech. Use case: Address Validator (AIU-OTS-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OTS-020 Escalate

```
Role: you assist the Data Steward at OmniTech. Use case: Address Validator (AIU-OTS-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

## AIU-OTS-05 Field Definition Drafter (Draft)

Owner: Master Data Architect (OTS-R04). Drafts plain-language field definitions.

### PR-OTS-021 Explain

```
Role: you assist the Master Data Architect at OmniTech. Use case: Field Definition Drafter (AIU-OTS-05). Explain in plain words what this use case does for quote-to-cash for subscriptions, and list what it must never do.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OTS-022 Draft

```
Role: you assist the Master Data Architect at OmniTech. Use case: Field Definition Drafter (AIU-OTS-05). Using only the approved inputs below, draft the output for service delivery and provisioning for product and price data. Mark anything you are unsure of.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OTS-023 Check

```
Role: you assist the Master Data Architect at OmniTech. Use case: Field Definition Drafter (AIU-OTS-05). Check the draft below against data residency, contract terms and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OTS-024 Explain a result

```
Role: you assist the Master Data Architect at OmniTech. Use case: Field Definition Drafter (AIU-OTS-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OTS-025 Escalate

```
Role: you assist the Master Data Architect at OmniTech. Use case: Field Definition Drafter (AIU-OTS-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

## AIU-OTS-06 Cleansing Proposal Drafter (Draft)

Owner: Data Quality Analyst (OTS-R05). Drafts a cleansing plan from profiling results.

### PR-OTS-026 Explain

```
Role: you assist the Data Quality Analyst at OmniTech. Use case: Cleansing Proposal Drafter (AIU-OTS-06). Explain in plain words what this use case does for partner and channel operations, and list what it must never do.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OTS-027 Draft

```
Role: you assist the Data Quality Analyst at OmniTech. Use case: Cleansing Proposal Drafter (AIU-OTS-06). Using only the approved inputs below, draft the output for quote-to-cash for subscriptions for customer and contract data. Mark anything you are unsure of.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OTS-028 Check

```
Role: you assist the Data Quality Analyst at OmniTech. Use case: Cleansing Proposal Drafter (AIU-OTS-06). Check the draft below against data residency, contract terms and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OTS-029 Explain a result

```
Role: you assist the Data Quality Analyst at OmniTech. Use case: Cleansing Proposal Drafter (AIU-OTS-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OTS-030 Escalate

```
Role: you assist the Data Quality Analyst at OmniTech. Use case: Cleansing Proposal Drafter (AIU-OTS-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

## AIU-OTS-07 Distribution Failure Watcher (Monitor)

Owner: Integration Architect (OTS-R06). Finds records that did not reach a system.

### PR-OTS-031 Explain

```
Role: you assist the Integration Architect at OmniTech. Use case: Distribution Failure Watcher (AIU-OTS-07). Explain in plain words what this use case does for service delivery and provisioning, and list what it must never do.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OTS-032 Draft

```
Role: you assist the Integration Architect at OmniTech. Use case: Distribution Failure Watcher (AIU-OTS-07). Using only the approved inputs below, draft the output for partner and channel operations for partner data. Mark anything you are unsure of.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OTS-033 Check

```
Role: you assist the Integration Architect at OmniTech. Use case: Distribution Failure Watcher (AIU-OTS-07). Check the draft below against data residency, contract terms and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OTS-034 Explain a result

```
Role: you assist the Integration Architect at OmniTech. Use case: Distribution Failure Watcher (AIU-OTS-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OTS-035 Escalate

```
Role: you assist the Integration Architect at OmniTech. Use case: Distribution Failure Watcher (AIU-OTS-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

## AIU-OTS-08 Migration Reconciler (Monitor)

Owner: Data Migration Lead (OTS-R07). Compares counts and values after a load.

### PR-OTS-036 Explain

```
Role: you assist the Data Migration Lead at OmniTech. Use case: Migration Reconciler (AIU-OTS-08). Explain in plain words what this use case does for quote-to-cash for subscriptions, and list what it must never do.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OTS-037 Draft

```
Role: you assist the Data Migration Lead at OmniTech. Use case: Migration Reconciler (AIU-OTS-08). Using only the approved inputs below, draft the output for service delivery and provisioning for product and price data. Mark anything you are unsure of.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OTS-038 Check

```
Role: you assist the Data Migration Lead at OmniTech. Use case: Migration Reconciler (AIU-OTS-08). Check the draft below against data residency, contract terms and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OTS-039 Explain a result

```
Role: you assist the Data Migration Lead at OmniTech. Use case: Migration Reconciler (AIU-OTS-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OTS-040 Escalate

```
Role: you assist the Data Migration Lead at OmniTech. Use case: Migration Reconciler (AIU-OTS-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

## AIU-OTS-09 Quality Drop Explainer (Draft)

Owner: AI Data Narrative Steward (OTS-A03). Explains in plain words why a score fell.

### PR-OTS-041 Explain

```
Role: you assist the AI Data Narrative Steward at OmniTech. Use case: Quality Drop Explainer (AIU-OTS-09). Explain in plain words what this use case does for partner and channel operations, and list what it must never do.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OTS-042 Draft

```
Role: you assist the AI Data Narrative Steward at OmniTech. Use case: Quality Drop Explainer (AIU-OTS-09). Using only the approved inputs below, draft the output for quote-to-cash for subscriptions for customer and contract data. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OTS-043 Check

```
Role: you assist the AI Data Narrative Steward at OmniTech. Use case: Quality Drop Explainer (AIU-OTS-09). Check the draft below against data residency, contract terms and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OTS-044 Explain a result

```
Role: you assist the AI Data Narrative Steward at OmniTech. Use case: Quality Drop Explainer (AIU-OTS-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OTS-045 Escalate

```
Role: you assist the AI Data Narrative Steward at OmniTech. Use case: Quality Drop Explainer (AIU-OTS-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

## AIU-OTS-10 Local Edit Detector (Monitor)

Owner: Data Steward (OTS-R03). Finds master data changed directly in a receiving system.

### PR-OTS-046 Explain

```
Role: you assist the Data Steward at OmniTech. Use case: Local Edit Detector (AIU-OTS-10). Explain in plain words what this use case does for service delivery and provisioning, and list what it must never do.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OTS-047 Draft

```
Role: you assist the Data Steward at OmniTech. Use case: Local Edit Detector (AIU-OTS-10). Using only the approved inputs below, draft the output for partner and channel operations for partner data. Mark anything you are unsure of.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OTS-048 Check

```
Role: you assist the Data Steward at OmniTech. Use case: Local Edit Detector (AIU-OTS-10). Check the draft below against data residency, contract terms and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OTS-049 Explain a result

```
Role: you assist the Data Steward at OmniTech. Use case: Local Edit Detector (AIU-OTS-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OTS-050 Escalate

```
Role: you assist the Data Steward at OmniTech. Use case: Local Edit Detector (AIU-OTS-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

## AIU-OTS-11 Sensitive Field Watcher (Monitor)

Owner: Data Controls Analyst (OTS-R09). Finds sensitive fields seen by people without need.

### PR-OTS-051 Explain

```
Role: you assist the Data Controls Analyst at OmniTech. Use case: Sensitive Field Watcher (AIU-OTS-11). Explain in plain words what this use case does for quote-to-cash for subscriptions, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OTS-052 Draft

```
Role: you assist the Data Controls Analyst at OmniTech. Use case: Sensitive Field Watcher (AIU-OTS-11). Using only the approved inputs below, draft the output for service delivery and provisioning for product and price data. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OTS-053 Check

```
Role: you assist the Data Controls Analyst at OmniTech. Use case: Sensitive Field Watcher (AIU-OTS-11). Check the draft below against data residency, contract terms and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OTS-054 Explain a result

```
Role: you assist the Data Controls Analyst at OmniTech. Use case: Sensitive Field Watcher (AIU-OTS-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OTS-055 Escalate

```
Role: you assist the Data Controls Analyst at OmniTech. Use case: Sensitive Field Watcher (AIU-OTS-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

## AIU-OTS-12 Matching Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OTS-A04). Checks whether matching works worse for names from some regions.

### PR-OTS-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniTech. Use case: Matching Fairness Auditor (AIU-OTS-12). Explain in plain words what this use case does for partner and channel operations, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OTS-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniTech. Use case: Matching Fairness Auditor (AIU-OTS-12). Using only the approved inputs below, draft the output for quote-to-cash for subscriptions for customer and contract data. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OTS-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniTech. Use case: Matching Fairness Auditor (AIU-OTS-12). Check the draft below against data residency, contract terms and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OTS-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniTech. Use case: Matching Fairness Auditor (AIU-OTS-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OTS-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniTech. Use case: Matching Fairness Auditor (AIU-OTS-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
