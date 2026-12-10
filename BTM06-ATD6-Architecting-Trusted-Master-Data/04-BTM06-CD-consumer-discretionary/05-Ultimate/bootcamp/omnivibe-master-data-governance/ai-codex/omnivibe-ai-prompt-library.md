# OmniVibe AI prompt library (BTM06)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OVC-01 Duplicate Suggester (Recommend)

Owner: AI Matching Reviewer (OVC-A02). Suggests likely duplicate records with a score.

### PR-OVC-001 Explain

```
Role: you assist the AI Matching Reviewer at OmniVibe. Use case: Duplicate Suggester (AIU-OVC-01). Explain in plain words what this use case does for omnichannel order-to-cash, and list what it must never do.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OVC-002 Draft

```
Role: you assist the AI Matching Reviewer at OmniVibe. Use case: Duplicate Suggester (AIU-OVC-01). Using only the approved inputs below, draft the output for store operations and returns for store and location data. Mark anything you are unsure of.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OVC-003 Check

```
Role: you assist the AI Matching Reviewer at OmniVibe. Use case: Duplicate Suggester (AIU-OVC-01). Check the draft below against consumer privacy, product labelling and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OVC-004 Explain a result

```
Role: you assist the AI Matching Reviewer at OmniVibe. Use case: Duplicate Suggester (AIU-OVC-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OVC-005 Escalate

```
Role: you assist the AI Matching Reviewer at OmniVibe. Use case: Duplicate Suggester (AIU-OVC-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

## AIU-OVC-02 Rule Suggester (Recommend)

Owner: AI Data Quality Assistant Owner (OVC-A01). Suggests quality rules from data patterns.

### PR-OVC-006 Explain

```
Role: you assist the AI Data Quality Assistant Owner at OmniVibe. Use case: Rule Suggester (AIU-OVC-02). Explain in plain words what this use case does for merchandise planning and buying, and list what it must never do.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OVC-007 Draft

```
Role: you assist the AI Data Quality Assistant Owner at OmniVibe. Use case: Rule Suggester (AIU-OVC-02). Using only the approved inputs below, draft the output for omnichannel order-to-cash for customer data. Mark anything you are unsure of.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OVC-008 Check

```
Role: you assist the AI Data Quality Assistant Owner at OmniVibe. Use case: Rule Suggester (AIU-OVC-02). Check the draft below against consumer privacy, product labelling and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OVC-009 Explain a result

```
Role: you assist the AI Data Quality Assistant Owner at OmniVibe. Use case: Rule Suggester (AIU-OVC-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OVC-010 Escalate

```
Role: you assist the AI Data Quality Assistant Owner at OmniVibe. Use case: Rule Suggester (AIU-OVC-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

## AIU-OVC-03 Request Pre-Checker (Monitor)

Owner: Data Steward (OVC-R03). Checks a change request for missing or wrong values.

### PR-OVC-011 Explain

```
Role: you assist the Data Steward at OmniVibe. Use case: Request Pre-Checker (AIU-OVC-03). Explain in plain words what this use case does for store operations and returns, and list what it must never do.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OVC-012 Draft

```
Role: you assist the Data Steward at OmniVibe. Use case: Request Pre-Checker (AIU-OVC-03). Using only the approved inputs below, draft the output for merchandise planning and buying for article and product data. Mark anything you are unsure of.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OVC-013 Check

```
Role: you assist the Data Steward at OmniVibe. Use case: Request Pre-Checker (AIU-OVC-03). Check the draft below against consumer privacy, product labelling and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OVC-014 Explain a result

```
Role: you assist the Data Steward at OmniVibe. Use case: Request Pre-Checker (AIU-OVC-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OVC-015 Escalate

```
Role: you assist the Data Steward at OmniVibe. Use case: Request Pre-Checker (AIU-OVC-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

## AIU-OVC-04 Address Validator (Monitor)

Owner: Data Steward (OVC-R03). Checks addresses against reference data.

### PR-OVC-016 Explain

```
Role: you assist the Data Steward at OmniVibe. Use case: Address Validator (AIU-OVC-04). Explain in plain words what this use case does for omnichannel order-to-cash, and list what it must never do.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OVC-017 Draft

```
Role: you assist the Data Steward at OmniVibe. Use case: Address Validator (AIU-OVC-04). Using only the approved inputs below, draft the output for store operations and returns for store and location data. Mark anything you are unsure of.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OVC-018 Check

```
Role: you assist the Data Steward at OmniVibe. Use case: Address Validator (AIU-OVC-04). Check the draft below against consumer privacy, product labelling and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OVC-019 Explain a result

```
Role: you assist the Data Steward at OmniVibe. Use case: Address Validator (AIU-OVC-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OVC-020 Escalate

```
Role: you assist the Data Steward at OmniVibe. Use case: Address Validator (AIU-OVC-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

## AIU-OVC-05 Field Definition Drafter (Draft)

Owner: Master Data Architect (OVC-R04). Drafts plain-language field definitions.

### PR-OVC-021 Explain

```
Role: you assist the Master Data Architect at OmniVibe. Use case: Field Definition Drafter (AIU-OVC-05). Explain in plain words what this use case does for merchandise planning and buying, and list what it must never do.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OVC-022 Draft

```
Role: you assist the Master Data Architect at OmniVibe. Use case: Field Definition Drafter (AIU-OVC-05). Using only the approved inputs below, draft the output for omnichannel order-to-cash for customer data. Mark anything you are unsure of.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OVC-023 Check

```
Role: you assist the Master Data Architect at OmniVibe. Use case: Field Definition Drafter (AIU-OVC-05). Check the draft below against consumer privacy, product labelling and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OVC-024 Explain a result

```
Role: you assist the Master Data Architect at OmniVibe. Use case: Field Definition Drafter (AIU-OVC-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OVC-025 Escalate

```
Role: you assist the Master Data Architect at OmniVibe. Use case: Field Definition Drafter (AIU-OVC-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

## AIU-OVC-06 Cleansing Proposal Drafter (Draft)

Owner: Data Quality Analyst (OVC-R05). Drafts a cleansing plan from profiling results.

### PR-OVC-026 Explain

```
Role: you assist the Data Quality Analyst at OmniVibe. Use case: Cleansing Proposal Drafter (AIU-OVC-06). Explain in plain words what this use case does for store operations and returns, and list what it must never do.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OVC-027 Draft

```
Role: you assist the Data Quality Analyst at OmniVibe. Use case: Cleansing Proposal Drafter (AIU-OVC-06). Using only the approved inputs below, draft the output for merchandise planning and buying for article and product data. Mark anything you are unsure of.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OVC-028 Check

```
Role: you assist the Data Quality Analyst at OmniVibe. Use case: Cleansing Proposal Drafter (AIU-OVC-06). Check the draft below against consumer privacy, product labelling and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OVC-029 Explain a result

```
Role: you assist the Data Quality Analyst at OmniVibe. Use case: Cleansing Proposal Drafter (AIU-OVC-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OVC-030 Escalate

```
Role: you assist the Data Quality Analyst at OmniVibe. Use case: Cleansing Proposal Drafter (AIU-OVC-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

## AIU-OVC-07 Distribution Failure Watcher (Monitor)

Owner: Integration Architect (OVC-R06). Finds records that did not reach a system.

### PR-OVC-031 Explain

```
Role: you assist the Integration Architect at OmniVibe. Use case: Distribution Failure Watcher (AIU-OVC-07). Explain in plain words what this use case does for omnichannel order-to-cash, and list what it must never do.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OVC-032 Draft

```
Role: you assist the Integration Architect at OmniVibe. Use case: Distribution Failure Watcher (AIU-OVC-07). Using only the approved inputs below, draft the output for store operations and returns for store and location data. Mark anything you are unsure of.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OVC-033 Check

```
Role: you assist the Integration Architect at OmniVibe. Use case: Distribution Failure Watcher (AIU-OVC-07). Check the draft below against consumer privacy, product labelling and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OVC-034 Explain a result

```
Role: you assist the Integration Architect at OmniVibe. Use case: Distribution Failure Watcher (AIU-OVC-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OVC-035 Escalate

```
Role: you assist the Integration Architect at OmniVibe. Use case: Distribution Failure Watcher (AIU-OVC-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

## AIU-OVC-08 Migration Reconciler (Monitor)

Owner: Data Migration Lead (OVC-R07). Compares counts and values after a load.

### PR-OVC-036 Explain

```
Role: you assist the Data Migration Lead at OmniVibe. Use case: Migration Reconciler (AIU-OVC-08). Explain in plain words what this use case does for merchandise planning and buying, and list what it must never do.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OVC-037 Draft

```
Role: you assist the Data Migration Lead at OmniVibe. Use case: Migration Reconciler (AIU-OVC-08). Using only the approved inputs below, draft the output for omnichannel order-to-cash for customer data. Mark anything you are unsure of.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OVC-038 Check

```
Role: you assist the Data Migration Lead at OmniVibe. Use case: Migration Reconciler (AIU-OVC-08). Check the draft below against consumer privacy, product labelling and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OVC-039 Explain a result

```
Role: you assist the Data Migration Lead at OmniVibe. Use case: Migration Reconciler (AIU-OVC-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OVC-040 Escalate

```
Role: you assist the Data Migration Lead at OmniVibe. Use case: Migration Reconciler (AIU-OVC-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

## AIU-OVC-09 Quality Drop Explainer (Draft)

Owner: AI Data Narrative Steward (OVC-A03). Explains in plain words why a score fell.

### PR-OVC-041 Explain

```
Role: you assist the AI Data Narrative Steward at OmniVibe. Use case: Quality Drop Explainer (AIU-OVC-09). Explain in plain words what this use case does for store operations and returns, and list what it must never do.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OVC-042 Draft

```
Role: you assist the AI Data Narrative Steward at OmniVibe. Use case: Quality Drop Explainer (AIU-OVC-09). Using only the approved inputs below, draft the output for merchandise planning and buying for article and product data. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OVC-043 Check

```
Role: you assist the AI Data Narrative Steward at OmniVibe. Use case: Quality Drop Explainer (AIU-OVC-09). Check the draft below against consumer privacy, product labelling and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OVC-044 Explain a result

```
Role: you assist the AI Data Narrative Steward at OmniVibe. Use case: Quality Drop Explainer (AIU-OVC-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OVC-045 Escalate

```
Role: you assist the AI Data Narrative Steward at OmniVibe. Use case: Quality Drop Explainer (AIU-OVC-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

## AIU-OVC-10 Local Edit Detector (Monitor)

Owner: Data Steward (OVC-R03). Finds master data changed directly in a receiving system.

### PR-OVC-046 Explain

```
Role: you assist the Data Steward at OmniVibe. Use case: Local Edit Detector (AIU-OVC-10). Explain in plain words what this use case does for omnichannel order-to-cash, and list what it must never do.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OVC-047 Draft

```
Role: you assist the Data Steward at OmniVibe. Use case: Local Edit Detector (AIU-OVC-10). Using only the approved inputs below, draft the output for store operations and returns for store and location data. Mark anything you are unsure of.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OVC-048 Check

```
Role: you assist the Data Steward at OmniVibe. Use case: Local Edit Detector (AIU-OVC-10). Check the draft below against consumer privacy, product labelling and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OVC-049 Explain a result

```
Role: you assist the Data Steward at OmniVibe. Use case: Local Edit Detector (AIU-OVC-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OVC-050 Escalate

```
Role: you assist the Data Steward at OmniVibe. Use case: Local Edit Detector (AIU-OVC-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

## AIU-OVC-11 Sensitive Field Watcher (Monitor)

Owner: Data Controls Analyst (OVC-R09). Finds sensitive fields seen by people without need.

### PR-OVC-051 Explain

```
Role: you assist the Data Controls Analyst at OmniVibe. Use case: Sensitive Field Watcher (AIU-OVC-11). Explain in plain words what this use case does for merchandise planning and buying, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OVC-052 Draft

```
Role: you assist the Data Controls Analyst at OmniVibe. Use case: Sensitive Field Watcher (AIU-OVC-11). Using only the approved inputs below, draft the output for omnichannel order-to-cash for customer data. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OVC-053 Check

```
Role: you assist the Data Controls Analyst at OmniVibe. Use case: Sensitive Field Watcher (AIU-OVC-11). Check the draft below against consumer privacy, product labelling and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OVC-054 Explain a result

```
Role: you assist the Data Controls Analyst at OmniVibe. Use case: Sensitive Field Watcher (AIU-OVC-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OVC-055 Escalate

```
Role: you assist the Data Controls Analyst at OmniVibe. Use case: Sensitive Field Watcher (AIU-OVC-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

## AIU-OVC-12 Matching Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OVC-A04). Checks whether matching works worse for names from some regions.

### PR-OVC-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Matching Fairness Auditor (AIU-OVC-12). Explain in plain words what this use case does for store operations and returns, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVC-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Matching Fairness Auditor (AIU-OVC-12). Using only the approved inputs below, draft the output for merchandise planning and buying for article and product data. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVC-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Matching Fairness Auditor (AIU-OVC-12). Check the draft below against consumer privacy, product labelling and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVC-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Matching Fairness Auditor (AIU-OVC-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVC-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVibe. Use case: Matching Fairness Auditor (AIU-OVC-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
