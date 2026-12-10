# OmniForge AI prompt library (BTM06)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OMF-01 Duplicate Suggester (Recommend)

Owner: AI Matching Reviewer (OMF-A02). Suggests likely duplicate records with a score.

### PR-OMF-001 Explain

```
Role: you assist the AI Matching Reviewer at OmniForge. Use case: Duplicate Suggester (AIU-OMF-01). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OMF-002 Draft

```
Role: you assist the AI Matching Reviewer at OmniForge. Use case: Duplicate Suggester (AIU-OMF-01). Using only the approved inputs below, draft the output for plant maintenance and energy use for product grade data. Mark anything you are unsure of.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OMF-003 Check

```
Role: you assist the AI Matching Reviewer at OmniForge. Use case: Duplicate Suggester (AIU-OMF-01). Check the draft below against product quality specifications, dealer contracts and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OMF-004 Explain a result

```
Role: you assist the AI Matching Reviewer at OmniForge. Use case: Duplicate Suggester (AIU-OMF-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OMF-005 Escalate

```
Role: you assist the AI Matching Reviewer at OmniForge. Use case: Duplicate Suggester (AIU-OMF-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

## AIU-OMF-02 Rule Suggester (Recommend)

Owner: AI Data Quality Assistant Owner (OMF-A01). Suggests quality rules from data patterns.

### PR-OMF-006 Explain

```
Role: you assist the AI Data Quality Assistant Owner at OmniForge. Use case: Rule Suggester (AIU-OMF-02). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OMF-007 Draft

```
Role: you assist the AI Data Quality Assistant Owner at OmniForge. Use case: Rule Suggester (AIU-OMF-02). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for plant equipment data. Mark anything you are unsure of.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OMF-008 Check

```
Role: you assist the AI Data Quality Assistant Owner at OmniForge. Use case: Rule Suggester (AIU-OMF-02). Check the draft below against product quality specifications, dealer contracts and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OMF-009 Explain a result

```
Role: you assist the AI Data Quality Assistant Owner at OmniForge. Use case: Rule Suggester (AIU-OMF-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OMF-010 Escalate

```
Role: you assist the AI Data Quality Assistant Owner at OmniForge. Use case: Rule Suggester (AIU-OMF-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

## AIU-OMF-03 Request Pre-Checker (Monitor)

Owner: Data Steward (OMF-R03). Checks a change request for missing or wrong values.

### PR-OMF-011 Explain

```
Role: you assist the Data Steward at OmniForge. Use case: Request Pre-Checker (AIU-OMF-03). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OMF-012 Draft

```
Role: you assist the Data Steward at OmniForge. Use case: Request Pre-Checker (AIU-OMF-03). Using only the approved inputs below, draft the output for quarry-to-kiln production for dealer and customer data. Mark anything you are unsure of.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OMF-013 Check

```
Role: you assist the Data Steward at OmniForge. Use case: Request Pre-Checker (AIU-OMF-03). Check the draft below against product quality specifications, dealer contracts and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OMF-014 Explain a result

```
Role: you assist the Data Steward at OmniForge. Use case: Request Pre-Checker (AIU-OMF-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OMF-015 Escalate

```
Role: you assist the Data Steward at OmniForge. Use case: Request Pre-Checker (AIU-OMF-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

## AIU-OMF-04 Address Validator (Monitor)

Owner: Data Steward (OMF-R03). Checks addresses against reference data.

### PR-OMF-016 Explain

```
Role: you assist the Data Steward at OmniForge. Use case: Address Validator (AIU-OMF-04). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OMF-017 Draft

```
Role: you assist the Data Steward at OmniForge. Use case: Address Validator (AIU-OMF-04). Using only the approved inputs below, draft the output for plant maintenance and energy use for product grade data. Mark anything you are unsure of.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OMF-018 Check

```
Role: you assist the Data Steward at OmniForge. Use case: Address Validator (AIU-OMF-04). Check the draft below against product quality specifications, dealer contracts and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OMF-019 Explain a result

```
Role: you assist the Data Steward at OmniForge. Use case: Address Validator (AIU-OMF-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OMF-020 Escalate

```
Role: you assist the Data Steward at OmniForge. Use case: Address Validator (AIU-OMF-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

## AIU-OMF-05 Field Definition Drafter (Draft)

Owner: Master Data Architect (OMF-R04). Drafts plain-language field definitions.

### PR-OMF-021 Explain

```
Role: you assist the Master Data Architect at OmniForge. Use case: Field Definition Drafter (AIU-OMF-05). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OMF-022 Draft

```
Role: you assist the Master Data Architect at OmniForge. Use case: Field Definition Drafter (AIU-OMF-05). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for plant equipment data. Mark anything you are unsure of.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OMF-023 Check

```
Role: you assist the Master Data Architect at OmniForge. Use case: Field Definition Drafter (AIU-OMF-05). Check the draft below against product quality specifications, dealer contracts and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OMF-024 Explain a result

```
Role: you assist the Master Data Architect at OmniForge. Use case: Field Definition Drafter (AIU-OMF-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OMF-025 Escalate

```
Role: you assist the Master Data Architect at OmniForge. Use case: Field Definition Drafter (AIU-OMF-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

## AIU-OMF-06 Cleansing Proposal Drafter (Draft)

Owner: Data Quality Analyst (OMF-R05). Drafts a cleansing plan from profiling results.

### PR-OMF-026 Explain

```
Role: you assist the Data Quality Analyst at OmniForge. Use case: Cleansing Proposal Drafter (AIU-OMF-06). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OMF-027 Draft

```
Role: you assist the Data Quality Analyst at OmniForge. Use case: Cleansing Proposal Drafter (AIU-OMF-06). Using only the approved inputs below, draft the output for quarry-to-kiln production for dealer and customer data. Mark anything you are unsure of.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OMF-028 Check

```
Role: you assist the Data Quality Analyst at OmniForge. Use case: Cleansing Proposal Drafter (AIU-OMF-06). Check the draft below against product quality specifications, dealer contracts and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OMF-029 Explain a result

```
Role: you assist the Data Quality Analyst at OmniForge. Use case: Cleansing Proposal Drafter (AIU-OMF-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OMF-030 Escalate

```
Role: you assist the Data Quality Analyst at OmniForge. Use case: Cleansing Proposal Drafter (AIU-OMF-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

## AIU-OMF-07 Distribution Failure Watcher (Monitor)

Owner: Integration Architect (OMF-R06). Finds records that did not reach a system.

### PR-OMF-031 Explain

```
Role: you assist the Integration Architect at OmniForge. Use case: Distribution Failure Watcher (AIU-OMF-07). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OMF-032 Draft

```
Role: you assist the Integration Architect at OmniForge. Use case: Distribution Failure Watcher (AIU-OMF-07). Using only the approved inputs below, draft the output for plant maintenance and energy use for product grade data. Mark anything you are unsure of.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OMF-033 Check

```
Role: you assist the Integration Architect at OmniForge. Use case: Distribution Failure Watcher (AIU-OMF-07). Check the draft below against product quality specifications, dealer contracts and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OMF-034 Explain a result

```
Role: you assist the Integration Architect at OmniForge. Use case: Distribution Failure Watcher (AIU-OMF-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OMF-035 Escalate

```
Role: you assist the Integration Architect at OmniForge. Use case: Distribution Failure Watcher (AIU-OMF-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

## AIU-OMF-08 Migration Reconciler (Monitor)

Owner: Data Migration Lead (OMF-R07). Compares counts and values after a load.

### PR-OMF-036 Explain

```
Role: you assist the Data Migration Lead at OmniForge. Use case: Migration Reconciler (AIU-OMF-08). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OMF-037 Draft

```
Role: you assist the Data Migration Lead at OmniForge. Use case: Migration Reconciler (AIU-OMF-08). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for plant equipment data. Mark anything you are unsure of.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OMF-038 Check

```
Role: you assist the Data Migration Lead at OmniForge. Use case: Migration Reconciler (AIU-OMF-08). Check the draft below against product quality specifications, dealer contracts and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OMF-039 Explain a result

```
Role: you assist the Data Migration Lead at OmniForge. Use case: Migration Reconciler (AIU-OMF-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OMF-040 Escalate

```
Role: you assist the Data Migration Lead at OmniForge. Use case: Migration Reconciler (AIU-OMF-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

## AIU-OMF-09 Quality Drop Explainer (Draft)

Owner: AI Data Narrative Steward (OMF-A03). Explains in plain words why a score fell.

### PR-OMF-041 Explain

```
Role: you assist the AI Data Narrative Steward at OmniForge. Use case: Quality Drop Explainer (AIU-OMF-09). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OMF-042 Draft

```
Role: you assist the AI Data Narrative Steward at OmniForge. Use case: Quality Drop Explainer (AIU-OMF-09). Using only the approved inputs below, draft the output for quarry-to-kiln production for dealer and customer data. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OMF-043 Check

```
Role: you assist the AI Data Narrative Steward at OmniForge. Use case: Quality Drop Explainer (AIU-OMF-09). Check the draft below against product quality specifications, dealer contracts and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OMF-044 Explain a result

```
Role: you assist the AI Data Narrative Steward at OmniForge. Use case: Quality Drop Explainer (AIU-OMF-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OMF-045 Escalate

```
Role: you assist the AI Data Narrative Steward at OmniForge. Use case: Quality Drop Explainer (AIU-OMF-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

## AIU-OMF-10 Local Edit Detector (Monitor)

Owner: Data Steward (OMF-R03). Finds master data changed directly in a receiving system.

### PR-OMF-046 Explain

```
Role: you assist the Data Steward at OmniForge. Use case: Local Edit Detector (AIU-OMF-10). Explain in plain words what this use case does for order-to-cash for dealers and projects, and list what it must never do.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OMF-047 Draft

```
Role: you assist the Data Steward at OmniForge. Use case: Local Edit Detector (AIU-OMF-10). Using only the approved inputs below, draft the output for plant maintenance and energy use for product grade data. Mark anything you are unsure of.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OMF-048 Check

```
Role: you assist the Data Steward at OmniForge. Use case: Local Edit Detector (AIU-OMF-10). Check the draft below against product quality specifications, dealer contracts and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OMF-049 Explain a result

```
Role: you assist the Data Steward at OmniForge. Use case: Local Edit Detector (AIU-OMF-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OMF-050 Escalate

```
Role: you assist the Data Steward at OmniForge. Use case: Local Edit Detector (AIU-OMF-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

## AIU-OMF-11 Sensitive Field Watcher (Monitor)

Owner: Data Controls Analyst (OMF-R09). Finds sensitive fields seen by people without need.

### PR-OMF-051 Explain

```
Role: you assist the Data Controls Analyst at OmniForge. Use case: Sensitive Field Watcher (AIU-OMF-11). Explain in plain words what this use case does for quarry-to-kiln production, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OMF-052 Draft

```
Role: you assist the Data Controls Analyst at OmniForge. Use case: Sensitive Field Watcher (AIU-OMF-11). Using only the approved inputs below, draft the output for order-to-cash for dealers and projects for plant equipment data. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OMF-053 Check

```
Role: you assist the Data Controls Analyst at OmniForge. Use case: Sensitive Field Watcher (AIU-OMF-11). Check the draft below against product quality specifications, dealer contracts and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OMF-054 Explain a result

```
Role: you assist the Data Controls Analyst at OmniForge. Use case: Sensitive Field Watcher (AIU-OMF-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OMF-055 Escalate

```
Role: you assist the Data Controls Analyst at OmniForge. Use case: Sensitive Field Watcher (AIU-OMF-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

## AIU-OMF-12 Matching Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OMF-A04). Checks whether matching works worse for names from some regions.

### PR-OMF-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Matching Fairness Auditor (AIU-OMF-12). Explain in plain words what this use case does for plant maintenance and energy use, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Matching Fairness Auditor (AIU-OMF-12). Using only the approved inputs below, draft the output for quarry-to-kiln production for dealer and customer data. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Matching Fairness Auditor (AIU-OMF-12). Check the draft below against product quality specifications, dealer contracts and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Matching Fairness Auditor (AIU-OMF-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OMF-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniForge. Use case: Matching Fairness Auditor (AIU-OMF-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
