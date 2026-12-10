# OmniGrid AI prompt library (BTM12)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OGU-01 Data Gap Estimator (Recommend)

Owner: AI Data Gap Assistant Owner (OGU-A01). Suggests an estimate for missing data, marked as estimate.

### PR-OGU-001 Explain

```
Role: you assist the AI Data Gap Assistant Owner at OmniGrid. Use case: Data Gap Estimator (AIU-OGU-01). Explain in plain words what this use case does for work and asset management, and list what it must never do.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OGU-002 Draft

```
Role: you assist the AI Data Gap Assistant Owner at OmniGrid. Use case: Data Gap Estimator (AIU-OGU-01). Using only the approved inputs below, draft the output for capital programme delivery for renewable capacity. Mark anything you are unsure of.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OGU-003 Check

```
Role: you assist the AI Data Gap Assistant Owner at OmniGrid. Use case: Data Gap Estimator (AIU-OGU-01). Check the draft below against regulator reporting, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OGU-004 Explain a result

```
Role: you assist the AI Data Gap Assistant Owner at OmniGrid. Use case: Data Gap Estimator (AIU-OGU-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OGU-005 Escalate

```
Role: you assist the AI Data Gap Assistant Owner at OmniGrid. Use case: Data Gap Estimator (AIU-OGU-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

## AIU-OGU-02 Outlier Finder (Monitor)

Owner: Sustainability Data Architect (OGU-R06). Finds unusual values in loaded data.

### PR-OGU-006 Explain

```
Role: you assist the Sustainability Data Architect at OmniGrid. Use case: Outlier Finder (AIU-OGU-02). Explain in plain words what this use case does for meter-to-cash, and list what it must never do.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OGU-007 Draft

```
Role: you assist the Sustainability Data Architect at OmniGrid. Use case: Outlier Finder (AIU-OGU-02). Using only the approved inputs below, draft the output for work and asset management for grid losses. Mark anything you are unsure of.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OGU-008 Check

```
Role: you assist the Sustainability Data Architect at OmniGrid. Use case: Outlier Finder (AIU-OGU-02). Check the draft below against regulator reporting, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OGU-009 Explain a result

```
Role: you assist the Sustainability Data Architect at OmniGrid. Use case: Outlier Finder (AIU-OGU-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OGU-010 Escalate

```
Role: you assist the Sustainability Data Architect at OmniGrid. Use case: Outlier Finder (AIU-OGU-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

## AIU-OGU-03 Emission Factor Checker (Monitor)

Owner: Carbon Accounting Analyst (OGU-R05). Finds calculations using outdated factors.

### PR-OGU-011 Explain

```
Role: you assist the Carbon Accounting Analyst at OmniGrid. Use case: Emission Factor Checker (AIU-OGU-03). Explain in plain words what this use case does for capital programme delivery, and list what it must never do.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OGU-012 Draft

```
Role: you assist the Carbon Accounting Analyst at OmniGrid. Use case: Emission Factor Checker (AIU-OGU-03). Using only the approved inputs below, draft the output for meter-to-cash for generation emissions. Mark anything you are unsure of.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OGU-013 Check

```
Role: you assist the Carbon Accounting Analyst at OmniGrid. Use case: Emission Factor Checker (AIU-OGU-03). Check the draft below against regulator reporting, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OGU-014 Explain a result

```
Role: you assist the Carbon Accounting Analyst at OmniGrid. Use case: Emission Factor Checker (AIU-OGU-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OGU-015 Escalate

```
Role: you assist the Carbon Accounting Analyst at OmniGrid. Use case: Emission Factor Checker (AIU-OGU-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

## AIU-OGU-04 Rule Change Watcher (Monitor)

Owner: Sustainability Reporting Lead (OGU-R03). Finds new reporting rules that affect disclosures.

### PR-OGU-016 Explain

```
Role: you assist the Sustainability Reporting Lead at OmniGrid. Use case: Rule Change Watcher (AIU-OGU-04). Explain in plain words what this use case does for work and asset management, and list what it must never do.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OGU-017 Draft

```
Role: you assist the Sustainability Reporting Lead at OmniGrid. Use case: Rule Change Watcher (AIU-OGU-04). Using only the approved inputs below, draft the output for capital programme delivery for renewable capacity. Mark anything you are unsure of.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OGU-018 Check

```
Role: you assist the Sustainability Reporting Lead at OmniGrid. Use case: Rule Change Watcher (AIU-OGU-04). Check the draft below against regulator reporting, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OGU-019 Explain a result

```
Role: you assist the Sustainability Reporting Lead at OmniGrid. Use case: Rule Change Watcher (AIU-OGU-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OGU-020 Escalate

```
Role: you assist the Sustainability Reporting Lead at OmniGrid. Use case: Rule Change Watcher (AIU-OGU-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

## AIU-OGU-05 Action Suggester (Recommend)

Owner: AI Action Suggestion Reviewer (OGU-A02). Suggests reduction actions with estimated impact.

### PR-OGU-021 Explain

```
Role: you assist the AI Action Suggestion Reviewer at OmniGrid. Use case: Action Suggester (AIU-OGU-05). Explain in plain words what this use case does for meter-to-cash, and list what it must never do.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OGU-022 Draft

```
Role: you assist the AI Action Suggestion Reviewer at OmniGrid. Use case: Action Suggester (AIU-OGU-05). Using only the approved inputs below, draft the output for work and asset management for grid losses. Mark anything you are unsure of.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OGU-023 Check

```
Role: you assist the AI Action Suggestion Reviewer at OmniGrid. Use case: Action Suggester (AIU-OGU-05). Check the draft below against regulator reporting, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OGU-024 Explain a result

```
Role: you assist the AI Action Suggestion Reviewer at OmniGrid. Use case: Action Suggester (AIU-OGU-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OGU-025 Escalate

```
Role: you assist the AI Action Suggestion Reviewer at OmniGrid. Use case: Action Suggester (AIU-OGU-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

## AIU-OGU-06 Pathway Gap Explainer (Draft)

Owner: Topic Owner (OGU-R02). Explains in plain words the gap between pathway and target.

### PR-OGU-026 Explain

```
Role: you assist the Topic Owner at OmniGrid. Use case: Pathway Gap Explainer (AIU-OGU-06). Explain in plain words what this use case does for capital programme delivery, and list what it must never do.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OGU-027 Draft

```
Role: you assist the Topic Owner at OmniGrid. Use case: Pathway Gap Explainer (AIU-OGU-06). Using only the approved inputs below, draft the output for meter-to-cash for generation emissions. Mark anything you are unsure of.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OGU-028 Check

```
Role: you assist the Topic Owner at OmniGrid. Use case: Pathway Gap Explainer (AIU-OGU-06). Check the draft below against regulator reporting, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OGU-029 Explain a result

```
Role: you assist the Topic Owner at OmniGrid. Use case: Pathway Gap Explainer (AIU-OGU-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OGU-030 Escalate

```
Role: you assist the Topic Owner at OmniGrid. Use case: Pathway Gap Explainer (AIU-OGU-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

## AIU-OGU-07 Supplier Data Chaser (Draft)

Owner: Supplier Engagement Lead (OGU-R08). Drafts requests to suppliers for missing data.

### PR-OGU-031 Explain

```
Role: you assist the Supplier Engagement Lead at OmniGrid. Use case: Supplier Data Chaser (AIU-OGU-07). Explain in plain words what this use case does for work and asset management, and list what it must never do.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OGU-032 Draft

```
Role: you assist the Supplier Engagement Lead at OmniGrid. Use case: Supplier Data Chaser (AIU-OGU-07). Using only the approved inputs below, draft the output for capital programme delivery for renewable capacity. Mark anything you are unsure of.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OGU-033 Check

```
Role: you assist the Supplier Engagement Lead at OmniGrid. Use case: Supplier Data Chaser (AIU-OGU-07). Check the draft below against regulator reporting, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OGU-034 Explain a result

```
Role: you assist the Supplier Engagement Lead at OmniGrid. Use case: Supplier Data Chaser (AIU-OGU-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OGU-035 Escalate

```
Role: you assist the Supplier Engagement Lead at OmniGrid. Use case: Supplier Data Chaser (AIU-OGU-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

## AIU-OGU-08 Disclosure Drafter (Draft)

Owner: AI Disclosure Narrative Steward (OGU-A03). Drafts disclosure text from approved metrics.

### PR-OGU-036 Explain

```
Role: you assist the AI Disclosure Narrative Steward at OmniGrid. Use case: Disclosure Drafter (AIU-OGU-08). Explain in plain words what this use case does for meter-to-cash, and list what it must never do.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OGU-037 Draft

```
Role: you assist the AI Disclosure Narrative Steward at OmniGrid. Use case: Disclosure Drafter (AIU-OGU-08). Using only the approved inputs below, draft the output for work and asset management for grid losses. Mark anything you are unsure of.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OGU-038 Check

```
Role: you assist the AI Disclosure Narrative Steward at OmniGrid. Use case: Disclosure Drafter (AIU-OGU-08). Check the draft below against regulator reporting, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OGU-039 Explain a result

```
Role: you assist the AI Disclosure Narrative Steward at OmniGrid. Use case: Disclosure Drafter (AIU-OGU-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OGU-040 Escalate

```
Role: you assist the AI Disclosure Narrative Steward at OmniGrid. Use case: Disclosure Drafter (AIU-OGU-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

## AIU-OGU-09 Unsupported Claim Finder (Monitor)

Owner: Sustainability Reporting Lead (OGU-R03). Finds claims in drafts with no matching data.

### PR-OGU-041 Explain

```
Role: you assist the Sustainability Reporting Lead at OmniGrid. Use case: Unsupported Claim Finder (AIU-OGU-09). Explain in plain words what this use case does for capital programme delivery, and list what it must never do.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OGU-042 Draft

```
Role: you assist the Sustainability Reporting Lead at OmniGrid. Use case: Unsupported Claim Finder (AIU-OGU-09). Using only the approved inputs below, draft the output for meter-to-cash for generation emissions. Mark anything you are unsure of.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OGU-043 Check

```
Role: you assist the Sustainability Reporting Lead at OmniGrid. Use case: Unsupported Claim Finder (AIU-OGU-09). Check the draft below against regulator reporting, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OGU-044 Explain a result

```
Role: you assist the Sustainability Reporting Lead at OmniGrid. Use case: Unsupported Claim Finder (AIU-OGU-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OGU-045 Escalate

```
Role: you assist the Sustainability Reporting Lead at OmniGrid. Use case: Unsupported Claim Finder (AIU-OGU-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

## AIU-OGU-10 Evidence Collector (Draft)

Owner: Assurance Provider Liaison (OGU-R10). Gathers evidence for an assurance request.

### PR-OGU-046 Explain

```
Role: you assist the Assurance Provider Liaison at OmniGrid. Use case: Evidence Collector (AIU-OGU-10). Explain in plain words what this use case does for work and asset management, and list what it must never do.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OGU-047 Draft

```
Role: you assist the Assurance Provider Liaison at OmniGrid. Use case: Evidence Collector (AIU-OGU-10). Using only the approved inputs below, draft the output for capital programme delivery for renewable capacity. Mark anything you are unsure of.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OGU-048 Check

```
Role: you assist the Assurance Provider Liaison at OmniGrid. Use case: Evidence Collector (AIU-OGU-10). Check the draft below against regulator reporting, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OGU-049 Explain a result

```
Role: you assist the Assurance Provider Liaison at OmniGrid. Use case: Evidence Collector (AIU-OGU-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OGU-050 Escalate

```
Role: you assist the Assurance Provider Liaison at OmniGrid. Use case: Evidence Collector (AIU-OGU-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

## AIU-OGU-11 Duty Conflict Checker (Monitor)

Owner: Sustainability Controls Analyst (OGU-R09). Finds people who entered and approved the same data.

### PR-OGU-051 Explain

```
Role: you assist the Sustainability Controls Analyst at OmniGrid. Use case: Duty Conflict Checker (AIU-OGU-11). Explain in plain words what this use case does for meter-to-cash, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OGU-052 Draft

```
Role: you assist the Sustainability Controls Analyst at OmniGrid. Use case: Duty Conflict Checker (AIU-OGU-11). Using only the approved inputs below, draft the output for work and asset management for grid losses. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OGU-053 Check

```
Role: you assist the Sustainability Controls Analyst at OmniGrid. Use case: Duty Conflict Checker (AIU-OGU-11). Check the draft below against regulator reporting, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OGU-054 Explain a result

```
Role: you assist the Sustainability Controls Analyst at OmniGrid. Use case: Duty Conflict Checker (AIU-OGU-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OGU-055 Escalate

```
Role: you assist the Sustainability Controls Analyst at OmniGrid. Use case: Duty Conflict Checker (AIU-OGU-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

## AIU-OGU-12 Supplier Scoring Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OGU-A04). Checks whether supplier scoring is unfair to small suppliers.

### PR-OGU-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniGrid. Use case: Supplier Scoring Fairness Auditor (AIU-OGU-12). Explain in plain words what this use case does for capital programme delivery, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OGU-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniGrid. Use case: Supplier Scoring Fairness Auditor (AIU-OGU-12). Using only the approved inputs below, draft the output for meter-to-cash for generation emissions. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OGU-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniGrid. Use case: Supplier Scoring Fairness Auditor (AIU-OGU-12). Check the draft below against regulator reporting, climate disclosure rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OGU-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniGrid. Use case: Supplier Scoring Fairness Auditor (AIU-OGU-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OGU-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniGrid. Use case: Supplier Scoring Fairness Auditor (AIU-OGU-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
