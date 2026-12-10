# OmniCapital AI prompt library (BTM06)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OCF-01 Duplicate Suggester (Recommend)

Owner: AI Matching Reviewer (OCF-A02). Suggests likely duplicate records with a score.

### PR-OCF-001 Explain

```
Role: you assist the AI Matching Reviewer at OmniCapital. Use case: Duplicate Suggester (AIU-OCF-01). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OCF-002 Draft

```
Role: you assist the AI Matching Reviewer at OmniCapital. Use case: Duplicate Suggester (AIU-OCF-01). Using only the approved inputs below, draft the output for financial close and regulatory reporting for chart of accounts data. Mark anything you are unsure of.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OCF-003 Check

```
Role: you assist the AI Matching Reviewer at OmniCapital. Use case: Duplicate Suggester (AIU-OCF-01). Check the draft below against know-your-customer rules, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OCF-004 Explain a result

```
Role: you assist the AI Matching Reviewer at OmniCapital. Use case: Duplicate Suggester (AIU-OCF-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OCF-005 Escalate

```
Role: you assist the AI Matching Reviewer at OmniCapital. Use case: Duplicate Suggester (AIU-OCF-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

## AIU-OCF-02 Rule Suggester (Recommend)

Owner: AI Data Quality Assistant Owner (OCF-A01). Suggests quality rules from data patterns.

### PR-OCF-006 Explain

```
Role: you assist the AI Data Quality Assistant Owner at OmniCapital. Use case: Rule Suggester (AIU-OCF-02). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OCF-007 Draft

```
Role: you assist the AI Data Quality Assistant Owner at OmniCapital. Use case: Rule Suggester (AIU-OCF-02). Using only the approved inputs below, draft the output for lending and servicing operations for supplier data. Mark anything you are unsure of.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OCF-008 Check

```
Role: you assist the AI Data Quality Assistant Owner at OmniCapital. Use case: Rule Suggester (AIU-OCF-02). Check the draft below against know-your-customer rules, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OCF-009 Explain a result

```
Role: you assist the AI Data Quality Assistant Owner at OmniCapital. Use case: Rule Suggester (AIU-OCF-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OCF-010 Escalate

```
Role: you assist the AI Data Quality Assistant Owner at OmniCapital. Use case: Rule Suggester (AIU-OCF-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

## AIU-OCF-03 Request Pre-Checker (Monitor)

Owner: Data Steward (OCF-R03). Checks a change request for missing or wrong values.

### PR-OCF-011 Explain

```
Role: you assist the Data Steward at OmniCapital. Use case: Request Pre-Checker (AIU-OCF-03). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OCF-012 Draft

```
Role: you assist the Data Steward at OmniCapital. Use case: Request Pre-Checker (AIU-OCF-03). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for customer and counterparty data. Mark anything you are unsure of.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OCF-013 Check

```
Role: you assist the Data Steward at OmniCapital. Use case: Request Pre-Checker (AIU-OCF-03). Check the draft below against know-your-customer rules, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OCF-014 Explain a result

```
Role: you assist the Data Steward at OmniCapital. Use case: Request Pre-Checker (AIU-OCF-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OCF-015 Escalate

```
Role: you assist the Data Steward at OmniCapital. Use case: Request Pre-Checker (AIU-OCF-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

## AIU-OCF-04 Address Validator (Monitor)

Owner: Data Steward (OCF-R03). Checks addresses against reference data.

### PR-OCF-016 Explain

```
Role: you assist the Data Steward at OmniCapital. Use case: Address Validator (AIU-OCF-04). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OCF-017 Draft

```
Role: you assist the Data Steward at OmniCapital. Use case: Address Validator (AIU-OCF-04). Using only the approved inputs below, draft the output for financial close and regulatory reporting for chart of accounts data. Mark anything you are unsure of.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OCF-018 Check

```
Role: you assist the Data Steward at OmniCapital. Use case: Address Validator (AIU-OCF-04). Check the draft below against know-your-customer rules, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OCF-019 Explain a result

```
Role: you assist the Data Steward at OmniCapital. Use case: Address Validator (AIU-OCF-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OCF-020 Escalate

```
Role: you assist the Data Steward at OmniCapital. Use case: Address Validator (AIU-OCF-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

## AIU-OCF-05 Field Definition Drafter (Draft)

Owner: Master Data Architect (OCF-R04). Drafts plain-language field definitions.

### PR-OCF-021 Explain

```
Role: you assist the Master Data Architect at OmniCapital. Use case: Field Definition Drafter (AIU-OCF-05). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OCF-022 Draft

```
Role: you assist the Master Data Architect at OmniCapital. Use case: Field Definition Drafter (AIU-OCF-05). Using only the approved inputs below, draft the output for lending and servicing operations for supplier data. Mark anything you are unsure of.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OCF-023 Check

```
Role: you assist the Master Data Architect at OmniCapital. Use case: Field Definition Drafter (AIU-OCF-05). Check the draft below against know-your-customer rules, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OCF-024 Explain a result

```
Role: you assist the Master Data Architect at OmniCapital. Use case: Field Definition Drafter (AIU-OCF-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OCF-025 Escalate

```
Role: you assist the Master Data Architect at OmniCapital. Use case: Field Definition Drafter (AIU-OCF-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

## AIU-OCF-06 Cleansing Proposal Drafter (Draft)

Owner: Data Quality Analyst (OCF-R05). Drafts a cleansing plan from profiling results.

### PR-OCF-026 Explain

```
Role: you assist the Data Quality Analyst at OmniCapital. Use case: Cleansing Proposal Drafter (AIU-OCF-06). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OCF-027 Draft

```
Role: you assist the Data Quality Analyst at OmniCapital. Use case: Cleansing Proposal Drafter (AIU-OCF-06). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for customer and counterparty data. Mark anything you are unsure of.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OCF-028 Check

```
Role: you assist the Data Quality Analyst at OmniCapital. Use case: Cleansing Proposal Drafter (AIU-OCF-06). Check the draft below against know-your-customer rules, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OCF-029 Explain a result

```
Role: you assist the Data Quality Analyst at OmniCapital. Use case: Cleansing Proposal Drafter (AIU-OCF-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OCF-030 Escalate

```
Role: you assist the Data Quality Analyst at OmniCapital. Use case: Cleansing Proposal Drafter (AIU-OCF-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

## AIU-OCF-07 Distribution Failure Watcher (Monitor)

Owner: Integration Architect (OCF-R06). Finds records that did not reach a system.

### PR-OCF-031 Explain

```
Role: you assist the Integration Architect at OmniCapital. Use case: Distribution Failure Watcher (AIU-OCF-07). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OCF-032 Draft

```
Role: you assist the Integration Architect at OmniCapital. Use case: Distribution Failure Watcher (AIU-OCF-07). Using only the approved inputs below, draft the output for financial close and regulatory reporting for chart of accounts data. Mark anything you are unsure of.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OCF-033 Check

```
Role: you assist the Integration Architect at OmniCapital. Use case: Distribution Failure Watcher (AIU-OCF-07). Check the draft below against know-your-customer rules, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OCF-034 Explain a result

```
Role: you assist the Integration Architect at OmniCapital. Use case: Distribution Failure Watcher (AIU-OCF-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OCF-035 Escalate

```
Role: you assist the Integration Architect at OmniCapital. Use case: Distribution Failure Watcher (AIU-OCF-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

## AIU-OCF-08 Migration Reconciler (Monitor)

Owner: Data Migration Lead (OCF-R07). Compares counts and values after a load.

### PR-OCF-036 Explain

```
Role: you assist the Data Migration Lead at OmniCapital. Use case: Migration Reconciler (AIU-OCF-08). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OCF-037 Draft

```
Role: you assist the Data Migration Lead at OmniCapital. Use case: Migration Reconciler (AIU-OCF-08). Using only the approved inputs below, draft the output for lending and servicing operations for supplier data. Mark anything you are unsure of.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OCF-038 Check

```
Role: you assist the Data Migration Lead at OmniCapital. Use case: Migration Reconciler (AIU-OCF-08). Check the draft below against know-your-customer rules, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OCF-039 Explain a result

```
Role: you assist the Data Migration Lead at OmniCapital. Use case: Migration Reconciler (AIU-OCF-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OCF-040 Escalate

```
Role: you assist the Data Migration Lead at OmniCapital. Use case: Migration Reconciler (AIU-OCF-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

## AIU-OCF-09 Quality Drop Explainer (Draft)

Owner: AI Data Narrative Steward (OCF-A03). Explains in plain words why a score fell.

### PR-OCF-041 Explain

```
Role: you assist the AI Data Narrative Steward at OmniCapital. Use case: Quality Drop Explainer (AIU-OCF-09). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OCF-042 Draft

```
Role: you assist the AI Data Narrative Steward at OmniCapital. Use case: Quality Drop Explainer (AIU-OCF-09). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for customer and counterparty data. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OCF-043 Check

```
Role: you assist the AI Data Narrative Steward at OmniCapital. Use case: Quality Drop Explainer (AIU-OCF-09). Check the draft below against know-your-customer rules, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OCF-044 Explain a result

```
Role: you assist the AI Data Narrative Steward at OmniCapital. Use case: Quality Drop Explainer (AIU-OCF-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OCF-045 Escalate

```
Role: you assist the AI Data Narrative Steward at OmniCapital. Use case: Quality Drop Explainer (AIU-OCF-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

## AIU-OCF-10 Local Edit Detector (Monitor)

Owner: Data Steward (OCF-R03). Finds master data changed directly in a receiving system.

### PR-OCF-046 Explain

```
Role: you assist the Data Steward at OmniCapital. Use case: Local Edit Detector (AIU-OCF-10). Explain in plain words what this use case does for lending and servicing operations, and list what it must never do.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OCF-047 Draft

```
Role: you assist the Data Steward at OmniCapital. Use case: Local Edit Detector (AIU-OCF-10). Using only the approved inputs below, draft the output for financial close and regulatory reporting for chart of accounts data. Mark anything you are unsure of.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OCF-048 Check

```
Role: you assist the Data Steward at OmniCapital. Use case: Local Edit Detector (AIU-OCF-10). Check the draft below against know-your-customer rules, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OCF-049 Explain a result

```
Role: you assist the Data Steward at OmniCapital. Use case: Local Edit Detector (AIU-OCF-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OCF-050 Escalate

```
Role: you assist the Data Steward at OmniCapital. Use case: Local Edit Detector (AIU-OCF-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

## AIU-OCF-11 Sensitive Field Watcher (Monitor)

Owner: Data Controls Analyst (OCF-R09). Finds sensitive fields seen by people without need.

### PR-OCF-051 Explain

```
Role: you assist the Data Controls Analyst at OmniCapital. Use case: Sensitive Field Watcher (AIU-OCF-11). Explain in plain words what this use case does for customer onboarding and know-your-customer, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OCF-052 Draft

```
Role: you assist the Data Controls Analyst at OmniCapital. Use case: Sensitive Field Watcher (AIU-OCF-11). Using only the approved inputs below, draft the output for lending and servicing operations for supplier data. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OCF-053 Check

```
Role: you assist the Data Controls Analyst at OmniCapital. Use case: Sensitive Field Watcher (AIU-OCF-11). Check the draft below against know-your-customer rules, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OCF-054 Explain a result

```
Role: you assist the Data Controls Analyst at OmniCapital. Use case: Sensitive Field Watcher (AIU-OCF-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OCF-055 Escalate

```
Role: you assist the Data Controls Analyst at OmniCapital. Use case: Sensitive Field Watcher (AIU-OCF-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

## AIU-OCF-12 Matching Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OCF-A04). Checks whether matching works worse for names from some regions.

### PR-OCF-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Matching Fairness Auditor (AIU-OCF-12). Explain in plain words what this use case does for financial close and regulatory reporting, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Matching Fairness Auditor (AIU-OCF-12). Using only the approved inputs below, draft the output for customer onboarding and know-your-customer for customer and counterparty data. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Matching Fairness Auditor (AIU-OCF-12). Check the draft below against know-your-customer rules, regulator reporting and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Matching Fairness Auditor (AIU-OCF-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OCF-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniCapital. Use case: Matching Fairness Auditor (AIU-OCF-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
