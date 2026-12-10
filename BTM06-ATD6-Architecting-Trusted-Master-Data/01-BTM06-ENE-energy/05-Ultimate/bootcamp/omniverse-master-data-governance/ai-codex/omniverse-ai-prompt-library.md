# OmniVerse AI prompt library (BTM06)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OVE-01 Duplicate Suggester (Recommend)

Owner: AI Matching Reviewer (OVE-A02). Suggests likely duplicate records with a score.

### PR-OVE-001 Explain

```
Role: you assist the AI Matching Reviewer at OmniVerse. Use case: Duplicate Suggester (AIU-OVE-01). Explain in plain words what this use case does for refining, supply and trading, and list what it must never do.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OVE-002 Draft

```
Role: you assist the AI Matching Reviewer at OmniVerse. Use case: Duplicate Suggester (AIU-OVE-01). Using only the approved inputs below, draft the output for fuel retail and customer billing for material and product data. Mark anything you are unsure of.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OVE-003 Check

```
Role: you assist the AI Matching Reviewer at OmniVerse. Use case: Duplicate Suggester (AIU-OVE-01). Check the draft below against sanctions screening, joint-venture data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OVE-004 Explain a result

```
Role: you assist the AI Matching Reviewer at OmniVerse. Use case: Duplicate Suggester (AIU-OVE-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

### PR-OVE-005 Escalate

```
Role: you assist the AI Matching Reviewer at OmniVerse. Use case: Duplicate Suggester (AIU-OVE-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: merge records. The steward decides.

Human check: AI Matching Reviewer reviews the output before any use.

## AIU-OVE-02 Rule Suggester (Recommend)

Owner: AI Data Quality Assistant Owner (OVE-A01). Suggests quality rules from data patterns.

### PR-OVE-006 Explain

```
Role: you assist the AI Data Quality Assistant Owner at OmniVerse. Use case: Rule Suggester (AIU-OVE-02). Explain in plain words what this use case does for upstream production and asset maintenance, and list what it must never do.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OVE-007 Draft

```
Role: you assist the AI Data Quality Assistant Owner at OmniVerse. Use case: Rule Suggester (AIU-OVE-02). Using only the approved inputs below, draft the output for refining, supply and trading for equipment and asset data. Mark anything you are unsure of.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OVE-008 Check

```
Role: you assist the AI Data Quality Assistant Owner at OmniVerse. Use case: Rule Suggester (AIU-OVE-02). Check the draft below against sanctions screening, joint-venture data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OVE-009 Explain a result

```
Role: you assist the AI Data Quality Assistant Owner at OmniVerse. Use case: Rule Suggester (AIU-OVE-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

### PR-OVE-010 Escalate

```
Role: you assist the AI Data Quality Assistant Owner at OmniVerse. Use case: Rule Suggester (AIU-OVE-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: activate a rule. The analyst tests first.

Human check: AI Data Quality Assistant Owner reviews the output before any use.

## AIU-OVE-03 Request Pre-Checker (Monitor)

Owner: Data Steward (OVE-R03). Checks a change request for missing or wrong values.

### PR-OVE-011 Explain

```
Role: you assist the Data Steward at OmniVerse. Use case: Request Pre-Checker (AIU-OVE-03). Explain in plain words what this use case does for fuel retail and customer billing, and list what it must never do.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OVE-012 Draft

```
Role: you assist the Data Steward at OmniVerse. Use case: Request Pre-Checker (AIU-OVE-03). Using only the approved inputs below, draft the output for upstream production and asset maintenance for business partner data. Mark anything you are unsure of.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OVE-013 Check

```
Role: you assist the Data Steward at OmniVerse. Use case: Request Pre-Checker (AIU-OVE-03). Check the draft below against sanctions screening, joint-venture data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OVE-014 Explain a result

```
Role: you assist the Data Steward at OmniVerse. Use case: Request Pre-Checker (AIU-OVE-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OVE-015 Escalate

```
Role: you assist the Data Steward at OmniVerse. Use case: Request Pre-Checker (AIU-OVE-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve a request. Flags only.

Human check: Data Steward reviews the output before any use.

## AIU-OVE-04 Address Validator (Monitor)

Owner: Data Steward (OVE-R03). Checks addresses against reference data.

### PR-OVE-016 Explain

```
Role: you assist the Data Steward at OmniVerse. Use case: Address Validator (AIU-OVE-04). Explain in plain words what this use case does for refining, supply and trading, and list what it must never do.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OVE-017 Draft

```
Role: you assist the Data Steward at OmniVerse. Use case: Address Validator (AIU-OVE-04). Using only the approved inputs below, draft the output for fuel retail and customer billing for material and product data. Mark anything you are unsure of.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OVE-018 Check

```
Role: you assist the Data Steward at OmniVerse. Use case: Address Validator (AIU-OVE-04). Check the draft below against sanctions screening, joint-venture data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OVE-019 Explain a result

```
Role: you assist the Data Steward at OmniVerse. Use case: Address Validator (AIU-OVE-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

### PR-OVE-020 Escalate

```
Role: you assist the Data Steward at OmniVerse. Use case: Address Validator (AIU-OVE-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change an address. Flags only.

Human check: Data Steward reviews the output before any use.

## AIU-OVE-05 Field Definition Drafter (Draft)

Owner: Master Data Architect (OVE-R04). Drafts plain-language field definitions.

### PR-OVE-021 Explain

```
Role: you assist the Master Data Architect at OmniVerse. Use case: Field Definition Drafter (AIU-OVE-05). Explain in plain words what this use case does for upstream production and asset maintenance, and list what it must never do.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OVE-022 Draft

```
Role: you assist the Master Data Architect at OmniVerse. Use case: Field Definition Drafter (AIU-OVE-05). Using only the approved inputs below, draft the output for refining, supply and trading for equipment and asset data. Mark anything you are unsure of.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OVE-023 Check

```
Role: you assist the Master Data Architect at OmniVerse. Use case: Field Definition Drafter (AIU-OVE-05). Check the draft below against sanctions screening, joint-venture data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OVE-024 Explain a result

```
Role: you assist the Master Data Architect at OmniVerse. Use case: Field Definition Drafter (AIU-OVE-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

### PR-OVE-025 Escalate

```
Role: you assist the Master Data Architect at OmniVerse. Use case: Field Definition Drafter (AIU-OVE-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a definition. The owner approves.

Human check: Master Data Architect reviews the output before any use.

## AIU-OVE-06 Cleansing Proposal Drafter (Draft)

Owner: Data Quality Analyst (OVE-R05). Drafts a cleansing plan from profiling results.

### PR-OVE-026 Explain

```
Role: you assist the Data Quality Analyst at OmniVerse. Use case: Cleansing Proposal Drafter (AIU-OVE-06). Explain in plain words what this use case does for fuel retail and customer billing, and list what it must never do.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OVE-027 Draft

```
Role: you assist the Data Quality Analyst at OmniVerse. Use case: Cleansing Proposal Drafter (AIU-OVE-06). Using only the approved inputs below, draft the output for upstream production and asset maintenance for business partner data. Mark anything you are unsure of.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OVE-028 Check

```
Role: you assist the Data Quality Analyst at OmniVerse. Use case: Cleansing Proposal Drafter (AIU-OVE-06). Check the draft below against sanctions screening, joint-venture data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OVE-029 Explain a result

```
Role: you assist the Data Quality Analyst at OmniVerse. Use case: Cleansing Proposal Drafter (AIU-OVE-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

### PR-OVE-030 Escalate

```
Role: you assist the Data Quality Analyst at OmniVerse. Use case: Cleansing Proposal Drafter (AIU-OVE-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: run a mass change. The owner approves.

Human check: Data Quality Analyst reviews the output before any use.

## AIU-OVE-07 Distribution Failure Watcher (Monitor)

Owner: Integration Architect (OVE-R06). Finds records that did not reach a system.

### PR-OVE-031 Explain

```
Role: you assist the Integration Architect at OmniVerse. Use case: Distribution Failure Watcher (AIU-OVE-07). Explain in plain words what this use case does for refining, supply and trading, and list what it must never do.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OVE-032 Draft

```
Role: you assist the Integration Architect at OmniVerse. Use case: Distribution Failure Watcher (AIU-OVE-07). Using only the approved inputs below, draft the output for fuel retail and customer billing for material and product data. Mark anything you are unsure of.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OVE-033 Check

```
Role: you assist the Integration Architect at OmniVerse. Use case: Distribution Failure Watcher (AIU-OVE-07). Check the draft below against sanctions screening, joint-venture data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OVE-034 Explain a result

```
Role: you assist the Integration Architect at OmniVerse. Use case: Distribution Failure Watcher (AIU-OVE-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

### PR-OVE-035 Escalate

```
Role: you assist the Integration Architect at OmniVerse. Use case: Distribution Failure Watcher (AIU-OVE-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: resend data. Alerts only.

Human check: Integration Architect reviews the output before any use.

## AIU-OVE-08 Migration Reconciler (Monitor)

Owner: Data Migration Lead (OVE-R07). Compares counts and values after a load.

### PR-OVE-036 Explain

```
Role: you assist the Data Migration Lead at OmniVerse. Use case: Migration Reconciler (AIU-OVE-08). Explain in plain words what this use case does for upstream production and asset maintenance, and list what it must never do.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OVE-037 Draft

```
Role: you assist the Data Migration Lead at OmniVerse. Use case: Migration Reconciler (AIU-OVE-08). Using only the approved inputs below, draft the output for refining, supply and trading for equipment and asset data. Mark anything you are unsure of.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OVE-038 Check

```
Role: you assist the Data Migration Lead at OmniVerse. Use case: Migration Reconciler (AIU-OVE-08). Check the draft below against sanctions screening, joint-venture data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OVE-039 Explain a result

```
Role: you assist the Data Migration Lead at OmniVerse. Use case: Migration Reconciler (AIU-OVE-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

### PR-OVE-040 Escalate

```
Role: you assist the Data Migration Lead at OmniVerse. Use case: Migration Reconciler (AIU-OVE-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: sign off a load. Reports to the lead.

Human check: Data Migration Lead reviews the output before any use.

## AIU-OVE-09 Quality Drop Explainer (Draft)

Owner: AI Data Narrative Steward (OVE-A03). Explains in plain words why a score fell.

### PR-OVE-041 Explain

```
Role: you assist the AI Data Narrative Steward at OmniVerse. Use case: Quality Drop Explainer (AIU-OVE-09). Explain in plain words what this use case does for fuel retail and customer billing, and list what it must never do.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OVE-042 Draft

```
Role: you assist the AI Data Narrative Steward at OmniVerse. Use case: Quality Drop Explainer (AIU-OVE-09). Using only the approved inputs below, draft the output for upstream production and asset maintenance for business partner data. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OVE-043 Check

```
Role: you assist the AI Data Narrative Steward at OmniVerse. Use case: Quality Drop Explainer (AIU-OVE-09). Check the draft below against sanctions screening, joint-venture data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OVE-044 Explain a result

```
Role: you assist the AI Data Narrative Steward at OmniVerse. Use case: Quality Drop Explainer (AIU-OVE-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

### PR-OVE-045 Escalate

```
Role: you assist the AI Data Narrative Steward at OmniVerse. Use case: Quality Drop Explainer (AIU-OVE-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Uses supplied data only.

Human check: AI Data Narrative Steward reviews the output before any use.

## AIU-OVE-10 Local Edit Detector (Monitor)

Owner: Data Steward (OVE-R03). Finds master data changed directly in a receiving system.

### PR-OVE-046 Explain

```
Role: you assist the Data Steward at OmniVerse. Use case: Local Edit Detector (AIU-OVE-10). Explain in plain words what this use case does for refining, supply and trading, and list what it must never do.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OVE-047 Draft

```
Role: you assist the Data Steward at OmniVerse. Use case: Local Edit Detector (AIU-OVE-10). Using only the approved inputs below, draft the output for fuel retail and customer billing for material and product data. Mark anything you are unsure of.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OVE-048 Check

```
Role: you assist the Data Steward at OmniVerse. Use case: Local Edit Detector (AIU-OVE-10). Check the draft below against sanctions screening, joint-venture data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OVE-049 Explain a result

```
Role: you assist the Data Steward at OmniVerse. Use case: Local Edit Detector (AIU-OVE-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

### PR-OVE-050 Escalate

```
Role: you assist the Data Steward at OmniVerse. Use case: Local Edit Detector (AIU-OVE-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: revert a change. Alerts only.

Human check: Data Steward reviews the output before any use.

## AIU-OVE-11 Sensitive Field Watcher (Monitor)

Owner: Data Controls Analyst (OVE-R09). Finds sensitive fields seen by people without need.

### PR-OVE-051 Explain

```
Role: you assist the Data Controls Analyst at OmniVerse. Use case: Sensitive Field Watcher (AIU-OVE-11). Explain in plain words what this use case does for upstream production and asset maintenance, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OVE-052 Draft

```
Role: you assist the Data Controls Analyst at OmniVerse. Use case: Sensitive Field Watcher (AIU-OVE-11). Using only the approved inputs below, draft the output for refining, supply and trading for equipment and asset data. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OVE-053 Check

```
Role: you assist the Data Controls Analyst at OmniVerse. Use case: Sensitive Field Watcher (AIU-OVE-11). Check the draft below against sanctions screening, joint-venture data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OVE-054 Explain a result

```
Role: you assist the Data Controls Analyst at OmniVerse. Use case: Sensitive Field Watcher (AIU-OVE-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

### PR-OVE-055 Escalate

```
Role: you assist the Data Controls Analyst at OmniVerse. Use case: Sensitive Field Watcher (AIU-OVE-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Data Controls Analyst reviews the output before any use.

## AIU-OVE-12 Matching Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OVE-A04). Checks whether matching works worse for names from some regions.

### PR-OVE-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVerse. Use case: Matching Fairness Auditor (AIU-OVE-12). Explain in plain words what this use case does for fuel retail and customer billing, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVE-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVerse. Use case: Matching Fairness Auditor (AIU-OVE-12). Using only the approved inputs below, draft the output for upstream production and asset maintenance for business partner data. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVE-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVerse. Use case: Matching Fairness Auditor (AIU-OVE-12). Check the draft below against sanctions screening, joint-venture data rules and the data governance policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVE-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVerse. Use case: Matching Fairness Auditor (AIU-OVE-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OVE-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniVerse. Use case: Matching Fairness Auditor (AIU-OVE-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
