# OmniWorks AI prompt library (BTM12)
Illustrative baseline. Every output is reviewed by a named human. Not tenant-tested.

## AIU-OW-01 Data Gap Estimator (Recommend)

Owner: AI Data Gap Assistant Owner (OW-A01). Suggests an estimate for missing data, marked as estimate.

### PR-OW-001 Explain

```
Role: you assist the AI Data Gap Assistant Owner at OmniWorks. Use case: Data Gap Estimator (AIU-OW-01). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OW-002 Draft

```
Role: you assist the AI Data Gap Assistant Owner at OmniWorks. Use case: Data Gap Estimator (AIU-OW-01). Using only the approved inputs below, draft the output for field service and spare parts for supplier emissions. Mark anything you are unsure of.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OW-003 Check

```
Role: you assist the AI Data Gap Assistant Owner at OmniWorks. Use case: Data Gap Estimator (AIU-OW-01). Check the draft below against climate disclosure rules, product information rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OW-004 Explain a result

```
Role: you assist the AI Data Gap Assistant Owner at OmniWorks. Use case: Data Gap Estimator (AIU-OW-01). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

### PR-OW-005 Escalate

```
Role: you assist the AI Data Gap Assistant Owner at OmniWorks. Use case: Data Gap Estimator (AIU-OW-01). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a value. The metric owner approves.

Human check: AI Data Gap Assistant Owner reviews the output before any use.

## AIU-OW-02 Outlier Finder (Monitor)

Owner: Sustainability Data Architect (OW-R06). Finds unusual values in loaded data.

### PR-OW-006 Explain

```
Role: you assist the Sustainability Data Architect at OmniWorks. Use case: Outlier Finder (AIU-OW-02). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OW-007 Draft

```
Role: you assist the Sustainability Data Architect at OmniWorks. Use case: Outlier Finder (AIU-OW-02). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for factory energy use. Mark anything you are unsure of.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OW-008 Check

```
Role: you assist the Sustainability Data Architect at OmniWorks. Use case: Outlier Finder (AIU-OW-02). Check the draft below against climate disclosure rules, product information rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OW-009 Explain a result

```
Role: you assist the Sustainability Data Architect at OmniWorks. Use case: Outlier Finder (AIU-OW-02). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

### PR-OW-010 Escalate

```
Role: you assist the Sustainability Data Architect at OmniWorks. Use case: Outlier Finder (AIU-OW-02). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change data. Alerts the owner.

Human check: Sustainability Data Architect reviews the output before any use.

## AIU-OW-03 Emission Factor Checker (Monitor)

Owner: Carbon Accounting Analyst (OW-R05). Finds calculations using outdated factors.

### PR-OW-011 Explain

```
Role: you assist the Carbon Accounting Analyst at OmniWorks. Use case: Emission Factor Checker (AIU-OW-03). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OW-012 Draft

```
Role: you assist the Carbon Accounting Analyst at OmniWorks. Use case: Emission Factor Checker (AIU-OW-03). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for product carbon footprints. Mark anything you are unsure of.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OW-013 Check

```
Role: you assist the Carbon Accounting Analyst at OmniWorks. Use case: Emission Factor Checker (AIU-OW-03). Check the draft below against climate disclosure rules, product information rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OW-014 Explain a result

```
Role: you assist the Carbon Accounting Analyst at OmniWorks. Use case: Emission Factor Checker (AIU-OW-03). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

### PR-OW-015 Escalate

```
Role: you assist the Carbon Accounting Analyst at OmniWorks. Use case: Emission Factor Checker (AIU-OW-03). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a calculation. Reports only.

Human check: Carbon Accounting Analyst reviews the output before any use.

## AIU-OW-04 Rule Change Watcher (Monitor)

Owner: Sustainability Reporting Lead (OW-R03). Finds new reporting rules that affect disclosures.

### PR-OW-016 Explain

```
Role: you assist the Sustainability Reporting Lead at OmniWorks. Use case: Rule Change Watcher (AIU-OW-04). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OW-017 Draft

```
Role: you assist the Sustainability Reporting Lead at OmniWorks. Use case: Rule Change Watcher (AIU-OW-04). Using only the approved inputs below, draft the output for field service and spare parts for supplier emissions. Mark anything you are unsure of.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OW-018 Check

```
Role: you assist the Sustainability Reporting Lead at OmniWorks. Use case: Rule Change Watcher (AIU-OW-04). Check the draft below against climate disclosure rules, product information rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OW-019 Explain a result

```
Role: you assist the Sustainability Reporting Lead at OmniWorks. Use case: Rule Change Watcher (AIU-OW-04). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OW-020 Escalate

```
Role: you assist the Sustainability Reporting Lead at OmniWorks. Use case: Rule Change Watcher (AIU-OW-04). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a mapping. Alerts the lead.

Human check: Sustainability Reporting Lead reviews the output before any use.

## AIU-OW-05 Action Suggester (Recommend)

