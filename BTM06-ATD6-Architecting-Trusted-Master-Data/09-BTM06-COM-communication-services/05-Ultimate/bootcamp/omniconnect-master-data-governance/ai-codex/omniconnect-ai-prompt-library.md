# OmniConnect AI prompt library (BTM06)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OCN-01 Duplicate Suggester (Recommend)

Owner: AI Matching Reviewer (OCN-A02). Suggests likely duplicate records with a score.

### PR-OCN-001 Explain

```
Role: you assist the AI Matching Reviewer at OmniConnect. Use case: Duplicate Suggester (AIU-OCN-01). Explain in plain words what this use case does for network build and operations, and list what it must never do.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OCN-002 Draft

```
Role: you assist the AI Matching Reviewer at OmniConnect. Use case: Duplicate Suggester (AIU-OCN-01). Using only the approved inputs below, draft the output for billing, collections and care for network asset data. Mark anything you are unsure of.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OCN-003 Check

```
Role: you assist the AI Matching Reviewer at OmniConnect. Use case: Duplicate Suggester (AIU-OCN-01). Check the draft below against subscriber data protection, tariff rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OCN-004 Explain a result

```
Role: you assist the AI Matching Reviewer at OmniConnect. Use case: Duplicate Suggester (AIU-OCN-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OCN-005 Escalate

```
Role: you assist the AI Matching Reviewer at OmniConnect. Use case: Duplicate Suggester (AIU-OCN-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

## AIU-OCN-02 Rule Suggester (Recommend)

Owner: AI Data Quality Assistant Owner (OCN-A01). Suggests quality rules from data patterns.

### PR-OCN-006 Explain

```
Role: you assist the AI Data Quality Assistant Owner at OmniConnect. Use case: Rule Suggester (AIU-OCN-02). Explain in plain words what this use case does for order-to-activate for subscribers, and list what it must never do.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OCN-007 Draft

```
Role: you assist the AI Data Quality Assistant Owner at OmniConnect. Use case: Rule Suggester (AIU-OCN-02). Using only the approved inputs below, draft the output for network build and operations for product and tariff data. Mark anything you are unsure of.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OCN-008 Check

```
Role: you assist the AI Data Quality Assistant Owner at OmniConnect. Use case: Rule Suggester (AIU-OCN-02). Check the draft below against subscriber data protection, tariff rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OCN-009 Explain a result

```
Role: you assist the AI Data Quality Assistant Owner at OmniConnect. Use case: Rule Suggester (AIU-OCN-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OCN-010 Escalate

```
Role: you assist the AI Data Quality Assistant Owner at OmniConnect. Use case: Rule Suggester (AIU-OCN-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

## AIU-OCN-03 Request Pre-Checker (Monitor)

Owner: Data Steward (OCN-R03). Checks a change request for missing or wrong values.

### PR-OCN-011 Explain

```
Role: you assist the Data Steward at OmniConnect. Use case: Request Pre-Checker (AIU-OCN-03). Explain in plain words what this use case does for billing, collections and care, and list what it must never do.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OCN-012 Draft

```
Role: you assist the Data Steward at OmniConnect. Use case: Request Pre-Checker (AIU-OCN-03). Using only the approved inputs below, draft the output for order-to-activate for subscribers for subscriber and customer data. Mark anything you are unsure of.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OCN-013 Check

```
Role: you assist the Data Steward at OmniConnect. Use case: Request Pre-Checker (AIU-OCN-03). Check the draft below against subscriber data protection, tariff rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OCN-014 Explain a result

```
Role: you assist the Data Steward at OmniConnect. Use case: Request Pre-Checker (AIU-OCN-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OCN-015 Escalate

```
Role: you assist the Data Steward at OmniConnect. Use case: Request Pre-Checker (AIU-OCN-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

## AIU-OCN-04 Address Validator (Monitor)

Owner: Data Steward (OCN-R03). Checks addresses against reference data.

### PR-OCN-016 Explain

```
Role: you assist the Data Steward at OmniConnect. Use case: Address Validator (AIU-OCN-04). Explain in plain words what this use case does for network build and operations, and list what it must never do.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OCN-017 Draft

```
Role: you assist the Data Steward at OmniConnect. Use case: Address Validator (AIU-OCN-04). Using only the approved inputs below, draft the output for billing, collections and care for network asset data. Mark anything you are unsure of.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OCN-018 Check

```
Role: you assist the Data Steward at OmniConnect. Use case: Address Validator (AIU-OCN-04). Check the draft below against subscriber data protection, tariff rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OCN-019 Explain a result

```
Role: you assist the Data Steward at OmniConnect. Use case: Address Validator (AIU-OCN-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OCN-020 Escalate

```
Role: you assist the Data Steward at OmniConnect. Use case: Address Validator (AIU-OCN-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

## AIU-OCN-05 Field Definition Drafter (Draft)

Owner: Master Data Architect (OCN-R04). Drafts plain-language field definitions.

### PR-OCN-021 Explain

```
Role: you assist the Master Data Architect at OmniConnect. Use case: Field Definition Drafter (AIU-OCN-05). Explain in plain words what this use case does for order-to-activate for subscribers, and list what it must never do.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OCN-022 Draft

```
Role: you assist the Master Data Architect at OmniConnect. Use case: Field Definition Drafter (AIU-OCN-05). Using only the approved inputs below, draft the output for network build and operations for product and tariff data. Mark anything you are unsure of.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OCN-023 Check

```
Role: you assist the Master Data Architect at OmniConnect. Use case: Field Definition Drafter (AIU-OCN-05). Check the draft below against subscriber data protection, tariff rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OCN-024 Explain a result

```
Role: you assist the Master Data Architect at OmniConnect. Use case: Field Definition Drafter (AIU-OCN-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OCN-025 Escalate

```
Role: you assist the Master Data Architect at OmniConnect. Use case: Field Definition Drafter (AIU-OCN-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

## AIU-OCN-06 Cleansing Proposal Drafter (Draft)

Owner: Data Quality Analyst (OCN-R05). Drafts a cleansing plan from profiling results.

### PR-OCN-026 Explain

```
Role: you assist the Data Quality Analyst at OmniConnect. Use case: Cleansing Proposal Drafter (AIU-OCN-06). Explain in plain words what this use case does for billing, collections and care, and list what it must never do.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OCN-027 Draft

```
Role: you assist the Data Quality Analyst at OmniConnect. Use case: Cleansing Proposal Drafter (AIU-OCN-06). Using only the approved inputs below, draft the output for order-to-activate for subscribers for subscriber and customer data. Mark anything you are unsure of.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OCN-028 Check

```
Role: you assist the Data Quality Analyst at OmniConnect. Use case: Cleansing Proposal Drafter (AIU-OCN-06). Check the draft below against subscriber data protection, tariff rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OCN-029 Explain a result

```
Role: you assist the Data Quality Analyst at OmniConnect. Use case: Cleansing Proposal Drafter (AIU-OCN-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OCN-030 Escalate

```
Role: you assist the Data Quality Analyst at OmniConnect. Use case: Cleansing Proposal Drafter (AIU-OCN-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

## AIU-OCN-07 Distribution Failure Watcher (Monitor)

Owner: Integration Architect (OCN-R06). Finds records that did not reach a system.

### PR-OCN-031 Explain

```
Role: you assist the Integration Architect at OmniConnect. Use case: Distribution Failure Watcher (AIU-OCN-07). Explain in plain words what this use case does for network build and operations, and list what it must never do.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OCN-032 Draft

```
Role: you assist the Integration Architect at OmniConnect. Use case: Distribution Failure Watcher (AIU-OCN-07). Using only the approved inputs below, draft the output for billing, collections and care for network asset data. Mark anything you are unsure of.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OCN-033 Check

```
Role: you assist the Integration Architect at OmniConnect. Use case: Distribution Failure Watcher (AIU-OCN-07). Check the draft below against subscriber data protection, tariff rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OCN-034 Explain a result

```
Role: you assist the Integration Architect at OmniConnect. Use case: Distribution Failure Watcher (AIU-OCN-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OCN-035 Escalate

```
Role: you assist the Integration Architect at OmniConnect. Use case: Distribution Failure Watcher (AIU-OCN-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

## AIU-OCN-08 Migration Reconciler (Monitor)

Owner: Data Migration Lead (OCN-R07). Compares counts and values after a load.

### PR-OCN-036 Explain

```
Role: you assist the Data Migration Lead at OmniConnect. Use case: Migration Reconciler (AIU-OCN-08). Explain in plain words what this use case does for order-to-activate for subscribers, and list what it must never do.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OCN-037 Draft

```
Role: you assist the Data Migration Lead at OmniConnect. Use case: Migration Reconciler (AIU-OCN-08). Using only the approved inputs below, draft the output for network build and operations for product and tariff data. Mark anything you are unsure of.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OCN-038 Check

```
Role: you assist the Data Migration Lead at OmniConnect. Use case: Migration Reconciler (AIU-OCN-08). Check the draft below against subscriber data protection, tariff rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OCN-039 Explain a result

```
Role: you assist the Data Migration Lead at OmniConnect. Use case: Migration Reconciler (AIU-OCN-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OCN-040 Escalate

```
Role: you assist the Data Migration Lead at OmniConnect. Use case: Migration Reconciler (AIU-OCN-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

## AIU-OCN-09 Quality Drop Explainer (Draft)

Owner: AI Data Narrative Steward (OCN-A03). Explains in plain words why a score fell.

### PR-OCN-041 Explain

```
Role: you assist the AI Data Narrative Steward at OmniConnect. Use case: Quality Drop Explainer (AIU-OCN-09). Explain in plain words what this use case does for billing, collections and care, and list what it must never do.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OCN-042 Draft

```
Role: you assist the AI Data Narrative Steward at OmniConnect. Use case: Quality Drop Explainer (AIU-OCN-09). Using only the approved inputs below, draft the output for order-to-activate for subscribers for subscriber and customer data. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OCN-043 Check

```
Role: you assist the AI Data Narrative Steward at OmniConnect. Use case: Quality Drop Explainer (AIU-OCN-09). Check the draft below against subscriber data protection, tariff rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OCN-044 Explain a result

```
Role: you assist the AI Data Narrative Steward at OmniConnect. Use case: Quality Drop Explainer (AIU-OCN-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OCN-045 Escalate

```
Role: you assist the AI Data Narrative Steward at OmniConnect. Use case: Quality Drop Explainer (AIU-OCN-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

## AIU-OCN-10 Local Edit Detector (Monitor)

Owner: Data Steward (OCN-R03). Finds master data changed directly in a receiving system.

### PR-OCN-046 Explain

```
Role: you assist the Data Steward at OmniConnect. Use case: Local Edit Detector (AIU-OCN-10). Explain in plain words what this use case does for network build and operations, and list what it must never do.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OCN-047 Draft

```
Role: you assist the Data Steward at OmniConnect. Use case: Local Edit Detector (AIU-OCN-10). Using only the approved inputs below, draft the output for billing, collections and care for network asset data. Mark anything you are unsure of.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OCN-048 Check

```
Role: you assist the Data Steward at OmniConnect. Use case: Local Edit Detector (AIU-OCN-10). Check the draft below against subscriber data protection, tariff rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OCN-049 Explain a result

```
Role: you assist the Data Steward at OmniConnect. Use case: Local Edit Detector (AIU-OCN-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OCN-050 Escalate

```
Role: you assist the Data Steward at OmniConnect. Use case: Local Edit Detector (AIU-OCN-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

## AIU-OCN-11 Sensitive Field Watcher (Monitor)

Owner: Data Controls Analyst (OCN-R09). Finds sensitive fields seen by people without need.

### PR-OCN-051 Explain

```
Role: you assist the Data Controls Analyst at OmniConnect. Use case: Sensitive Field Watcher (AIU-OCN-11). Explain in plain words what this use case does for order-to-activate for subscribers, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OCN-052 Draft

```
Role: you assist the Data Controls Analyst at OmniConnect. Use case: Sensitive Field Watcher (AIU-OCN-11). Using only the approved inputs below, draft the output for network build and operations for product and tariff data. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OCN-053 Check

```
Role: you assist the Data Controls Analyst at OmniConnect. Use case: Sensitive Field Watcher (AIU-OCN-11). Check the draft below against subscriber data protection, tariff rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OCN-054 Explain a result

```
Role: you assist the Data Controls Analyst at OmniConnect. Use case: Sensitive Field Watcher (AIU-OCN-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OCN-055 Escalate

```
Role: you assist the Data Controls Analyst at OmniConnect. Use case: Sensitive Field Watcher (AIU-OCN-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

## AIU-OCN-12 Matching Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OCN-A04). Checks whether matching works worse for names from some regions.

### PR-OCN-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Matching Fairness Auditor (AIU-OCN-12). Explain in plain words what this use case does for billing, collections and care, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCN-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Matching Fairness Auditor (AIU-OCN-12). Using only the approved inputs below, draft the output for order-to-activate for subscribers for subscriber and customer data. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCN-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Matching Fairness Auditor (AIU-OCN-12). Check the draft below against subscriber data protection, tariff rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCN-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Matching Fairness Auditor (AIU-OCN-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCN-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniConnect. Use case: Matching Fairness Auditor (AIU-OCN-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
