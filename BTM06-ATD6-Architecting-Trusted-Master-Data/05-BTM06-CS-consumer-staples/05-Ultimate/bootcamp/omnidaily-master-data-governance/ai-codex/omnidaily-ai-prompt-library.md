# OmniDaily AI prompt library (BTM06)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-ODG-01 Duplicate Suggester (Recommend)

Owner: AI Matching Reviewer (ODG-A02). Suggests likely duplicate records with a score.

### PR-ODG-001 Explain

```
Role: you assist the AI Matching Reviewer at OmniDaily. Use case: Duplicate Suggester (AIU-ODG-01). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-ODG-002 Draft

```
Role: you assist the AI Matching Reviewer at OmniDaily. Use case: Duplicate Suggester (AIU-ODG-01). Using only the approved inputs below, draft the output for quality, recall and food safety for supplier data. Mark anything you are unsure of.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-ODG-003 Check

```
Role: you assist the AI Matching Reviewer at OmniDaily. Use case: Duplicate Suggester (AIU-ODG-01). Check the draft below against food labelling, allergen data and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-ODG-004 Explain a result

```
Role: you assist the AI Matching Reviewer at OmniDaily. Use case: Duplicate Suggester (AIU-ODG-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-ODG-005 Escalate

```
Role: you assist the AI Matching Reviewer at OmniDaily. Use case: Duplicate Suggester (AIU-ODG-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

## AIU-ODG-02 Rule Suggester (Recommend)

Owner: AI Data Quality Assistant Owner (ODG-A01). Suggests quality rules from data patterns.

### PR-ODG-006 Explain

```
Role: you assist the AI Data Quality Assistant Owner at OmniDaily. Use case: Rule Suggester (AIU-ODG-02). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-ODG-007 Draft

```
Role: you assist the AI Data Quality Assistant Owner at OmniDaily. Use case: Rule Suggester (AIU-ODG-02). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for customer and retailer data. Mark anything you are unsure of.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-ODG-008 Check

```
Role: you assist the AI Data Quality Assistant Owner at OmniDaily. Use case: Rule Suggester (AIU-ODG-02). Check the draft below against food labelling, allergen data and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-ODG-009 Explain a result

```
Role: you assist the AI Data Quality Assistant Owner at OmniDaily. Use case: Rule Suggester (AIU-ODG-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-ODG-010 Escalate

```
Role: you assist the AI Data Quality Assistant Owner at OmniDaily. Use case: Rule Suggester (AIU-ODG-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

## AIU-ODG-03 Request Pre-Checker (Monitor)

Owner: Data Steward (ODG-R03). Checks a change request for missing or wrong values.

### PR-ODG-011 Explain

```
Role: you assist the Data Steward at OmniDaily. Use case: Request Pre-Checker (AIU-ODG-03). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-ODG-012 Draft

```
Role: you assist the Data Steward at OmniDaily. Use case: Request Pre-Checker (AIU-ODG-03). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for product and recipe data. Mark anything you are unsure of.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-ODG-013 Check

```
Role: you assist the Data Steward at OmniDaily. Use case: Request Pre-Checker (AIU-ODG-03). Check the draft below against food labelling, allergen data and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-ODG-014 Explain a result

```
Role: you assist the Data Steward at OmniDaily. Use case: Request Pre-Checker (AIU-ODG-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-ODG-015 Escalate

```
Role: you assist the Data Steward at OmniDaily. Use case: Request Pre-Checker (AIU-ODG-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

## AIU-ODG-04 Address Validator (Monitor)

Owner: Data Steward (ODG-R03). Checks addresses against reference data.

### PR-ODG-016 Explain

```
Role: you assist the Data Steward at OmniDaily. Use case: Address Validator (AIU-ODG-04). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-ODG-017 Draft

```
Role: you assist the Data Steward at OmniDaily. Use case: Address Validator (AIU-ODG-04). Using only the approved inputs below, draft the output for quality, recall and food safety for supplier data. Mark anything you are unsure of.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-ODG-018 Check

```
Role: you assist the Data Steward at OmniDaily. Use case: Address Validator (AIU-ODG-04). Check the draft below against food labelling, allergen data and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-ODG-019 Explain a result

```
Role: you assist the Data Steward at OmniDaily. Use case: Address Validator (AIU-ODG-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-ODG-020 Escalate

```
Role: you assist the Data Steward at OmniDaily. Use case: Address Validator (AIU-ODG-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

## AIU-ODG-05 Field Definition Drafter (Draft)

Owner: Master Data Architect (ODG-R04). Drafts plain-language field definitions.

### PR-ODG-021 Explain

```
Role: you assist the Master Data Architect at OmniDaily. Use case: Field Definition Drafter (AIU-ODG-05). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-ODG-022 Draft

```
Role: you assist the Master Data Architect at OmniDaily. Use case: Field Definition Drafter (AIU-ODG-05). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for customer and retailer data. Mark anything you are unsure of.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-ODG-023 Check

```
Role: you assist the Master Data Architect at OmniDaily. Use case: Field Definition Drafter (AIU-ODG-05). Check the draft below against food labelling, allergen data and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-ODG-024 Explain a result

```
Role: you assist the Master Data Architect at OmniDaily. Use case: Field Definition Drafter (AIU-ODG-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-ODG-025 Escalate

```
Role: you assist the Master Data Architect at OmniDaily. Use case: Field Definition Drafter (AIU-ODG-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

## AIU-ODG-06 Cleansing Proposal Drafter (Draft)

Owner: Data Quality Analyst (ODG-R05). Drafts a cleansing plan from profiling results.

### PR-ODG-026 Explain

```
Role: you assist the Data Quality Analyst at OmniDaily. Use case: Cleansing Proposal Drafter (AIU-ODG-06). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-ODG-027 Draft

```
Role: you assist the Data Quality Analyst at OmniDaily. Use case: Cleansing Proposal Drafter (AIU-ODG-06). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for product and recipe data. Mark anything you are unsure of.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-ODG-028 Check

```
Role: you assist the Data Quality Analyst at OmniDaily. Use case: Cleansing Proposal Drafter (AIU-ODG-06). Check the draft below against food labelling, allergen data and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-ODG-029 Explain a result

```
Role: you assist the Data Quality Analyst at OmniDaily. Use case: Cleansing Proposal Drafter (AIU-ODG-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-ODG-030 Escalate

```
Role: you assist the Data Quality Analyst at OmniDaily. Use case: Cleansing Proposal Drafter (AIU-ODG-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

## AIU-ODG-07 Distribution Failure Watcher (Monitor)

Owner: Integration Architect (ODG-R06). Finds records that did not reach a system.

### PR-ODG-031 Explain

```
Role: you assist the Integration Architect at OmniDaily. Use case: Distribution Failure Watcher (AIU-ODG-07). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-ODG-032 Draft

```
Role: you assist the Integration Architect at OmniDaily. Use case: Distribution Failure Watcher (AIU-ODG-07). Using only the approved inputs below, draft the output for quality, recall and food safety for supplier data. Mark anything you are unsure of.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-ODG-033 Check

```
Role: you assist the Integration Architect at OmniDaily. Use case: Distribution Failure Watcher (AIU-ODG-07). Check the draft below against food labelling, allergen data and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-ODG-034 Explain a result

```
Role: you assist the Integration Architect at OmniDaily. Use case: Distribution Failure Watcher (AIU-ODG-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-ODG-035 Escalate

```
Role: you assist the Integration Architect at OmniDaily. Use case: Distribution Failure Watcher (AIU-ODG-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

## AIU-ODG-08 Migration Reconciler (Monitor)

Owner: Data Migration Lead (ODG-R07). Compares counts and values after a load.

### PR-ODG-036 Explain

```
Role: you assist the Data Migration Lead at OmniDaily. Use case: Migration Reconciler (AIU-ODG-08). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-ODG-037 Draft

```
Role: you assist the Data Migration Lead at OmniDaily. Use case: Migration Reconciler (AIU-ODG-08). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for customer and retailer data. Mark anything you are unsure of.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-ODG-038 Check

```
Role: you assist the Data Migration Lead at OmniDaily. Use case: Migration Reconciler (AIU-ODG-08). Check the draft below against food labelling, allergen data and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-ODG-039 Explain a result

```
Role: you assist the Data Migration Lead at OmniDaily. Use case: Migration Reconciler (AIU-ODG-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-ODG-040 Escalate

```
Role: you assist the Data Migration Lead at OmniDaily. Use case: Migration Reconciler (AIU-ODG-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

## AIU-ODG-09 Quality Drop Explainer (Draft)

Owner: AI Data Narrative Steward (ODG-A03). Explains in plain words why a score fell.

### PR-ODG-041 Explain

```
Role: you assist the AI Data Narrative Steward at OmniDaily. Use case: Quality Drop Explainer (AIU-ODG-09). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-ODG-042 Draft

```
Role: you assist the AI Data Narrative Steward at OmniDaily. Use case: Quality Drop Explainer (AIU-ODG-09). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for product and recipe data. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-ODG-043 Check

```
Role: you assist the AI Data Narrative Steward at OmniDaily. Use case: Quality Drop Explainer (AIU-ODG-09). Check the draft below against food labelling, allergen data and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-ODG-044 Explain a result

```
Role: you assist the AI Data Narrative Steward at OmniDaily. Use case: Quality Drop Explainer (AIU-ODG-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-ODG-045 Escalate

```
Role: you assist the AI Data Narrative Steward at OmniDaily. Use case: Quality Drop Explainer (AIU-ODG-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

## AIU-ODG-10 Local Edit Detector (Monitor)

Owner: Data Steward (ODG-R03). Finds master data changed directly in a receiving system.

### PR-ODG-046 Explain

```
Role: you assist the Data Steward at OmniDaily. Use case: Local Edit Detector (AIU-ODG-10). Explain in plain words what this use case does for trade promotion and customer order-to-cash, and list what it must never do.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-ODG-047 Draft

```
Role: you assist the Data Steward at OmniDaily. Use case: Local Edit Detector (AIU-ODG-10). Using only the approved inputs below, draft the output for quality, recall and food safety for supplier data. Mark anything you are unsure of.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-ODG-048 Check

```
Role: you assist the Data Steward at OmniDaily. Use case: Local Edit Detector (AIU-ODG-10). Check the draft below against food labelling, allergen data and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-ODG-049 Explain a result

```
Role: you assist the Data Steward at OmniDaily. Use case: Local Edit Detector (AIU-ODG-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-ODG-050 Escalate

```
Role: you assist the Data Steward at OmniDaily. Use case: Local Edit Detector (AIU-ODG-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

## AIU-ODG-11 Sensitive Field Watcher (Monitor)

Owner: Data Controls Analyst (ODG-R09). Finds sensitive fields seen by people without need.

### PR-ODG-051 Explain

```
Role: you assist the Data Controls Analyst at OmniDaily. Use case: Sensitive Field Watcher (AIU-ODG-11). Explain in plain words what this use case does for plan-to-produce for fast-moving goods, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-ODG-052 Draft

```
Role: you assist the Data Controls Analyst at OmniDaily. Use case: Sensitive Field Watcher (AIU-ODG-11). Using only the approved inputs below, draft the output for trade promotion and customer order-to-cash for customer and retailer data. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-ODG-053 Check

```
Role: you assist the Data Controls Analyst at OmniDaily. Use case: Sensitive Field Watcher (AIU-ODG-11). Check the draft below against food labelling, allergen data and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-ODG-054 Explain a result

```
Role: you assist the Data Controls Analyst at OmniDaily. Use case: Sensitive Field Watcher (AIU-ODG-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-ODG-055 Escalate

```
Role: you assist the Data Controls Analyst at OmniDaily. Use case: Sensitive Field Watcher (AIU-ODG-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

## AIU-ODG-12 Matching Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (ODG-A04). Checks whether matching works worse for names from some regions.

### PR-ODG-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Matching Fairness Auditor (AIU-ODG-12). Explain in plain words what this use case does for quality, recall and food safety, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Matching Fairness Auditor (AIU-ODG-12). Using only the approved inputs below, draft the output for plan-to-produce for fast-moving goods for product and recipe data. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Matching Fairness Auditor (AIU-ODG-12). Check the draft below against food labelling, allergen data and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Matching Fairness Auditor (AIU-ODG-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-ODG-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniDaily. Use case: Matching Fairness Auditor (AIU-ODG-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