Owner: AI Action Suggestion Reviewer (OW-A02). Suggests reduction actions with estimated impact.

### PR-OW-021 Explain

```
Role: you assist the AI Action Suggestion Reviewer at OmniWorks. Use case: Action Suggester (AIU-OW-05). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OW-022 Draft

```
Role: you assist the AI Action Suggestion Reviewer at OmniWorks. Use case: Action Suggester (AIU-OW-05). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for factory energy use. Mark anything you are unsure of.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OW-023 Check

```
Role: you assist the AI Action Suggestion Reviewer at OmniWorks. Use case: Action Suggester (AIU-OW-05). Check the draft below against climate disclosure rules, product information rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OW-024 Explain a result

```
Role: you assist the AI Action Suggestion Reviewer at OmniWorks. Use case: Action Suggester (AIU-OW-05). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

### PR-OW-025 Escalate

```
Role: you assist the AI Action Suggestion Reviewer at OmniWorks. Use case: Action Suggester (AIU-OW-05). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: approve an action. The operations lead decides.

Human check: AI Action Suggestion Reviewer reviews the output before any use.

## AIU-OW-06 Pathway Gap Explainer (Draft)

Owner: Topic Owner (OW-R02). Explains in plain words the gap between pathway and target.

### PR-OW-026 Explain

```
Role: you assist the Topic Owner at OmniWorks. Use case: Pathway Gap Explainer (AIU-OW-06). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OW-027 Draft

```
Role: you assist the Topic Owner at OmniWorks. Use case: Pathway Gap Explainer (AIU-OW-06). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for product carbon footprints. Mark anything you are unsure of.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OW-028 Check

```
Role: you assist the Topic Owner at OmniWorks. Use case: Pathway Gap Explainer (AIU-OW-06). Check the draft below against climate disclosure rules, product information rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OW-029 Explain a result

```
Role: you assist the Topic Owner at OmniWorks. Use case: Pathway Gap Explainer (AIU-OW-06). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

### PR-OW-030 Escalate

```
Role: you assist the Topic Owner at OmniWorks. Use case: Pathway Gap Explainer (AIU-OW-06). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a target. Uses supplied data only.

Human check: Topic Owner reviews the output before any use.

## AIU-OW-07 Supplier Data Chaser (Draft)

Owner: Supplier Engagement Lead (OW-R08). Drafts requests to suppliers for missing data.

### PR-OW-031 Explain

```
Role: you assist the Supplier Engagement Lead at OmniWorks. Use case: Supplier Data Chaser (AIU-OW-07). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OW-032 Draft

```
Role: you assist the Supplier Engagement Lead at OmniWorks. Use case: Supplier Data Chaser (AIU-OW-07). Using only the approved inputs below, draft the output for field service and spare parts for supplier emissions. Mark anything you are unsure of.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OW-033 Check

```
Role: you assist the Supplier Engagement Lead at OmniWorks. Use case: Supplier Data Chaser (AIU-OW-07). Check the draft below against climate disclosure rules, product information rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OW-034 Explain a result

```
Role: you assist the Supplier Engagement Lead at OmniWorks. Use case: Supplier Data Chaser (AIU-OW-07). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

### PR-OW-035 Escalate

```
Role: you assist the Supplier Engagement Lead at OmniWorks. Use case: Supplier Data Chaser (AIU-OW-07). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: send a request. The lead reviews.

Human check: Supplier Engagement Lead reviews the output before any use.

## AIU-OW-08 Disclosure Drafter (Draft)

Owner: AI Disclosure Narrative Steward (OW-A03). Drafts disclosure text from approved metrics.

### PR-OW-036 Explain

```
Role: you assist the AI Disclosure Narrative Steward at OmniWorks. Use case: Disclosure Drafter (AIU-OW-08). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OW-037 Draft

```
Role: you assist the AI Disclosure Narrative Steward at OmniWorks. Use case: Disclosure Drafter (AIU-OW-08). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for factory energy use. Mark anything you are unsure of.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OW-038 Check

```
Role: you assist the AI Disclosure Narrative Steward at OmniWorks. Use case: Disclosure Drafter (AIU-OW-08). Check the draft below against climate disclosure rules, product information rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OW-039 Explain a result

```
Role: you assist the AI Disclosure Narrative Steward at OmniWorks. Use case: Disclosure Drafter (AIU-OW-08). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

### PR-OW-040 Escalate

```
Role: you assist the AI Disclosure Narrative Steward at OmniWorks. Use case: Disclosure Drafter (AIU-OW-08). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: publish a disclosure. Legal and owner approve.

Human check: AI Disclosure Narrative Steward reviews the output before any use.

## AIU-OW-09 Unsupported Claim Finder (Monitor)

Owner: Sustainability Reporting Lead (OW-R03). Finds claims in drafts with no matching data.

### PR-OW-041 Explain

```
Role: you assist the Sustainability Reporting Lead at OmniWorks. Use case: Unsupported Claim Finder (AIU-OW-09). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OW-042 Draft

```
Role: you assist the Sustainability Reporting Lead at OmniWorks. Use case: Unsupported Claim Finder (AIU-OW-09). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for product carbon footprints. Mark anything you are unsure of.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OW-043 Check

```
Role: you assist the Sustainability Reporting Lead at OmniWorks. Use case: Unsupported Claim Finder (AIU-OW-09). Check the draft below against climate disclosure rules, product information rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OW-044 Explain a result

```
Role: you assist the Sustainability Reporting Lead at OmniWorks. Use case: Unsupported Claim Finder (AIU-OW-09). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

### PR-OW-045 Escalate

```
Role: you assist the Sustainability Reporting Lead at OmniWorks. Use case: Unsupported Claim Finder (AIU-OW-09). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: remove a claim. Reports only.

Human check: Sustainability Reporting Lead reviews the output before any use.

## AIU-OW-10 Evidence Collector (Draft)

Owner: Assurance Provider Liaison (OW-R10). Gathers evidence for an assurance request.

### PR-OW-046 Explain

```
Role: you assist the Assurance Provider Liaison at OmniWorks. Use case: Evidence Collector (AIU-OW-10). Explain in plain words what this use case does for procure-to-pay for long-lead components, and list what it must never do.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OW-047 Draft

```
Role: you assist the Assurance Provider Liaison at OmniWorks. Use case: Evidence Collector (AIU-OW-10). Using only the approved inputs below, draft the output for field service and spare parts for supplier emissions. Mark anything you are unsure of.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OW-048 Check

```
Role: you assist the Assurance Provider Liaison at OmniWorks. Use case: Evidence Collector (AIU-OW-10). Check the draft below against climate disclosure rules, product information rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OW-049 Explain a result

```
Role: you assist the Assurance Provider Liaison at OmniWorks. Use case: Evidence Collector (AIU-OW-10). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

### PR-OW-050 Escalate

```
Role: you assist the Assurance Provider Liaison at OmniWorks. Use case: Evidence Collector (AIU-OW-10). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: share evidence. The liaison reviews.

Human check: Assurance Provider Liaison reviews the output before any use.

## AIU-OW-11 Duty Conflict Checker (Monitor)

Owner: Sustainability Controls Analyst (OW-R09). Finds people who entered and approved the same data.

### PR-OW-051 Explain

```
Role: you assist the Sustainability Controls Analyst at OmniWorks. Use case: Duty Conflict Checker (AIU-OW-11). Explain in plain words what this use case does for engineer-to-order and project delivery, and list what it must never do.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OW-052 Draft

```
Role: you assist the Sustainability Controls Analyst at OmniWorks. Use case: Duty Conflict Checker (AIU-OW-11). Using only the approved inputs below, draft the output for procure-to-pay for long-lead components for factory energy use. Mark anything you are unsure of.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OW-053 Check

```
Role: you assist the Sustainability Controls Analyst at OmniWorks. Use case: Duty Conflict Checker (AIU-OW-11). Check the draft below against climate disclosure rules, product information rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OW-054 Explain a result

```
Role: you assist the Sustainability Controls Analyst at OmniWorks. Use case: Duty Conflict Checker (AIU-OW-11). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

### PR-OW-055 Escalate

```
Role: you assist the Sustainability Controls Analyst at OmniWorks. Use case: Duty Conflict Checker (AIU-OW-11). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change access. Reports to the owner.

Human check: Sustainability Controls Analyst reviews the output before any use.

## AIU-OW-12 Supplier Scoring Fairness Auditor (Monitor)

Owner: Responsible AI and Fairness Auditor (OW-A04). Checks whether supplier scoring is unfair to small suppliers.

### PR-OW-056 Explain

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Supplier Scoring Fairness Auditor (AIU-OW-12). Explain in plain words what this use case does for field service and spare parts, and list what it must never do.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-057 Draft

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Supplier Scoring Fairness Auditor (AIU-OW-12). Using only the approved inputs below, draft the output for engineer-to-order and project delivery for product carbon footprints. Mark anything you are unsure of.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-058 Check

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Supplier Scoring Fairness Auditor (AIU-OW-12). Check the draft below against climate disclosure rules, product information rules and the sustainability reporting policy. List each problem with the line it affects.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-059 Explain a result

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Supplier Scoring Fairness Auditor (AIU-OW-12). Explain this result in two short paragraphs for a transformation leader. Say what is measured and what is estimated.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.

### PR-OW-060 Escalate

```
Role: you assist the Responsible AI and Fairness Auditor at OmniWorks. Use case: Supplier Scoring Fairness Auditor (AIU-OW-12). List the items in the data below that need a human decision, with the reason for each. Do not decide them.
```

Guardrail: Never: change a rule. Reports to the owner.

Human check: Responsible AI and Fairness Auditor reviews the output before any use.
